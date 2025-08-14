// models/Planet.js
const mongoose = require('mongoose');

const planetSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  name: String,
  description: String,
  distanceFromSun: String,
  radius: String,
  numberOfMoons: Number
});

module.exports = mongoose.model('Planet', planetSchema);

