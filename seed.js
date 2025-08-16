const mongoose = require('mongoose');
const Planet = require('./models/Planet');

// Hardcoded MongoDB connection string
const MONGO_URI = "mongodb://127.0.0.1:27017/solarsystem";

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(async () => {
  console.log('Connected to MongoDB, seeding data...');

  await Planet.deleteMany({});
  await Planet.insertMany([
    { id: 0, name: 'Mercury', description: 'Smallest planet in the Solar System', distanceFromSun: '57.9 million km', radius: '2,439.7 km', numberOfMoons: 0 },
    { id: 1, name: 'Venus', description: 'Hottest planet in the Solar System', distanceFromSun: '108.2 million km', radius: '6,051.8 km', numberOfMoons: 0 },
    { id: 2, name: 'Earth', description: 'Our home planet', distanceFromSun: '149.6 million km', radius: '6,371 km', numberOfMoons: 1 },
    { id: 3, name: 'Mars', description: 'The Red Planet', distanceFromSun: '227.9 million km', radius: '3,389.5 km', numberOfMoons: 2 },
    { id: 4, name: 'Jupiter', description: 'Largest planet in the Solar System', distanceFromSun: '778.5 million km', radius: '69,911 km', numberOfMoons: 79 },
    { id: 5, name: 'Saturn', description: 'Known for its prominent ring system', distanceFromSun: '1.43 billion km', radius: '58,232 km', numberOfMoons: 82 },
    { id: 6, name: 'Uranus', description: 'Ice giant with a unique tilt', distanceFromSun: '2.87 billion km', radius: '25,362 km', numberOfMoons: 27 },
    { id: 7, name: 'Neptune', description: 'Furthest planet from the Sun', distanceFromSun: '4.50 billion km', radius: '24,622 km', numberOfMoons: 14 },
    { id: 8, name: 'Pluto', description: 'Dwarf planet in the Kuiper Belt', distanceFromSun: '5.9 billion km', radius: '1,188.3 km', numberOfMoons: 5 },
    { id: 9, name: 'Ceres', description: 'Dwarf planet in the asteroid belt', distanceFromSun: '413.7 million km', radius: '473 km', numberOfMoons: 0 }
  ]);

  console.log('Seed complete ✅');
  mongoose.connection.close();
})
.catch(err => console.error(err));

