import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';
import connectDB from './db.js';
import Dish from './models/Dish.js';

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

await connectDB();

// Real-time: Emit updates to all clients
const broadcastDishUpdate = async (dishId) => {
  const updatedDish = await Dish.findOne({ dishId });
  io.emit('dishUpdated', updatedDish);
};

// GET /api/dishes
app.get('/api/dishes', async (req, res) => {
  const dishes = await Dish.find({});
  res.json(dishes);
});

// PATCH /api/dishes/:dishId/publish
app.patch('/api/dishes/:dishId/publish', async (req, res) => {
  const dish = await Dish.findOne({ dishId: req.params.dishId });
  if (!dish) return res.status(404).json({ error: 'Dish not found' });
  dish.isPublished = !dish.isPublished;
  await dish.save();
  broadcastDishUpdate(dish.dishId); // Real-time notification
  res.json(dish);
});

// Socket.IO connection (just logs for now)
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log('Server running on port', PORT));
