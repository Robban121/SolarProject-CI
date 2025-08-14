// app.js
const path = require('path');
const fs = require('fs').promises;
const express = require('express');
const http = require('http');
const OS = require('os');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

// ===== Middleware =====
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '/')));
app.use(cors());

// ===== MongoDB Connection =====
const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/superData";
const mongoOptions = {};

if (process.env.MONGO_USERNAME && process.env.MONGO_PASSWORD) {
    mongoOptions.user = process.env.MONGO_USERNAME;
    mongoOptions.pass = process.env.MONGO_PASSWORD;
}

async function connectDB() {
    try {
        await mongoose.connect(mongoUri, mongoOptions);
        console.log("✅ MongoDB Connection Successful");
    } catch (err) {
        console.error("❌ MongoDB Connection Error:", err);
        process.exit(1);
    }
}

// ===== Schema & Model =====
const planetSchema = new mongoose.Schema({
    name: String,
    id: Number,
    description: String,
    image: String,
    velocity: String,
    distance: String
});

const Planet = mongoose.model('planets', planetSchema);

// ===== Routes =====

// Get planet by ID
app.post('/planet', async (req, res) => {
    try {
        const planetId = Number(req.body.id);
        const planetData = await Planet.findOne({ id: planetId });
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
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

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

// OS info
app.get('/os', (req, res) => res.json({ os: OS.hostname(), env: process.env.NODE_ENV }));

// Health checks
app.get('/live', (req, res) => res.json({ status: "live" }));
app.get('/ready', (req, res) => res.json({ status: "ready" }));

// ===== Start server only if run directly =====
if (require.main === module) {
    connectDB().then(() => {
        const PORT = process.env.PORT || 3000;
        server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
    });
}

// ===== Export for tests =====
module.exports = { app, server, connectDB };
