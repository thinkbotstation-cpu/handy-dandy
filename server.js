const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8081;
const DATA_FILE = path.join(__dirname, 'data', 'enquiries.json');
const ADMIN_KEY = process.env.ADMIN_KEY || 'admin123';

const VALID_STATUSES = ['new', 'contacted', 'booked', 'completed', 'archived'];

// Ensure data directory exists
const dataDir = path.dirname(DATA_FILE);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// CORS headers
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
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

// Helper: generate unique ID (timestamp + 4 random digits)
function generateId() {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return Number(String(Date.now()) + String(rand));
}

// GET /health — uptime & enquiry count
app.get('/health', (req, res) => {
  const enquiries = readEnquiries();
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    enquiries: enquiries.length,
    version: '1.1.0'
  });
});

// POST /enquiries — append new enquiry
app.post('/enquiries', (req, res) => {
  const { name, phone, email, service, message } = req.body;

  if (!name || !phone || !service || !message) {
    return res.status(400).json({ error: 'Missing required fields: name, phone, service, message' });
  }

  const enquiry = {
    id: generateId(),
    createdAt: new Date().toISOString(),
    name: String(name).trim(),
    phone: String(phone).trim(),
    email: email ? String(email).trim() : '',
    service: String(service).trim(),
    message: String(message).trim(),
    status: 'new'
  };

  const enquiries = readEnquiries();
  enquiries.push(enquiry);
  writeEnquiries(enquiries);

  console.log(`[${enquiry.createdAt}] New enquiry from ${enquiry.name} (${enquiry.service})`);
  res.status(201).json({ success: true, enquiry });
});

// GET /enquiries — password-protected list
app.get('/enquiries', (req, res) => {
  if (req.query.key !== ADMIN_KEY) {
    return res.status(401).json({ error: 'Unauthorized. Provide ?key=YOUR_ADMIN_KEY' });
  }
  res.json(readEnquiries());
});

// PATCH /enquiries/:id — update enquiry status
app.patch('/enquiries/:id', (req, res) => {
  if (req.query.key !== ADMIN_KEY) {
    return res.status(401).json({ error: 'Unauthorized. Provide ?key=YOUR_ADMIN_KEY' });
  }

  const id = Number(req.params.id);
  const enquiries = readEnquiries();
  const enquiry = enquiries.find(e => e.id === id);

  if (!enquiry) {
    return res.status(404).json({ error: 'Enquiry not found' });
  }

  if (req.body.status !== undefined) {
    if (!VALID_STATUSES.includes(req.body.status)) {
      return res.status(400).json({ error: 'Invalid status. Valid: ' + VALID_STATUSES.join(', ') });
    }
    enquiry.status = req.body.status;
  }

  writeEnquiries(enquiries);
  res.json({ success: true, enquiry });
});

// DELETE /enquiries/:id — delete enquiry
app.delete('/enquiries/:id', (req, res) => {
  if (req.query.key !== ADMIN_KEY) {
    return res.status(401).json({ error: 'Unauthorized. Provide ?key=YOUR_ADMIN_KEY' });
  }

  const id = Number(req.params.id);
  const enquiries = readEnquiries();
  const index = enquiries.findIndex(e => e.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Enquiry not found' });
  }

  enquiries.splice(index, 1);
  writeEnquiries(enquiries);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Handy & Dandy server v1.1.0 running at http://localhost:${PORT}`);
  if (ADMIN_KEY === 'admin123') {
    console.log('\u26a0\ufe0f  WARNING: Using default admin key. Set ADMIN_KEY env var for production.');
  }
});
