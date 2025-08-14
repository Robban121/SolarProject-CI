require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');
const path = require('path');
const fs = require('fs').promises;
const Planet = require('./models/Planet');

const app = express();
app.use(express.json());

// ----------------- ROUTES -----------------

// Fetch a planet by ID
app.post('/planet', async (req, res) => {
    try {
        const planetData = await Planet.findOne({ id: req.body.id });
        if (!planetData) {
            return res.status(404).json({ error: "Planet not found. Select a number from 0 - 9" });
        }
        res.json(planetData);
    } catch (err) {
        console.error("Error fetching planet:", err);
        res.status(500).json({ error: "Server error while fetching planet data" });
    }
});

// Serve home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve API docs
app.get('/api-docs', async (req, res) => {
    try {
        const data = await fs.readFile('oas.json', 'utf8');
        res.json(JSON.parse(data));
    } catch (err) {
        console.error('Error reading file:', err);
        res.status(500).json({ error: 'Error reading API documentation' });
    }
});

// Live status endpoint
app.get('/live', (req, res) => {
    res.json({ status: "Server is running", timestamp: new Date() });
});

// ----------------- DATABASE CONNECTION -----------------

// MongoDB URI - from .env or default to local VM
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/solarSystem';
const PORT = process.env.PORT || 3000;

mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => {
    console.log(`✅ Connected to MongoDB at ${MONGO_URI}`);
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
})
.catch(err => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
});
