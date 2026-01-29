#!/usr/bin/env node

/**
 * Comprehensive Email System Test & Verification Script
 * Run: node verify-setup.js
 */

const fs = require('fs');
const path = require('path');

console.log('\n');
console.log('╔════════════════════════════════════════════════════════════╗');
console.log('║     Email System Setup Verification                        ║');
console.log('║     Gagellan Website - Contact & Careers Forms             ║');
console.log('╚════════════════════════════════════════════════════════════╝\n');

// 1. Check .env file
console.log('📋 Checking Configuration Files...\n');

const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  console.log('❌ .env file not found!');
  process.exit(1);
}
console.log('✅ .env file exists');

// 2. Check required environment variables
require('dotenv').config();

const requiredEnvVars = [
  'CAREERS_EMAIL',
  'CAREERS_PASSWORD',
  'CONTACT_EMAIL',
  'CONTACT_PASSWORD',
  'SMTP_HOST',
  'SMTP_PORT',
];

let configValid = true;
console.log('\n🔐 Checking Email Credentials...\n');

for (const envVar of requiredEnvVars) {
  const value = process.env[envVar];
  if (!value) {
    console.log(`❌ ${envVar}: NOT SET`);
    configValid = false;
  } else if (envVar.includes('PASSWORD') && value === 'YOUR_APP_PASSWORD_HERE') {
    console.log(`⚠️  ${envVar}: PLACEHOLDER (needs to be updated)`);
    configValid = false;
  } else if (envVar.includes('PASSWORD')) {
    console.log(`✅ ${envVar}: SET (${value.substring(0, 4)}...)`);
  } else {
    console.log(`✅ ${envVar}: ${value}`);
  }
}

// 3. Check backend files
console.log('\n📦 Checking Backend Files...\n');

const requiredFiles = [
  'server.js',
  'server/emailService.js',
  'src/components/ContactForm.jsx',
  'src/components/JobApplicationForm.jsx',
];

for (const file of requiredFiles) {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file}: NOT FOUND`);
    configValid = false;
  }
}

// 4. Verify frontend integration
console.log('\n🎨 Verifying Frontend Integration...\n');

const contactFormPath = path.join(__dirname, 'src/components/ContactForm.jsx');
const jobFormPath = path.join(__dirname, 'src/components/JobApplicationForm.jsx');

try {
  const contactForm = fs.readFileSync(contactFormPath, 'utf8');
  if (contactForm.includes('REACT_APP_BACKEND_URL') && contactForm.includes('/api/contact')) {
    console.log('✅ ContactForm.jsx: API integration present');
  } else {
    console.log('❌ ContactForm.jsx: API integration missing');
    configValid = false;
  }

  const jobForm = fs.readFileSync(jobFormPath, 'utf8');
  if (jobForm.includes('REACT_APP_BACKEND_URL') && jobForm.includes('/api/careers')) {
    console.log('✅ JobApplicationForm.jsx: API integration present');
  } else {
    console.log('❌ JobApplicationForm.jsx: API integration missing');
    configValid = false;
  }
} catch (error) {
  console.log('❌ Error reading form files:', error.message);
  configValid = false;
}

// 5. Check npm packages
console.log('\n📚 Checking Required Packages...\n');

const packageJsonPath = path.join(__dirname, 'package.json');
try {
  const packageJson = require(packageJsonPath);
  const requiredPackages = ['express', 'cors', 'multer', 'nodemailer', 'dotenv'];
  
  for (const pkg of requiredPackages) {
    if (packageJson.dependencies[pkg] || packageJson.devDependencies[pkg]) {
      console.log(`✅ ${pkg}`);
    } else {
      console.log(`❌ ${pkg}: NOT INSTALLED`);
      configValid = false;
    }
  }
} catch (error) {
  console.log('❌ Error reading package.json:', error.message);
  configValid = false;
}

// Final report
console.log('\n' + '═'.repeat(60));
if (configValid) {
  console.log('\n✅ All checks passed!\n');
  console.log('📖 Setup Instructions:');
  console.log('');
  console.log('1. Get Office 365 App Passwords:');
  console.log('   - Go to https://account.microsoft.com/account/security-info');
  console.log('   - Enable two-factor authentication if not already enabled');
  console.log('   - Generate app passwords for both email accounts');
  console.log('');
  console.log('2. Update .env file:');
  console.log(`   CAREERS_PASSWORD=<your-app-password>`);
  console.log(`   CONTACT_PASSWORD=<your-app-password>`);
  console.log('');
  console.log('3. Start the backend server:');
  console.log('   npm run server');
  console.log('');
  console.log('4. In another terminal, start React:');
  console.log('   npm start');
  console.log('');
  console.log('5. Test the forms:');
  console.log('   - Contact Form: /contact');
  console.log('   - Job Application: /careers');
  console.log('');
  console.log('📧 For detailed setup, see: EMAIL_SETUP_GUIDE.md');
  console.log('\n' + '═'.repeat(60) + '\n');
} else {
  console.log('\n❌ Setup verification failed!\n');
  console.log('⚠️  Please address the issues marked with ❌ or ⚠️');
  console.log('\n' + '═'.repeat(60) + '\n');
  process.exit(1);
}
