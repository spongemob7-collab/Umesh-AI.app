#!/usr/bin/env node

const { spawn } = require('child_process');
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

const APP_DIR = __dirname;
const PORT = 3000;

console.log('\n====================================');
console.log('  Umesh AI - Starting...');
console.log('====================================\n');

// Check if Node.js is available
try {
  execSync('node --version', { stdio: 'ignore' });
} catch (e) {
  console.error('ERROR: Node.js is not installed!');
  console.error('Please download from: https://nodejs.org/');
  process.exit(1);
}

// Check and install dependencies
if (!fs.existsSync(path.join(APP_DIR, 'node_modules'))) {
  console.log('Installing dependencies...\n');
  try {
    execSync('npm install', { cwd: APP_DIR, stdio: 'inherit' });
  } catch (e) {
    console.error('ERROR: Failed to install dependencies!');
    process.exit(1);
  }
}

// Start server
console.log('\nStarting server...\n');
const server = spawn('node', ['server.js'], {
  cwd: APP_DIR,
  stdio: 'inherit',
  shell: true
});

// Wait a moment then open browser
setTimeout(() => {
  console.log('\nOpening browser...');
  const url = `http://localhost:${PORT}`;
  
  let openCommand;
  if (process.platform === 'win32') {
    openCommand = `start ${url}`;
  } else if (process.platform === 'darwin') {
    openCommand = `open ${url}`;
  } else {
    openCommand = `xdg-open ${url}`;
  }
  
  try {
    execSync(openCommand);
  } catch (e) {
    console.log(`\nPlease open your browser and visit: ${url}`);
  }
}, 2000);

server.on('error', (err) => {
  console.error('Server error:', err);
  process.exit(1);
});
