import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import { seedDatabase } from './config/seeder.js';
import productRouter from './routes/productRoute.js';
import orderRouter from './routes/orderRoute.js';

// App Config
const app = express();
const port = process.env.PORT || 4000;

// Connect Database & Seed initial data
connectDB().then(() => {
  seedDatabase();
});

// Middlewares
app.use(express.json());
app.use(cors());

// API Endpoints
app.use('/api/product', productRouter);
app.use('/api/order', orderRouter);

app.get('/', (req, res) => {
  res.send('🚀 Forever E-Commerce Express REST API Server is running live!');
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime(), timestamp: new Date() });
});

// Start Server
app.listen(port, () => {
  console.log(`🌐 Backend Server Started on http://localhost:${port}`);
});
