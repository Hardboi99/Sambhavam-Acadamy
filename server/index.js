const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Serve the static SAMBHAVAM frontend.
app.use(express.static(path.join(__dirname, '../client')));

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        app: 'SAMBHAVAM Express Backend',
        timestamp: new Date()
    });
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`====================================================`);
    console.log(`[SAMBHAVAM] Server running on http://localhost:${PORT}`);
    console.log(`[SAMBHAVAM] API Health Check: http://localhost:${PORT}/api/health`);
    console.log(`====================================================`);
});
