/**
 * Express Application Setup
 * Configures middleware and routes
 */
const express = require('express');
const cors = require('cors');
const session = require('express-session');
const path = require('path');
const config = require('./config/config');
const logger = require('./utils/logger');

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const departmentRoutes = require('./routes/departments');

// Import middleware
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Create Express app
const app = express();

// Middleware
app.use(cors(config.cors));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// Session configuration
app.use(session(config.session));

// Request logging
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`, {
    ip: req.ip,
    userAgent: req.get('user-agent')
  });
  next();
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', (req, res, next)=>{
  console.log("req hit here --------------------------------")
  next()
} ,userRoutes);
app.use('/api/departments', departmentRoutes);

// Serve HTML pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public', 'login.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '../public', 'dashboard.html'));
});

// Student login page
app.get('/student-login', (req, res) => {
  res.sendFile(path.join(__dirname, '../public', 'student-login.html'));
});

// Simple student dashboard page
app.get('/student-dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '../public', 'student-dashboard.html'));
});

app.get('/users', (req, res) => {
  res.sendFile(path.join(__dirname, '../public', 'users.html'));
});

app.get('/departments', (req, res) => {
  res.sendFile(path.join(__dirname, '../public', 'departments.html'));
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;