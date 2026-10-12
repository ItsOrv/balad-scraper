// Test manifest.json structure and Chrome extension requirements

const fs = require('fs');
const path = require('path');

console.log('Testing manifest.json structure...\n');

// Read manifest
const manifestPath = path.join(__dirname, '..', 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));

