const express = require('express');
const os = require('os');
const mongoose = require('mongoose');
const Planet = require('./models/Planet'); // Make sure this model exists

const app = express();
app.use(express.json());

// Health Check
app.get('/liveness', (req, res) => {
  res.status(200).json({ status: 'UP', timestamp: new Date() });
});

app.get('/readiness', (req, res) => {
  const dbState = mongoose.connection.readyState;
  if (dbState === 1) {
    res.status(200).json({ status: 'READY', db: 'connected' });
  } else {
    res.status(500).json({ status: 'NOT READY', db: 'disconnected' });
  }
});

// OS Details
app.get('/os', (req, res) => {
  res.json({
    platform: os.platform(),
    arch: os.arch(),
    release: os.release(),
    uptime: os.uptime(),
  });
});

// Get planet by name
app.get('/planets/:name', async (req, res) => {
  try {
    const planet = await Planet.findOne({ name: req.params.name });
    if (!planet) {
      return res.status(404).json({ error: 'Planet not found' });
    }
    res.json(planet);
  } catch (err) {
    console.error('Error fetching planet:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = app;
