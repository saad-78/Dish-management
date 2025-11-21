import connectDB from '../db.js';
import Dish from '../models/Dish.js';
import fs from 'fs';

(async () => {
  await connectDB();
  const dishes = JSON.parse(fs.readFileSync('dishes.json', 'utf8'));
  await Dish.deleteMany({});
  await Dish.insertMany(dishes);
  console.log('Database seeded.');
  process.exit(0);
})();
