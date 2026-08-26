import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import multer from 'multer';
import fs from 'node:fs/promises';

const app = express();
const port = Number(process.env.PORT || 5000);
const aiUrl = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';
const upload = multer({ 
    dest: process.env.UPLOAD_DIR || './uploads', 
    limits: { fileSize: 15 * 1024 * 1024 }, 
    fileFilter: (_, file, callback) => callback(null, ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'].includes(file.mimetype)) 
});

const userSchema = new mongoose.Schema({ name: { type: String, required: true }, email: { type: String, unique: true, lowercase: true }, password: String, role: { type: String, enum: ['STUDENT', 'ADMIN'], default: 'STUDENT' }, department: String }, { timestamps: true });
const documentSchema = new mongoose.Schema({ title: String, fileName: String, fileUrl: String, mimeType: String, fileSize: Number, category: { type: String, default: 'General' }, department: String, version: String, status: { type: String, enum: ['UPLOADED', 'PROCESSING', 'READY', 'FAILED', 'DELETED'], default: 'UPLOADED' }, uploadedBy: mongoose.Schema.Types.ObjectId, processingError: String }, { timestamps: true });
const conversationSchema = new mongoose.Schema({ userId: mongoose.Schema.Types.ObjectId, title: String }, { timestamps: true });
const messageSchema = new mongoose.Schema({ conversationId: mongoose.Schema.Types.ObjectId, role: String, content: String, sources: Array, retrievalMetadata: Object }, { timestamps: true });
const feedbackSchema = new mongoose.Schema({ userId: mongoose.Schema.Types.ObjectId, messageId: mongoose.Schema.Types.ObjectId, rating: { type: String, enum: ['up', 'down'] }, feedbackText: String }, { timestamps: true });

const User = mongoose.model('User', userSchema);
const CollegeDocument = mongoose.model('Document', documentSchema);
const Conversation = mongoose.model('Conversation', conversationSchema);
const Message = mongoose.model('Message', messageSchema);
const Feedback = mongoose.model('Feedback', feedbackSchema);

// --- MIDDLEWARE ---
app.use(helmet()); 

// FIX: Explicitly allow your Vercel frontend URL to bypass the CORS block
const corsOptions = { 
    origin: [
        'https://ragm-two.vercel.app', // Your production frontend
        'http://localhost:5500',       // Local development
        'http://127.0.0.1:5500'        // Local development
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
};

// This single line safely handles BOTH regular requests AND preflight OPTIONS requests for Express 5
app.use(cors(corsOptions)); 

app.use(express.json({ limit: '1mb' })); 
app.use(rateLimit({ windowMs: 60_000, limit: 100 }));

// --- UTILS & AUTH MIDDLEWARE ---
const ok = (res, data, message = 'Success') => res.json({ success: true, data, message });

const auth = (req, res, next) => { 
    try { 
        req.user = jwt.verify((req.headers.authorization || '').replace('Bearer ', ''), process.env.JWT_SECRET); 
        next(); 
    } catch { 
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Valid authentication is required' } }); 
    } 
};

const admin = (req, res, next) => req.user.role === 'ADMIN' ? next() : res.status(403).json({ success: false, error: { code: 'FORBIDDEN', message: 'Admin access is required' } });
const makeToken = user => jwt.sign({ id: user._id.toString(), role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

// --- ROUTES ---
app.get('/health', (_, res) => res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));

app.post('/api/auth/register', async (req, res, next) => { try { const { name, email, password, department } = req.body; if (!name || !email || !password || password.length < 8) return res.status(400).json({ success: false, error: { code: 'INVALID_INPUT', message: 'Name, email, and an 8-character password are required' } }); const user = await User.create({ name, email, department, password: await bcrypt.hash(password, 12) }); ok(res, { token: makeToken(user), user: { name, email, role: user.role } }); } catch (error) { next(error); } });
app.post('/api/auth/login', async (req, res, next) => { try { const user = await User.findOne({ email: req.body.email }); if (!user || !(await bcrypt.compare(req.body.password || '', user.password))) return res.status(401).json({ success: false, error: { code: 'INVALID_LOGIN', message: 'Invalid email or password' } }); ok(res, { token: makeToken(user), user: { name: user.name, email: user.email, role: user.role } }); } catch (error) { next(error); } });
app.get('/api/auth/me', auth, async (req, res, next) => { try { ok(res, await User.findById(req.user.id).select('-password')); } catch (error) { next(error); } });

async function callRag(question, history) { const response = await fetch(`${aiUrl}/rag/query`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question, history }) }); if (!response.ok) throw new Error(`AI service returned ${response.status}`); return response.json(); }

app.post('/api/chat', auth, async (req, res, next) => { try { const question = req.body.question?.trim(); if (!question) return res.status(400).json({ success: false, error: { code: 'EMPTY_QUESTION', message: 'Question is required' } }); const conversation = await Conversation.create({ userId: req.user.id, title: question.slice(0, 80) }); return sendMessage(req, res, next, conversation._id, question); } catch (error) { next(error); } });
app.post('/api/chat/:conversationId/messages', auth, async (req, res, next) => { try { const conversation = await Conversation.findOne({ _id: req.params.conversationId, userId: req.user.id }); if (!conversation) return res.sendStatus(404); return sendMessage(req, res, next, conversation._id, req.body.question); } catch (error) { next(error); } });

async function sendMessage(req, res, next, conversationId, question) { try { const history = await Message.find({ conversationId }).sort({ createdAt: -1 }).limit(10).lean(); const result = await callRag(question, history.reverse().map(item => ({ role: item.role, content: item.content }))); await Message.create({ conversationId, role: 'user', content: question }); const message = await Message.create({ conversationId, role: 'assistant', content: result.answer, sources: result.sources, retrievalMetadata: result.retrievalMetadata }); ok(res, { conversationId, message }); } catch (error) { next(error); } }

app.get('/api/chat/conversations', auth, async (req, res, next) => { try { ok(res, await Conversation.find({ userId: req.user.id }).sort({ updatedAt: -1 })); } catch (error) { next(error); } });
app.get('/api/chat/conversations/:id', auth, async (req, res, next) => { try { const conversation = await Conversation.findOne({ _id: req.params.id, userId: req.user.id }); if (!conversation) return res.sendStatus(404); ok(res, { conversation, messages: await Message.find({ conversationId: conversation._id }).sort({ createdAt: 1 }) }); } catch (error) { next(error); } });
app.delete('/api/chat/conversations/:id', auth, async (req, res, next) => { try { await Conversation.deleteOne({ _id: req.params.id, userId: req.user.id }); await Message.deleteMany({ conversationId: req.params.id }); ok(res, null, 'Conversation deleted'); } catch (error) { next(error); } });

app.post('/api/feedback', auth, async (req, res, next) => { try { ok(res, await Feedback.create({ ...req.body, userId: req.user.id })); } catch (error) { next(error); } });

app.post('/api/documents', auth, admin, upload.single('file'), async (req, res, next) => { try { if (!req.file) return res.status(400).json({ success: false, error: { code: 'INVALID_FILE', message: 'PDF, DOCX, or TXT file required' } }); const document = await CollegeDocument.create({ title: req.body.title || req.file.originalname, fileName: req.file.originalname, fileUrl: req.file.path, mimeType: req.file.mimetype, fileSize: req.file.size, category: req.body.category || 'General', department: req.body.department, version: req.body.version || '1', uploadedBy: req.user.id, status: 'PROCESSING' }); const form = new FormData(); form.append('file', new Blob([await fs.readFile(req.file.path)], { type: req.file.mimetype }), req.file.originalname); for (const [key, value] of Object.entries({ document_id: document._id.toString(), document_name: document.fileName, category: document.category, department: document.department || '', version: document.version })) form.append(key, value); fetch(`${aiUrl}/documents/process`, { method: 'POST', body: form }).then(async response => { const data = await response.json(); await CollegeDocument.findByIdAndUpdate(document._id, { status: response.ok ? 'READY' : 'FAILED', processingError: response.ok ? undefined : data.detail }); }).catch(error => CollegeDocument.findByIdAndUpdate(document._id, { status: 'FAILED', processingError: error.message })); ok(res, document, 'Document accepted for processing'); } catch (error) { next(error); } });
app.get('/api/documents', auth, admin, async (_, res, next) => { try { ok(res, await CollegeDocument.find().sort({ createdAt: -1 })); } catch (error) { next(error); } });
app.delete('/api/documents/:id', auth, admin, async (req, res, next) => { try { const document = await CollegeDocument.findByIdAndUpdate(req.params.id, { status: 'DELETED' }, { new: true }); fetch(`${aiUrl}/documents/${req.params.id}`, { method: 'DELETE' }).catch(() => {}); if (document?.fileUrl) await fs.unlink(document.fileUrl).catch(() => {}); ok(res, document, 'Document deleted'); } catch (error) { next(error); } });

// Global error handler
app.use((error, _, res, __) => res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: process.env.NODE_ENV === 'production' ? 'Unexpected server error' : error.message } }));

// Connect DB & Start Server
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/college_rag')
    .then(() => app.listen(port, () => console.log(`College backend listening on ${port}`)))
    .catch(error => { console.error('MongoDB connection failed', error.message); process.exit(1); });
