#!/usr/bin/env node

/**
 * Test script for email sending functionality
 * Tests both the backend email service and frontend form integration
 */

const http = require('http');
const dotenv = require('dotenv');

// Load environment variables
const path = require('path');
dotenv.config({ path: path.join(__dirname, 'server', '.env') });

console.log('=== Email System Test Suite ===\n');
console.log('Environment Variables:');
console.log(`SMTP_HOST: ${process.env.SMTP_HOST}`);
console.log(`SMTP_PORT: ${process.env.SMTP_PORT}`);
console.log(`SMTP_SECURE: ${process.env.SMTP_SECURE}`);
console.log(`SMTP_USER: ${process.env.SMTP_USER}`);
console.log(`CONTACT_EMAIL: ${process.env.CONTACT_EMAIL}`);
console.log(`CAREERS_EMAIL: ${process.env.CAREERS_EMAIL}`);
console.log('\n=== Test 1: Sending Contact Form Email ===\n');

const contactFormData = {
  fullName: 'Test User',
  email: 'testuser@example.com',
  phone: '+1-555-123-4567',
  company: 'Test Company',
  subject: 'Test Contact Form',
  message: 'This is a test message from the contact form validation system.'
};

const postData = JSON.stringify({
  type: 'contact',
  data: contactFormData
});

const options = {
  //hostname: 'localhost', 
  hostname: '127.0.0.1', // test mode
  port: 5000,
  path: '/api/contact',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

console.log("Requesting:", `${options.method} http://${options.hostname}:${options.port}${options.path}`);
const req = http.request(options, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log(`Status: ${res.statusCode}`);
    console.log(`Response: ${data}\n`);
    
    if (res.statusCode === 200) {
      console.log('✅ Contact form email sent successfully!');
      console.log('Expected recipient: ' + process.env.CONTACT_EMAIL);
      console.log('\n=== Test 2: Sending Job Application Email ===\n');
      
      // Test job application
      const jobFormData = {
        fullName: 'Job Applicant',
        email: 'applicant@example.com',
        phone: '+1-555-987-6543',
        position: 'Senior Developer',
        experience: '5',
        resume: 'base64_encoded_resume_data',
        coverLetter: 'Cover letter text'
      };
      
      const jobPostData = JSON.stringify({
        type: 'careers',
        data: jobFormData
      });
      
      const jobOptions = {
        hostname: 'localhost',
        port: 5000,
        path: '/api/email/send',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(jobPostData)
        }
      };
      
      const jobReq = http.request(jobOptions, (jobRes) => {
        let jobData = '';
        
        jobRes.on('data', (chunk) => {
          jobData += chunk;
        });
        
        jobRes.on('end', () => {
          console.log(`Status: ${jobRes.statusCode}`);
          console.log(`Response: ${jobData}\n`);
          
          if (jobRes.statusCode === 200) {
            console.log('✅ Job application email sent successfully!');
            console.log('Expected recipient: ' + process.env.CAREERS_EMAIL);
            console.log('\n=== Test Summary ===');
            console.log('✅ Both email types sent successfully');
            console.log('📧 Check your inboxes:');
            console.log(`  - Contact form: ${process.env.CONTACT_EMAIL}`);
            console.log(`  - Job applications: ${process.env.CAREERS_EMAIL}`);
          } else {
            console.log('❌ Job application email failed');
          }
        });
      });
      
      jobReq.on('error', (e) => {
        console.error(`❌ Job application request error: ${e.message}`);
      });
      
      jobReq.write(jobPostData);
      jobReq.end();
    } else {
      console.log('❌ Contact form email failed');
    }
  });
});

req.on('error', (e) => {
  console.error('❌ Contact form request error:', e);
  console.error('Message:', e?.message);
  console.error('Code:', e?.code);
  console.error('Stack:', e?.stack);
  console.log('\nMake sure the backend server is running and the URL/port is correct.');
});


req.write(postData);
req.end();
