const express = require('express');
const os = require('os');
const mongoose = require('mongoose');
const Planet = require('./models/Planet');

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB Connection (hardcoded connection string since you don’t want env vars)
mongoose.connect("mongodb://127.0.0.1:27017/solarsystem", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Middleware
app.use(express.json());

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).send('Welcome to the Solar System API (MongoDB powered)');
});

// POST /planet -> lookup by id
app.post('/planet', async (req, res) => {
  const { id } = req.body;

  try {
    const planet = await Planet.findOne({ id });
    if (!planet) return res.status(404).json({ error: 'Planet not found' });

    res.status(200).json(planet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /planets/:name -> fetch planet by name
app.get('/planets/:name', async (req, res) => {
  try {
    const planet = await Planet.findOne({ name: new RegExp(`^${req.params.name}$`, "i") });
    if (!planet) return res.status(404).json({ error: 'Planet not found' });

    res.status(200).json(planet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /planets -> fetch all planets
app.get('/planets', async (req, res) => {
  try {
    const planets = await Planet.find();
    res.status(200).json(planets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Live status endpoint
app.get('/live', (req, res) => {
  res.status(200).json({ status: 'live' });
});

// Ready status endpoint
app.get('/ready', (req, res) => {
  res.status(200).json({ status: 'ready' });
});

// OS details endpoint
app.get('/os', (req, res) => {
  const details = {
    hostname: os.hostname(),
    platform: os.platform(),
    arch: os.arch(),
    cpus: os.cpus().length,
    uptime: os.uptime()
  };
  res.status(200).json(details);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

module.exports = app;
