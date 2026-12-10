// app.js — the whole app. No frameworks, no dependencies, just Node.
const http = require('http');
const fs = require('fs');
const path = require('path');

// These values are stamped into the Docker image by GitHub Actions.
// Running locally? You'll just see "local".
const build = {
  commit: process.env.GIT_SHA || 'local',
  builtAt: process.env.BUILD_TIME || new Date().toISOString(),
  by: process.env.BUILT_BY || 'your laptop',
};

const fortunes = [
  'It works on my machine. Now it works in a container too.',
  'Your next push will be green. Probably.',
  'A failing test today saves a 2 a.m. phone call tomorrow.',
  'Chai first, then git push.',
  'Ship small, ship often, sleep well.',
  'The pipeline remembers everything you forgot.',
  'Never deploy on Friday evening. The pipeline will, though.',
];

function pickFortune(seed = Date.now()) {
  return fortunes[Math.abs(seed) % fortunes.length];
}

const page = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');

function send(res, status, type, body) {
  res.writeHead(status, { 'Content-Type': type });
  res.end(body);
}

function createServer() {
  return http.createServer((req, res) => {
    if (req.url === '/health') {
      return send(res, 200, 'application/json', JSON.stringify({ status: 'ok' }));
    }
    if (req.url === '/api/build') {
      return send(res, 200, 'application/json', JSON.stringify(build));
    }
    if (req.url === '/api/fortune') {
      return send(res, 200, 'application/json', JSON.stringify({ fortune: pickFortune() }));
    }
    if (req.url === '/' || req.url === '/index.html') {
      return send(res, 200, 'text/html; charset=utf-8', page);
    }
    send(res, 404, 'application/json', JSON.stringify({ error: 'nothing brewing here' }));
  });
}

module.exports = { createServer, pickFortune, fortunes, build };
