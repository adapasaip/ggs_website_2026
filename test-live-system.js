#!/usr/bin/env node

/**
 * Comprehensive Email System Test
 * Tests both Contact Form and Job Application Form endpoints
 */

const http = require('http');

console.log('\n');
console.log('╔════════════════════════════════════════════════════════╗');
console.log('║       EMAIL SYSTEM - LIVE TESTING                      ║');
console.log('║     Testing with Real Email Credentials                ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

// Test 1: Health Check
const testHealth = () => {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 4000,
      path: '/api/health',
      method: 'GET',
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode === 200) {
          console.log('✅ TEST 1: Health Check');
          console.log('   Status: 200 OK');
          console.log(`   Response: ${data}\n`);
          resolve(true);
        } else {
          reject(new Error(`Status: ${res.statusCode}`));
        }
      });
    });

    req.on('error', (error) => {
      console.log('❌ TEST 1: Health Check FAILED');
      console.log(`   Error: ${error.message}\n`);
      reject(error);
    });

    req.end();
  });
};

// Test 2: Contact Form Submission (Test Data)
const testContactForm = () => {
  return new Promise((resolve, reject) => {
    const testData = {
      name: 'Test User - System Verification',
      email: 'test.verification@example.com',
      phone: '+1 555-0123',
      company: 'QA Test Company',
      subject: 'System Test - Contact Form',
      message: 'This is an automated test message to verify the contact form is working correctly. Email system is operational.',
    };

    const postData = JSON.stringify(testData);

    const options = {
      hostname: 'localhost',
      port: 4000,
      path: '/api/contact',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData),
      },
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          if (res.statusCode === 200 && response.success) {
            console.log('✅ TEST 2: Contact Form Submission');
            console.log('   Status: 200 OK');
            console.log(`   Response: ${response.message}`);
            console.log('   Will be sent to: websales@gagellan.com\n');
            resolve(true);
          } else {
            console.log('❌ TEST 2: Contact Form FAILED');
            console.log(`   Status: ${res.statusCode}`);
            console.log(`   Response: ${data}\n`);
            resolve(false);
          }
        } catch (e) {
          console.log('❌ TEST 2: Contact Form FAILED');
          console.log(`   Error: Invalid JSON response: ${data}\n`);
          resolve(false);
        }
      });
    });

    req.on('error', (error) => {
      console.log('❌ TEST 2: Contact Form FAILED');
      console.log(`   Error: ${error.message}\n`);
      resolve(false);
    });

    req.write(postData);
    req.end();
  });
};

// Test 3: Job Application Form Submission (Test Data - No File)
const testJobApplication = () => {
  return new Promise((resolve, reject) => {
    const testData = {
      name: 'Test Applicant - System Verification',
      email: 'test.applicant@example.com',
      phone: '+1 555-0456',
      jobTitle: 'Software Engineer - System Test',
      experience: '5-10',
      resume: 'This is a test resume summary for system verification. The job application form is working correctly and all data is being transmitted properly.',
      coverLetter: 'This is a test cover letter. The system is functional and ready for production use.',
    };

    const postData = JSON.stringify(testData);

    const options = {
      hostname: 'localhost',
      port: 4000,
      path: '/api/careers',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData),
      },
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          if (res.statusCode === 200 && response.success) {
            console.log('✅ TEST 3: Job Application Submission');
            console.log('   Status: 200 OK');
            console.log(`   Response: ${response.message}`);
            console.log('   Will be sent to: webcareers@gagellan.com\n');
            resolve(true);
          } else {
            console.log('❌ TEST 3: Job Application FAILED');
            console.log(`   Status: ${res.statusCode}`);
            console.log(`   Response: ${data}\n`);
            resolve(false);
          }
        } catch (e) {
          console.log('❌ TEST 3: Job Application FAILED');
          console.log(`   Error: Invalid JSON response: ${data}\n`);
          resolve(false);
        }
      });
    });

    req.on('error', (error) => {
      console.log('❌ TEST 3: Job Application FAILED');
      console.log(`   Error: ${error.message}\n`);
      resolve(false);
    });

    req.write(postData);
    req.end();
  });
};

// Test 4: Validation Test (Missing Required Field)
const testValidation = () => {
  return new Promise((resolve, reject) => {
    const invalidData = {
      name: 'Invalid Test',
      // email is missing - required field
      phone: '+1 555-0789',
      company: 'Test Company',
      subject: 'Test Subject',
      message: 'Test message',
    };

    const postData = JSON.stringify(invalidData);

    const options = {
      hostname: 'localhost',
      port: 4000,
      path: '/api/contact',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData),
      },
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          if (res.statusCode === 400) {
            console.log('✅ TEST 4: Validation (Expected Error Handling)');
            console.log('   Status: 400 Bad Request');
            console.log(`   Response: ${response.message}`);
            console.log('   ✓ System correctly rejects invalid data\n');
            resolve(true);
          } else {
            console.log('❌ TEST 4: Validation FAILED');
            console.log(`   Expected status 400, got ${res.statusCode}\n`);
            resolve(false);
          }
        } catch (e) {
          console.log('❌ TEST 4: Validation FAILED');
          console.log(`   Error: ${e.message}\n`);
          resolve(false);
        }
      });
    });

    req.on('error', (error) => {
      console.log('❌ TEST 4: Validation FAILED');
      console.log(`   Error: ${error.message}\n`);
      resolve(false);
    });

    req.write(postData);
    req.end();
  });
};

// Run all tests
(async () => {
  try {
    console.log('Waiting for server to be ready...\n');
    
    // Give server time to fully start
    await new Promise(resolve => setTimeout(resolve, 1000));

    const results = [];
    
    // Run tests sequentially
    results.push(await testHealth());
    results.push(await testContactForm());
    results.push(await testJobApplication());
    results.push(await testValidation());

    // Summary
    console.log('╔════════════════════════════════════════════════════════╗');
    console.log('║               TEST SUMMARY                             ║');
    console.log('╠════════════════════════════════════════════════════════╣');
    console.log(`║ Test 1 (Health Check):           ${results[0] ? '✅ PASS' : '❌ FAIL'}                    ║`);
    console.log(`║ Test 2 (Contact Form):           ${results[1] ? '✅ PASS' : '❌ FAIL'}                    ║`);
    console.log(`║ Test 3 (Job Application):        ${results[2] ? '✅ PASS' : '❌ FAIL'}                    ║`);
    console.log(`║ Test 4 (Validation):             ${results[3] ? '✅ PASS' : '❌ FAIL'}                    ║`);
    console.log('╠════════════════════════════════════════════════════════╣');
    const allPassed = results.every(r => r);
    console.log(`║ Overall Status:                  ${allPassed ? '✅ ALL TESTS PASSED' : '❌ SOME TESTS FAILED'}   ║`);
    console.log('╚════════════════════════════════════════════════════════╝\n');

    if (allPassed) {
      console.log('🎉 Email System is Fully Operational!\n');
      console.log('Next Steps:');
      console.log('1. ✅ Backend server is running on port 4000');
      console.log('2. ⏭️  Start React: npm start');
      console.log('3. 🧪 Test forms in browser:');
      console.log('   - Contact Form: http://localhost:3000/contact');
      console.log('   - Job Application: http://localhost:3000/careers');
      console.log('4. 📧 Check email inboxes:');
      console.log('   - websales@gagellan.com (Contact Form)');
      console.log('   - webcareers@gagellan.com (Job Application)\n');
    }

    process.exit(allPassed ? 0 : 1);
  } catch (error) {
    console.error('\n❌ Test Suite Failed:', error.message);
    process.exit(1);
  }
})();
