#!/usr/bin/env node
/**
 * Simple test to verify backend email server is listening
 */

const http = require('http');
const path = require('path');

// Test 1: Health Check
console.log('\n=== EMAIL SYSTEM TEST ===\n');
console.log('Test 1: Checking server health...');

const healthCheck = async () => {
  return new Promise((resolve) => {
    const req = http.get('http://localhost:5000/health', (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`✅ Health Check - Status: ${res.statusCode}`);
        console.log(`   Response: ${data}\n`);
        resolve(res.statusCode === 200);
      });
    });

    req.on('error', (err) => {
      console.log(`❌ Health Check Failed: ${err.message}`);
      console.log('   Make sure server is running: node server.js\n');
      resolve(false);
    });

    setTimeout(() => {
      req.abort();
      console.log('❌ Health Check Timeout\n');
      resolve(false);
    }, 5000);
  });
};

// Test 2: Send Contact Email
const sendContactEmail = async () => {
  console.log('Test 2: Sending contact form email...');
  
  const postData = JSON.stringify({
    type: "contact",
    data: {
      fullName: "Test User",
      email: "testuser@example.com",
      phone: "+1-555-123-4567",
      company: "Test Company",
      subject: "Test Contact Form",
      message: "This is a test message from the email system verification."
    }
  });

  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: '/api/email/send',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`✅ Contact Email Sent - Status: ${res.statusCode}`);
        console.log(`   Response: ${data}`);
        console.log(`   📧 Should arrive in: websales@gagellan.com\n`);
        resolve(res.statusCode === 200);
      });
    });

    req.on('error', (err) => {
      console.log(`❌ Contact Email Failed: ${err.message}\n`);
      resolve(false);
    });

    req.write(postData);
    req.end();

    setTimeout(() => {
      req.abort();
      console.log('❌ Contact Email Request Timeout\n');
      resolve(false);
    }, 5000);
  });
};

// Test 3: Send Job Application Email
const sendJobEmail = async () => {
  console.log('Test 3: Sending job application email...');

  const postData = JSON.stringify({
    type: "careers",
    data: {
      fullName: "Job Applicant",
      email: "applicant@example.com",
      phone: "+1-555-987-6543",
      jobTitle: "Senior Developer",
      experience: "5",
      resume: "Test resume content",
      coverLetter: "Test cover letter"
    }
  });

  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: '/api/email/send',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`✅ Job Email Sent - Status: ${res.statusCode}`);
        console.log(`   Response: ${data}`);
        console.log(`   📧 Should arrive in: webcareers@gagellan.com\n`);
        resolve(res.statusCode === 200);
      });
    });

    req.on('error', (err) => {
      console.log(`❌ Job Email Failed: ${err.message}\n`);
      resolve(false);
    });

    req.write(postData);
    req.end();

    setTimeout(() => {
      req.abort();
      console.log('❌ Job Email Request Timeout\n');
      resolve(false);
    }, 5000);
  });
};

// Run all tests
const runTests = async () => {
  const health = await healthCheck();
  
  if (health) {
    await new Promise(r => setTimeout(r, 1000));
    const contact = await sendContactEmail();
    
    if (contact) {
      await new Promise(r => setTimeout(r, 1000));
      await sendJobEmail();
    }
  }

  console.log('=== TEST COMPLETE ===\n');
  console.log('📧 Email Inbox Credentials:');
  console.log('   - Contact/Sales: websales@gagellan.com');
  console.log('   - Careers: webcareers@gagellan.com');
  console.log('   - SMTP Server: mail.gagellan.com:465\n');
  
  process.exit(0);
};

runTests().catch(err => {
  console.error('Test error:', err);
  process.exit(1);
});
