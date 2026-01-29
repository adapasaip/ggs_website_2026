#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Gagellan Services...\n');

// Start Backend
console.log('📡 Starting Backend Server (port 4000)...');
const backend = spawn('node', ['server.js'], {
  cwd: path.join(__dirname),
  stdio: 'inherit',
  shell: true,
});

// Wait 2 seconds for backend to start, then start frontend
setTimeout(() => {
  console.log('\n📱 Starting Frontend Server (port 3000)...');
  const frontend = spawn('npm', ['start'], {
    cwd: path.join(__dirname),
    stdio: 'inherit',
    shell: true,
    env: {
      ...process.env,
      PORT: '3000',
    },
  });

  frontend.on('close', (code) => {
    console.log(`Frontend exited with code ${code}`);
  });
}, 2000);

backend.on('close', (code) => {
  console.log(`Backend exited with code ${code}`);
});

process.on('SIGINT', () => {
  console.log('\n\nShutting down services...');
  backend.kill();
  process.exit(0);
});
