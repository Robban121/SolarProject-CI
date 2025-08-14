const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

// Sample planet data — make sure Mercury is exactly as test expects
const planets = [
  { name: 'Mercury', info: 'Smallest planet in the Solar System' },
  { name: 'Venus', info: 'Second planet from the Sun' },
  { name: 'Earth', info: 'Our home planet' },
  { name: 'Mars', info: 'The Red Planet' }
];

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).send('Welcome to the Solar System API');
});

// GET planet by name
app.get('/planets/:name', (req, res) => {
  const planet = planets.find(
    p => p.name.toLowerCase() === req.params.name.toLowerCase()
  );

  if (!planet) {
    return res.status(404).json({ error: 'Planet not found' });
  }

  res.status(200).json(planet);
});

// Live status endpoint (JSON with status property)
app.get('/live', (req, res) => {
  res.status(200).json({ status: 'live' });
});

// Ready status endpoint (JSON with status property)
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
  console.log(`Server loaded successfully on port ${PORT}`);
});

module.exports = app; // For mocha tests
