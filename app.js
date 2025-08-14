const path = require('path');
const fs = require('fs').promises; // Promises API
const express = require('express');
const OS = require('os');
const bodyParser = require('body-parser');
const mongoose = require("mongoose");
const cors = require('cors');
const serverless = require('serverless-http');

const app = express();

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '/')));
app.use(cors());

// MongoDB URI for local VM
const mongoUri = process.env.MONGO_URI || "mongodb://superuser:superpassword@localhost:27017/superData";

// Connect to MongoDB (Async)
(async () => {
    try {
        await mongoose.connect(mongoUri);
        console.log("✅ MongoDB Connection Successful");
    } catch (err) {
        console.error("❌ MongoDB Connection Error:", err);
        process.exit(1);
    }
})();

// Define Schema & Model
const Schema = mongoose.Schema;
const dataSchema = new Schema({
    name: String,
    id: Number,
    description: String,
    image: String,
    velocity: String,
    distance: String
});
const planetModel = mongoose.model('planets', dataSchema);

// Routes

// Get planet by ID
app.post('/planet', async (req, res) => {
    try {
        const planetData = await planetModel.findOne({ id: req.body.id });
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
app.get('/', async (req, res) => {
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

// OS info
app.get('/os', (req, res) => {
    res.json({
        os: OS.hostname(),
        env: process.env.NODE_ENV
    });
});

// Health checks
app.get('/live', (req, res) => {
    res.json({ status: "live" });
});

app.get('/ready', (req, res) => {
    res.json({ status: "ready" });
});

// Start server
app.listen(3000, () => {
    console.log("🚀 Server running on port 3000");
});
