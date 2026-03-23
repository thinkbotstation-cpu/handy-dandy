const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8081;
const DATA_FILE = path.join(__dirname, 'data', 'enquiries.json');

app.use(express.json());
app.use(express.static(__dirname));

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

  let enquiries = [];
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    enquiries = JSON.parse(raw);
  } catch (err) {
    // File missing or invalid — start fresh
    enquiries = [];
  }

  enquiries.push(enquiry);
  fs.writeFileSync(DATA_FILE, JSON.stringify(enquiries, null, 2), 'utf8');

  console.log(`[${enquiry.timestamp}] New enquiry from ${enquiry.name} (${enquiry.service})`);
  res.status(201).json({ success: true, enquiry });
});

// GET /enquiries — return all enquiries
app.get('/enquiries', (req, res) => {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const enquiries = JSON.parse(raw);
    res.json(enquiries);
  } catch (err) {
    res.json([]);
  }
});

app.listen(PORT, () => {
  console.log(`Handy & Dandy server running at http://localhost:${PORT}`);
});
