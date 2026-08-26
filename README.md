# Campus Compass

A separate, production-oriented college information assistant built around a real RAG pipeline. The existing hospital application is intentionally left unchanged.

## Architecture

```text
Browser (Bootstrap + vanilla JS)
        | JWT REST API
Express + Mongoose + MongoDB ---- local upload storage
        | multipart document / JSON query
FastAPI + sentence-transformers + persistent ChromaDB
        | retrieved context only
Configurable LLM (OpenAI initially)
```

## Run locally

1. Start MongoDB, copy `backend/.env.example` to `backend/.env`, and set a long `JWT_SECRET`.
2. In `backend`, run `npm install`, then `npm start`.
3. In `ai-service`, create a virtual environment, run `pip install -r requirements.txt`, copy `.env.example` to `.env`, and run `uvicorn app:app --port 8000`.
4. Serve `frontend` with any static server, for example `python -m http.server 5500`.

Set `LLM_PROVIDER=gemini`, `LLM_API_KEY` to a Google AI Studio API key, and `LLM_MODEL=gemini-2.5-flash` for generated answers. Without an LLM key, the service returns retrieved passages explicitly, which keeps the retrieval path testable without fabricating an answer. Chroma persists under `ai-service/vector_store`; use a managed vector database for ephemeral production hosts.

## API

`POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/chat`, `POST /api/chat/:id/messages`, `GET /api/chat/conversations`, `POST /api/feedback`, `POST /api/documents` (admin), `GET /api/documents` (admin), and `DELETE /api/documents/:id` (admin). The AI service exposes `POST /documents/process`, `POST /rag/query`, `DELE# Campus Compass

A separate, production-oriented college information assistant built around a real RAG pipeline. The existing hospital application is intentionally left unchanged.

## Architecture

```text
Browser (Bootstrap + vanilla JS)
        | JWT REST API
Express + Mongoose + MongoDB ---- local upload storage
        | multipart document / JSON query
FastAPI + sentence-transformers + persistent ChromaDB
        | retrieved context only
Configurable LLM (OpenAI initially)
```

## Run locally

1. Start MongoDB, copy `backend/.env.example` to `backend/.env`, and set a long `JWT_SECRET`.
2. In `backend`, run `npm install`, then `npm start`.
3. In `ai-service`, create a virtual environment, run `pip install -r requirements.txt`, copy `.env.example` to `.env`, and run `uvicorn app:app --port 8000`.
4. Serve `frontend` with any static server, for example `python -m http.server 5500`.

Set `LLM_PROVIDER=gemini`, `LLM_API_KEY` to a Google AI Studio API key, and `LLM_MODEL=gemini-2.5-flash` for generated answers. Without an LLM key, the service returns retrieved passages explicitly, which keeps the retrieval path testable without fabricating an answer. Chroma persists under `ai-service/vector_store`; use a managed vector database for ephemeral production hosts.

## API

`POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/chat`, `POST /api/chat/:id/messages`, `GET /api/chat/conversations`, `POST /api/feedback`, `POST /api/documents` (admin), `GET /api/documents` (admin), and `DELETE /api/documents/:id` (admin). The AI service exposes `POST /documents/process`, `POST /rag/query`, `DELETE /documents/:id`, and `GET /health`.

## Security and operations

Passwords are bcrypt-hashed, JWTs expire, admin routes are role protected, uploads are type and size limited, Helmet/CORS/rate limiting are enabled, and production errors omit stack details. Put Cloudinary behind the document storage boundary when deploying, and use MongoDB Atlas plus a durable Chroma volume or managed vector store.

The first admin must be promoted through a controlled database migration or seed script; public registration always creates `STUDENT` users. Add integration tests against MongoDB, FastAPI, a sample PDF, and a test LLM before production release.# Campus Compass

A separate, production-oriented college information assistant built around a real RAG pipeline. The existing hospital application is intentionally left unchanged.

## Architecture

```text
Browser (Bootstrap + vanilla JS)
        | JWT REST API
Express + Mongoose + MongoDB ---- local upload storage
        | multipart document / JSON query
FastAPI + sentence-transformers + persistent ChromaDB
        | retrieved context only
Configurable LLM (OpenAI initially)
```

## Run locally

1. Start MongoDB, copy `backend/.env.example` to `backend/.env`, and set a long `JWT_SECRET`.
2. In `backend`, run `npm install`, then `npm start`.
3. In `ai-service`, create a virtual environment, run `pip install -r requirements.txt`, copy `.env.example` to `.env`, and run `uvicorn app:app --port 8000`.
4. Serve `frontend` with any static server, for example `python -m http.server 5500`.

Set `LLM_PROVIDER=gemini`, `LLM_API_KEY` to a Google AI Studio API key, and `LLM_MODEL=gemini-2.5-flash` for generated answers. Without an LLM key, the service returns retrieved passages explicitly, which keeps the retrieval path testable without fabricating an answer. Chroma persists under `ai-service/vector_store`; use a managed vector database for ephemeral production hosts.

## API

`POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/chat`, `POST /api/chat/:id/messages`, `GET /api/chat/conversations`, `POST /api/feedback`, `POST /api/documents` (admin), `GET /api/documents` (admin), and `DELETE /api/documents/:id` (admin). The AI service exposes `POST /documents/process`, `POST /rag/query`, `DELETE /documents/:id`, and `GET /health`.

## Security and operations

Passwords are bcrypt-hashed, JWTs expire, admin routes are role protected, uploads are type and size limited, Helmet/CORS/rate limiting are enabled, and production errors omit stack details. Put Cloudinary behind the document storage boundary when deploying, and use MongoDB Atlas plus a durable Chroma volume or managed vector store.

The first admin must be promoted through a controlled database migration or seed script; public registration always creates `STUDENT` users. Add integration tests against MongoDB, FastAPI, a sample PDF, and a test LLM before production release.TE /documents/:id`, and `GET /health`.

## Security and operations

Passwords are bcrypt-hashed, JWTs expire, admin routes are role protected, uploads are type and size limited, Helmet/CORS/rate limiting are enabled, and production errors omit stack details. Put Cloudinary behind the document storage boundary when deploying, and use MongoDB Atlas plus a durable Chroma volume or managed vector store.

The first admin must be promoted through a controlled database migration or seed script; public registration always creates `STUDENT` users. Add integration tests against MongoDB, FastAPI, a sample PDF, and a test LLM before production release.
