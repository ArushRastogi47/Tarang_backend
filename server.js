import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import { connectDB } from './config/database.js';

// Import routes
import reportRoutes from './routes/reportRoutes.js';
import disasterNewsRoutes from './routes/disasterNewsRoutes.js';
import statisticsRoutes from './routes/statisticsRoutes.js';
import { addReport } from './controllers/reportController.js';
import { authenticateUser } from './middleware/auth.js';
import { upload } from './middleware/upload.js';

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:5173',
    'http://localhost:8080',
    'http://localhost:5000'
  ],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Tarang Backend API is running!',
    timestamp: new Date().toISOString()
  });
});

// API Routes
// POST /api/report (singular) for creating reports
app.post('/api/report', authenticateUser, upload.single('image'), addReport);
// GET /api/reports (plural) for fetching reports
app.use('/api/reports', reportRoutes);
app.use('/api/disaster-news', disasterNewsRoutes);
app.use('/api/statistics', statisticsRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found.'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error.',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`📊 API base URL: http://localhost:${PORT}/api`);
});

