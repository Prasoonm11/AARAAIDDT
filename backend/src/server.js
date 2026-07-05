import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './db.js';
import authRoutes from './routes/auth.js';
import driverRoutes from './routes/drivers.js';
import tripRoutes from './routes/trips.js';
import maintenanceRoutes from './routes/maintenance.js';
import analyticsRoutes from './routes/analytics.js';
import aiRoutes from './routes/ai.js';
import './models/Schemas.js'; // Ensure models register if MongoDB is connected

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for all requests to support frontend development
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/drivers', driverRoutes);
app.use('/api/trips', tripRoutes);
app.use('/api/maintenance', maintenanceRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/ai', aiRoutes);

// Server Status Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    serverTime: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

// Connect to Database and start listening
async function bootstrap() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Edge AI Twin Backend server running on http://localhost:${PORT}`);
  });
}

bootstrap();
