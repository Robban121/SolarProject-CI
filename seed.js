const mongoose = require('mongoose');

const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/superData";

const planetSchema = new mongoose.Schema({
  name: String,
  id: Number,
  description: String,
  image: String,
  velocity: String,
  distance: String
});

const Planet = mongoose.model('planets', planetSchema);

const planets = [
  { id: 0, name: 'Mercury', description: 'Smallest planet', image: '', velocity: '47.87 km/s', distance: '57.9 million km' },
  { id: 1, name: 'Venus', description: 'Hottest planet', image: '', velocity: '35.02 km/s', distance: '108.2 million km' },
  { id: 2, name: 'Earth', description: 'Our planet', image: '', velocity: '29.78 km/s', distance: '149.6 million km' },
  { id: 3, name: 'Mars', description: 'Red planet', image: '', velocity: '24.07 km/s', distance: '227.9 million km' },
  { id: 4, name: 'Jupiter', description: 'Largest planet', image: '', velocity: '13.07 km/s', distance: '778.3 million km' },
  { id: 5, name: 'Saturn', description: 'Ringed planet', image: '', velocity: '9.69 km/s', distance: '1.43 billion km' },
  { id: 6, name: 'Uranus', description: 'Ice giant', image: '', velocity: '6.81 km/s', distance: '2.87 billion km' },
  { id: 7, name: 'Neptune', description: 'Furthest planet', image: '', velocity: '5.43 km/s', distance: '4.5 billion km' }
];

(async () => {
  try {
    await mongoose.connect(mongoUri);
    await Planet.deleteMany({});
    await Planet.insertMany(planets);
    console.log("✅ Planet data seeded successfully");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding error:", err);
    process.exit(1);
  }
})();

