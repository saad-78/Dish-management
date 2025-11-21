import connectDB from '../db.js';
import Dish from '../models/Dish.js';
import { io } from 'socket.io-client';

(async () => {
  await connectDB();
  const dishId = '2';
  await Dish.updateOne({ dishId }, { isPublished: false });
  // Notify dashboard via socket
  io('http://localhost:5000').emit('dishUpdated', await Dish.findOne({ dishId }));
  process.exit(0);
})();
