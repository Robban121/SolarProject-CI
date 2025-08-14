const express = require('express');
const os = require('os');

const app = express();
const port = process.env.PORT || 3000;

// In-memory planets data
let planets = [];

// Simulate seeding planets (without MongoDB)
function loadPlanets() {
    planets = [
        { name: 'Mercury', description: 'Smallest planet, closest to the Sun.' },
        { name: 'Venus', description: 'Hottest planet in the Solar System.' },
        { name: 'Earth', description: 'Our home planet.' },
        { name: 'Mars', description: 'The red planet.' },
        { name: 'Jupiter', description: 'The largest planet in our Solar System.' },
        { name: 'Saturn', description: 'Known for its rings.' },
        { name: 'Uranus', description: 'An ice giant with a tilt.' },
        { name: 'Neptune', description: 'The farthest known planet in the Solar System.' }
    ];
}

// Routes
app.get('/', (req, res) => {
    res.send('Solar System API');
});

app.get('/planets/:name', (req, res) => {
    const planet = planets.find(p => p.name.toLowerCase() === req.params.name.toLowerCase());
    if (planet) {
        res.status(200).json(planet);
    } else {
        res.status(404).send();
    }
});

app.get('/os', (req, res) => {
    res.status(200).json({
        platform: os.platform(),
        arch: os.arch(),
        cpus: os.cpus().length
    });
});

// Health check endpoints
app.get('/live', (req, res) => {
    res.status(200).json({ status: 'I am alive!' });
});

app.get('/ready', (req, res) => {
    res.status(200).json({ status: 'I am ready!' });
});

// Start server
app.listen(port, () => {
    loadPlanets();
    console.log(`Server loaded successfully on port ${port}`);
});

module.exports = app;
