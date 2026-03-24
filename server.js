const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8081;
const DATA_FILE = path.join(__dirname, 'data', 'enquiries.json');
const ADMIN_KEY = 'admin123';

// Ensure data directory exists
const dataDir = path.dirname(DATA_FILE);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// CORS headers
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use(express.json());
app.use(express.static(__dirname));

// Helper: read enquiries from disk
function readEnquiries() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

// Helper: write enquiries to disk
function writeEnquiries(enquiries) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(enquiries, null, 2), 'utf8');
}

// GET /health — uptime & enquiry count
app.get('/health', (req, res) => {
  const enquiries = readEnquiries();
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    enquiries: enquiries.length,
    version: '1.0.0'
  });
});

// POST /enquiries — append new enquiry
app.post('/enquiries', (req, res) => {
  const { name, phone, email, service, message } = req.body;

  if (!name || !phone || !service || !message) {
    return res.status(400).json({ error: 'Missing required fields: name, phone, service, message' });
  }

  const enquiry = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    name: String(name).trim(),
    phone: String(phone).trim(),
    email: email ? String(email).trim() : '',
    service: String(service).trim(),
    message: String(message).trim()
  };

  const enquiries = readEnquiries();
  enquiries.push(enquiry);
  writeEnquiries(enquiries);

  console.log(`[${enquiry.timestamp}] New enquiry from ${enquiry.name} (${enquiry.service})`);
  res.status(201).json({ success: true, enquiry });
});

// GET /enquiries — password-protected list
app.get('/enquiries', (req, res) => {
  if (req.query.key !== ADMIN_KEY) {
    return res.status(401).json({ error: 'Unauthorized. Provide ?key=admin123' });
  }
  res.json(readEnquiries());
});

app.listen(PORT, () => {
  console.log(`Handy & Dandy server v1.0.0 running at http://localhost:${PORT}`);
});
