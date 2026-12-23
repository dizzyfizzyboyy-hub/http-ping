#!/usr/bin/env node
const http = require('http');
const https = require('https');

const url = process.argv[2];

if (!url) {
  console.error('Usage: node index.js <URL>');
  process.exit(1);
}

const start = Date.now();
const lib = url.startsWith('https:') ? https : http;

lib.get(url, (res) => {
  const ms = Date.now() - start;
  console.log(`${res.statusCode} ${url} (${ms}ms)`);
}).on('error', (err) => {
  const ms = Date.now() - start;
  console.error(`ERROR ${url} (${ms}ms): ${err.message}`);
  process.exit(1);
});
