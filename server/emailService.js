console.log("CAREERS_EMAIL:", process.env.CAREERS_EMAIL);
console.log("CAREERS_PASSWORD length:", process.env.CAREERS_PASSWORD?.length);
// Debug: Log email credentials (do not log actual password)
console.log("CONTACT_EMAIL:", process.env.CONTACT_EMAIL);
console.log("CONTACT_PASSWORD length:", process.env.CONTACT_PASSWORD?.length);
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const nodemailer = require('nodemailer');

/**
 * Create email transporter for a specific email account
 */
const createTransporter = (email, password) => {
  console.log("createTransporter user:", email);
  console.log("createTransporter pass length:", password?.length);
  console.log("createTransporter pass preview:", JSON.stringify(password?.slice(0, 4)));
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.office365.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    requireTLS: true,
    auth: { user: email, pass: password },

    // 🔎 Debug
    logger: true,
    debug: true,
  });
};

/**
 * Send careers/job application email
 */
const sendCareersEmail = async (formData, attachment) => {
  const transporter = createTransporter(
    process.env.CAREERS_EMAIL,
    process.env.CAREERS_PASSWORD
  );

  const attachments = attachment
    ? [
        {
          filename: attachment.originalname,
          content: attachment.buffer,
        },
      ]
    : [];

  const mailOptions = {
    from: `"Careers Portal" <${process.env.CAREERS_EMAIL}>`,
    to: process.env.CAREERS_EMAIL,
    replyTo: formData.email,
    subject: `New Job Application: ${formData.jobTitle} - ${formData.name}`,
    html: `
      <h2>New Job Application Received</h2>
      <p><strong>Name:</strong> ${formData.name}</p>
      <p><strong>Email:</strong> ${formData.email}</p>
      <p><strong>Phone:</strong> ${formData.phone}</p>
      <p><strong>Job Title Applied:</strong> ${formData.jobTitle}</p>
      <p><strong>Area of Expertise:</strong> ${formData.experience}</p>
      
      <h3>Resume/CV Summary:</h3>
      <pre>${escapeHtml(formData.resume)}</pre>
      
      <h3>Cover Letter:</h3>
      <pre>${escapeHtml(formData.coverLetter)}</pre>
      
      <hr>
      <p><em>This is an automated email from the careers portal. Please reply to ${formData.email}</em></p>
    `,
    text: `
New Job Application Received

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Job Title Applied: ${formData.jobTitle}
Area of Expertise: ${formData.experience}

Resume/CV Summary:
${formData.resume}

Cover Letter:
${formData.coverLetter}
    `.trim(),
    attachments,
  };

  return transporter.sendMail(mailOptions);
};

/**
 * Send contact form email
 */
const sendContactEmail = async (formData) => {
  const transporter = createTransporter(
    process.env.CONTACT_EMAIL,
    process.env.CONTACT_PASSWORD
  );

  const mailOptions = {
    from: `"Contact Form" <${process.env.CONTACT_EMAIL}>`,
    to: process.env.CONTACT_EMAIL,
    replyTo: formData.email,
    subject: `Contact Inquiry from ${formData.name}: ${formData.subject}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${formData.name}</p>
      <p><strong>Email:</strong> ${formData.email}</p>
      <p><strong>Phone:</strong> ${formData.phone || 'Not provided'}</p>
      <p><strong>Company:</strong> ${formData.company || 'Not provided'}</p>
      <p><strong>Subject:</strong> ${formData.subject}</p>
      
      <h3>Message:</h3>
      <pre>${escapeHtml(formData.message)}</pre>
      
      <hr>
      <p><em>This is an automated email from the contact form. Please reply to ${formData.email}</em></p>
    `,
    text: `
New Contact Form Submission

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Company: ${formData.company || 'Not provided'}
Subject: ${formData.subject}

Message:
${formData.message}
    `.trim(),
  };

  return transporter.sendMail(mailOptions);
};

/**
 * Escape HTML characters
 */
const escapeHtml = (text) => {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

export { sendCareersEmail, sendContactEmail, createTransporter };
