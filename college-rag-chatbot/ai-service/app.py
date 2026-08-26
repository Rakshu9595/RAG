import os
import re
import tempfile
from pathlib import Path
from typing import Any

from dotenv import load_dotenv
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from pydantic import BaseModel, Field

load_dotenv()
BASE_DIR = Path(__file__).resolve().parent
VECTOR_DIR = Path(os.getenv("CHROMA_PERSIST_DIRECTORY", str(BASE_DIR / "vector_store")))
COLLECTION = os.getenv("CHROMA_COLLECTION", "college_documents")
CHUNK_SIZE = int(os.getenv("CHUNK_SIZE", "800"))
CHUNK_OVERLAP = int(os.getenv("CHUNK_OVERLAP", "150"))
TOP_K = int(os.getenv("TOP_K", "5"))
THRESHOLD = float(os.getenv("RAG_SIMILARITY_THRESHOLD", "0.65"))
app = FastAPI(title="College RAG Service", version="1.0.0")


class QueryRequest(BaseModel):
    question: str = Field(min_length=1, max_length=4000)
    history: list[dict[str, str]] = Field(default_factory=list)
    category: str | None = None
    department: str | None = None


def _dependencies():
    try:
        from langchain_chroma import Chroma
        from langchain_huggingface import HuggingFaceEmbeddings
        from langchain_text_splitters import RecursiveCharacterTextSplitter
        return Chroma, HuggingFaceEmbeddings, RecursiveCharacterTextSplitter
    except ImportError as exc:
        raise HTTPException(503, f"RAG dependencies are unavailable: {exc}") from exc


def _store():
    Chroma, HuggingFaceEmbeddings, _ = _dependencies()
    VECTOR_DIR.mkdir(parents=True, exist_ok=True)
    embeddings = HuggingFaceEmbeddings(model_name=os.getenv("EMBEDDING_MODEL", "sentence-transformers/all-MiniLM-L6-v2"))
    return Chroma(collection_name=COLLECTION, persist_directory=str(VECTOR_DIR), embedding_function=embeddings)


def _extract(path: Path) -> list[tuple[str, int | None]]:
    suffix = path.suffix.lower()
    if suffix == ".pdf":
        from pypdf import PdfReader
        reader = PdfReader(str(path))
        return [(page.extract_text() or "", index + 1) for index, page in enumerate(reader.pages)]
    if suffix == ".docx":
        from docx import Document
        return [("\n".join(paragraph.text for paragraph in Document(str(path)).paragraphs), None)]
    if suffix == ".txt":
        return [(path.read_text(encoding="utf-8"), None)]
    raise ValueError("Only PDF, DOCX, and TXT files are supported")


def _clean(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


@app.post("/documents/process")
async def process_document(file: UploadFile = File(...), document_id: str = Form(...), document_name: str = Form(...), category: str = Form("General"), department: str = Form(""), version: str = Form("1")) -> dict[str, Any]:
    suffix = Path(file.filename or "").suffix.lower()
    if suffix not in {".pdf", ".docx", ".txt"}:
        raise HTTPException(400, "Only PDF, DOCX, and TXT files are supported")
    temporary = Path(tempfile.mkstemp(suffix=suffix)[1])
    try:
        temporary.write_bytes(await file.read())
        _, _, Splitter = _dependencies()
        from langchain_core.documents import Document
        pages = _extract(temporary)
        documents = [Document(page_content=_clean(text), metadata={"pageNumber": page or 0}) for text, page in pages if _clean(text)]
        chunks = Splitter(chunk_size=CHUNK_SIZE, chunk_overlap=CHUNK_OVERLAP).split_documents(documents)
        for index, chunk in enumerate(chunks):
            chunk.metadata.update({"documentId": document_id, "documentName": document_name, "category": category, "department": department, "documentVersion": version, "chunkIndex": index})
        if not chunks:
            raise HTTPException(422, "The document contains no extractable text")
        _store().add_documents(chunks, ids=[f"{document_id}:{i}" for i in range(len(chunks))])
        return {"success": True, "chunks": len(chunks), "pages": len(pages)}
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(422, f"Document processing failed: {exc}") from exc
    finally:
        temporary.unlink(missing_ok=True)


@app.post("/rag/query")
def query(request: QueryRequest) -> dict[str, Any]:
    filters = {key: value for key, value in {"category": request.category, "department": request.department}.items() if value}
    results = _store().similarity_search_with_relevance_scores(request.question, k=TOP_K, filter=filters or None)
    sources = [{"documentName": doc.metadata.get("documentName", "Unknown"), "pageNumber": doc.metadata.get("pageNumber") or None, "category": doc.metadata.get("category", "General"), "snippet": doc.page_content[:500], "score": round(float(score), 4)} for doc, score in results if float(score) >= THRESHOLD]
    if not sources:
        return {"success": True, "answer": "I couldn't find this information in the college knowledge base. Please check with the college administration or upload the relevant document.", "sources": [], "retrievalMetadata": {"retrieved": len(results), "grounded": False}}
    context = "\n\n".join(f"[{source['documentName']} p.{source['pageNumber'] or 'N/A'}]\n{source['snippet']}" for source in sources)
    return {"success": True, "answer": _generate(request.question, context), "sources": sources, "retrievalMetadata": {"retrieved": len(results), "grounded": True}}


def _generate(question: str, context: str) -> str:
    provider = os.getenv("LLM_PROVIDER", "none").lower()
    if provider == "gemini" and os.getenv("LLM_API_KEY"):
        from google import genai
        from google.genai import types
        client = genai.Client(api_key=os.environ["LLM_API_KEY"])
        response = client.models.generate_content(
            model=os.getenv("LLM_MODEL", "gemini-2.5-flash"),
            contents=f"Context:\n{context}\n\nQuestion: {question}",
            config=types.GenerateContentConfig(
                temperature=0.1,
                system_instruction="Answer only from the supplied college context. If the context does not support the answer, say the information is unavailable. Cite document names and pages. Do not invent dates, fees, policies, or contacts.",
            ),
        )
        return response.text or "The information is unavailable in the college knowledge base."
    if provider == "openai" and os.getenv("LLM_API_KEY"):
        from openai import OpenAI
        response = OpenAI(api_key=os.environ["LLM_API_KEY"]).chat.completions.create(model=os.getenv("LLM_MODEL", "gpt-4o-mini"), temperature=0.1, messages=[{"role": "system", "content": "Answer only from the supplied college context. Say the information is unavailable when unsupported. Cite document names and pages."}, {"role": "user", "content": f"Context:\n{context}\n\nQuestion: {question}"}])
        return response.choices[0].message.content or "The information is unavailable in the college knowledge base."
    return f"Based on the college documents:\n\n{context}"


@app.delete("/documents/{document_id}")
def delete_document(document_id: str):
    _store().delete(where={"documentId": document_id})
    return {"success": True}


@app.get("/health")
def health():
    return {"status": "ok", "vectorStore": str(VECTOR_DIR)}