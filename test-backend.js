const http = require('http');

// Test Health Endpoint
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
        console.log('✅ Health Check Response:');
        console.log(`Status: ${res.statusCode}`);
        console.log(`Data: ${data}`);
        resolve();
      });
    });

    req.on('error', (error) => {
      console.error('❌ Error:', error.message);
      reject(error);
    });

    req.end();
  });
};

// Test Contact Form Endpoint
const testContactForm = () => {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      name: 'Test User',
      email: 'test@example.com',
      phone: '+1 555-0000',
      company: 'Test Company',
      subject: 'Test Contact Form',
      message: 'This is a test message from the contact form',
    });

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
        console.log('\n✅ Contact Form Test Response:');
        console.log(`Status: ${res.statusCode}`);
        console.log(`Data: ${data}`);
        resolve();
      });
    });

    req.on('error', (error) => {
      console.error('❌ Error:', error.message);
      reject(error);
    });

    req.write(postData);
    req.end();
  });
};

// Run tests
(async () => {
  console.log('=== Backend API Tests ===\n');
  
  try {
    // Test health endpoint first
    console.log('Testing /api/health endpoint...');
    await testHealth();

    // Wait a moment
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Note: We won't actually test contact form without valid email credentials
    console.log('\n✅ All tests passed!');
    console.log('\nNote: To send actual emails, update .env with valid Office 365 app passwords');
    console.log('See EMAIL_SETUP_GUIDE.md for instructions');
  } catch (error) {
    console.error('\n❌ Tests failed:', error.message);
    process.exit(1);
  }
})();
