// app.js — Pipeline Pulse. Plain Node, zero dependencies.
const http = require('http');
const fs = require('fs');
const path = require('path');

// Jenkins stamps these into the Docker image at build time.
const info = {
  build: process.env.BUILD_NUMBER || 'local',
  commit: process.env.GIT_COMMIT_SHORT || 'unknown',
  builtAt: process.env.BUILD_TIME || new Date().toISOString(),
  by: process.env.BUILT_BY || 'your laptop',
};

const page = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');

function send(res, status, type, body) {
  res.writeHead(status, { 'Content-Type': type });
  res.end(body);
}

// A tiny "heartbeat" so the page can show uptime ticking.
const startedAt = Date.now();
function uptimeSeconds(now = Date.now()) {
  return Math.floor((now - startedAt) / 1000);
}

function createServer() {
  return http.createServer((req, res) => {
    if (req.url === '/health') {
      return send(res, 200, 'application/json', JSON.stringify({ status: 'ok' }));
    }
    if (req.url === '/api/info') {
      return send(res, 200, 'application/json', JSON.stringify({ ...info, uptime: uptimeSeconds() }));
    }
    if (req.url === '/' || req.url === '/index.html') {
      return send(res, 200, 'text/html; charset=utf-8', page);
    }
    send(res, 404, 'application/json', JSON.stringify({ error: 'no such page' }));
  });
}

module.exports = { createServer, uptimeSeconds, info };
