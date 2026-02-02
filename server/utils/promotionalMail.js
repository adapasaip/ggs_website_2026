
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const nodemailer = require('nodemailer');

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 🔑 Load env BEFORE transporter is created
dotenv.config({ path: path.resolve(__dirname, '../.env') });

console.log('MAIL HOST USED:', process.env.SMTP_HOST);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

async function sendPromotionalMail(to, product) {
  const unsubscribeUrl = `https://gagellan.aigagellan.com/api/unsubscribe?email=${encodeURIComponent(to)}`;
  
  await transporter.sendMail({
    from: `"AiGagellan" <${process.env.SMTP_USER}>`,
    to,
    subject: `Interested in ${product}? Let’s take it further`,
    html: `
      <p>Hi,</p>
      <p>We noticed your interest in <b>${product}</b>.</p>
      <p>Our team would love to show you how we can help.</p>
      <p><a href="https://gagellan.aigagellan.com/contact">Get in touch</a></p>
      <hr style="margin:20px 0;border:none;border-top:1px solid #e5e7eb;" />

      <!--
      <p style="font-size:12px; color:#6b7280; line-height:1.4;">
        You are receiving this email because you opted in to receiving product updates from Gagellan Global Solutions.
        If you would rather not receive this type of communication, please
        <a href="${unsubscribeUrl}">click here to unsubscribe</a>.
      </p>
      -->
    `
  });
}

export default sendPromotionalMail;
