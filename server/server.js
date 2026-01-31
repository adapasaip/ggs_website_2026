
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ✅ Load .env explicitly from /server/.env (adjust if your structure differs)
dotenv.config({ path: path.join(__dirname, '.env') });

import { sendCareersEmail, sendContactEmail } from './emailService.js';
import trackingRoute from './routes/tracking.js';
import unsubscribeRoute from './routes/unsubscribe.js';
import './cleanup/promoScheduler.js';

const app = express();

// Crash visibility
process.on('uncaughtException', (err) => {
  console.error('🔥 uncaughtException:', err);
});
process.on('unhandledRejection', (err) => {
  console.error('🔥 unhandledRejection:', err);
});

app.use((req, res, next) => {
  console.log('➡️', req.method, req.url);
  next();
});

// Middleware
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:5000',
    'http://127.0.0.1:5000',
    'https://gagellan.aigagellan.com',
  ],
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Multer configuration for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowedMimes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    if (allowedMimes.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Invalid file type. Only PDF and Word documents are allowed.'));
  },
});

app.use('/api', trackingRoute);
app.use('/api', unsubscribeRoute);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Gagellan Backend API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /api/health',
      contact: 'POST /api/contact',
      careers: 'POST /api/careers',

      tracking: 'varies (see /routes/tracking.js)',
      unsubscribe: 'GET /api/unsubscribe?email=... (see /routes/unsubscribe.js)',
    },
  });
});

/**
 * POST /api/careers (multipart/form-data)
 */
app.post('/api/careers', upload.single('attachment'), async (req, res, next) => {
  console.log('🔥 /api/careers HIT');
  console.log('BODY:', req.body);
  console.log('FILE:', req.file);

  try {
    // Accept both direct and nested payloads for compatibility
    let data = req.body;
    if (req.body.formData) {
      try {
        data = typeof req.body.formData === 'string'
          ? JSON.parse(req.body.formData)
          : req.body.formData;
      } catch (e) {
        return res.status(400).json({ success: false, message: 'Invalid formData format' });
      }
    }

    const { name, email, phone, jobTitle, experience, resume, coverLetter } = data;
    const file = req.file;

    if (!name || !email || !phone || !jobTitle || !experience || !resume) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email address' });
    }

    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({ success: false, message: 'Invalid phone number' });
    }

    const formData = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      jobTitle: jobTitle.trim(),
      experience: experience.trim(),
      resume: resume.trim(),
      coverLetter: coverLetter ? coverLetter.trim() : '',
    };

    console.log(`[${new Date().toISOString()}] Attempting to send careers email...`);
    console.log(`📧 From: ${process.env.CAREERS_EMAIL}`);
    console.log(`📧 To:   ${process.env.CAREERS_EMAIL}`);

    const result = await sendCareersEmail(formData, file);

    console.log(`✅ Email sent! Message ID: ${result?.messageId}`);
    return res.json({ success: true, message: 'Application submitted successfully.' });
  } catch (err) {
    return next(err);
  }
});

/**
 * POST /api/contact (application/json)
 */
app.post('/api/contact', async (req, res, next) => {
  try {
    // Accept both direct and nested payloads for compatibility
    let data = req.body;
    if (req.body.formData) {
      try {
        data = typeof req.body.formData === 'string'
          ? JSON.parse(req.body.formData)
          : req.body.formData;
      } catch (e) {
        return res.status(400).json({ success: false, message: 'Invalid formData format' });
      }
    }

    const { name, email, phone, company, subject, message } = data;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email address' });
    }

    if (phone) {
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (!phoneRegex.test(phone)) {
        return res.status(400).json({ success: false, message: 'Invalid phone number' });
      }
    }

    const formData = {
      name: name.trim(),
      email: email.trim(),
      phone: phone ? phone.trim() : '',
      company: company ? company.trim() : '',
      subject: subject.trim(),
      message: message.trim(),
    };

    console.log(`[${new Date().toISOString()}] Attempting to send contact email...`);
    console.log(`📧 From: ${process.env.CONTACT_EMAIL}`);
    console.log(`📧 To:   ${process.env.CONTACT_EMAIL}`);
    console.log('DEBUG: About to call sendContactEmail');

    const result = await sendContactEmail(formData);

    console.log('DEBUG: sendContactEmail resolved');
    console.log(`✅ Email sent! Message ID: ${result?.messageId}`);
    return res.json({ success: true, message: 'Message sent successfully.' });
  } catch (err) {
    return next(err);
  }
});

// 404 handler (must be after all routes)
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint not found' });
});

// ✅ Single error handler at the end
app.use((err, req, res, next) => {
  console.error('🔥 Express error handler:', err);
  res.status(500).json({
    success: false,
    message: err?.message || 'Internal server error',
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('🧠 Node PID:', process.pid);
  console.log(`✅ Server is running on port ${PORT}`);
  console.log(`📧 Careers Email: ${process.env.CAREERS_EMAIL}`);
  console.log(`💼 Contact Email: ${process.env.CONTACT_EMAIL}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  process.exit(0);
});
