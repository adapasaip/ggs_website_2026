const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
require('dotenv').config();
const { sendCareersEmail, sendContactEmail } = require('./server/emailService');

const app = express();

// Middleware
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:4001',
    'https://gagellan.com',
    'http://localhost:5000',
  ],
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Multer configuration for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF and Word documents are allowed.'));
    }
  },
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Root endpoint for testing
app.get('/', (req, res) => {
  res.json({
    message: 'Gagellan Backend API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /api/health',
      contact: 'POST /api/contact',
      careers: 'POST /api/careers'
    }
  });
});

/**
 * POST /api/careers
 * Handle job application submissions
 */
app.post('/api/careers', upload.single('attachment'), async (req, res) => {
  try {
    const { name, email, phone, jobTitle, experience, resume, coverLetter } = req.body;
    const file = req.file;

    // Validation
    if (!name || !email || !phone || !jobTitle || !experience || !resume) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields',
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email address',
      });
    }

    // Validate phone format
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid phone number',
      });
    }

    // Prepare form data
    const formData = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      jobTitle: jobTitle.trim(),
      experience: experience.trim(),
      resume: resume.trim(),
      coverLetter: coverLetter ? coverLetter.trim() : '',
    };

    // Send email
    console.log(`[${new Date().toISOString()}] Attempting to send careers email...`);
    console.log(`📧 From: ${process.env.CAREERS_EMAIL}`);
    console.log(`📧 To: ${process.env.CAREERS_EMAIL}`);
    console.log(`📧 Job Title: ${formData.jobTitle}`);
    
    const result = await sendCareersEmail(formData, file);
    
    console.log(`✅ [${new Date().toISOString()}] Email sent successfully!`);
    console.log(`📧 Job application received from ${formData.email}`);
    console.log(`📄 Message ID: ${result.messageId}`);

    res.json({
      success: true,
      message: 'Application submitted successfully. An email has been sent.',
    });
  } catch (error) {
    console.error('Error in /api/careers:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to submit application. Please try again later.',
    });
  }
});

/**
 * POST /api/contact
 * Handle contact form submissions
 */
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, company, subject, message } = req.body;

    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields',
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email address',
      });
    }

    // Validate phone if provided
    if (phone) {
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (!phoneRegex.test(phone)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid phone number',
        });
      }
    }

    // Prepare form data
    const formData = {
      name: name.trim(),
      email: email.trim(),
      phone: phone ? phone.trim() : '',
      company: company ? company.trim() : '',
      subject: subject.trim(),
      message: message.trim(),
    };

    // Send email
    console.log(`[${new Date().toISOString()}] Attempting to send contact email...`);
    console.log(`📧 From: ${process.env.CONTACT_EMAIL}`);
    console.log(`📧 To: ${process.env.CONTACT_EMAIL}`);
    console.log(`📧 Subject: ${formData.subject}`);
    
    const result = await sendContactEmail(formData);
    
    console.log(`✅ [${new Date().toISOString()}] Email sent successfully!`);
    console.log(`📧 Contact form received from ${formData.email}`);
    console.log(`📄 Message ID: ${result.messageId}`);

    res.json({
      success: true,
      message: 'Message sent successfully. We will get back to you soon.',
    });
  } catch (error) {
    console.error('❌ Error in /api/contact:', error.message);
    console.error('Stack:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to send message. Please try again later.',
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    message: 'An unexpected error occurred',
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found',
  });
});

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
  console.log(`📧 Careers Email: ${process.env.CAREERS_EMAIL}`);
  console.log(`💼 Contact Email: ${process.env.CONTACT_EMAIL}`);
  console.log(`🌐 CORS enabled for: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  process.exit(0);
});
