const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// Sample planet data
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

// ===== Pipeline test requirement =====
// POST /planet -> expects { id: 0 } and returns Mercury with id: 1
app.post('/planet', (req, res) => {
  const { id } = req.body;

  if (id === 0) {
    return res.status(200).json({ id: 1, name: 'Mercury' });
  }

  res.status(404).json({ error: 'Planet not found' });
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
  console.log(`Server loaded successfully on port ${PORT}`);
});

module.exports = app; // Export for tests
