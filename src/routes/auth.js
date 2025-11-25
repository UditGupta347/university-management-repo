/**
 * Authentication Routes
 */
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateLogin } = require('../middleware/validator');

// POST /api/auth/login - Login admin user
router.post('/login', validateLogin, authController.login);

// POST /api/auth/student/login - Login student user
router.post('/student/login', validateLogin, authController.loginStudent);

// POST /api/auth/logout - Logout user
router.post('/logout', authController.logout);

// GET /api/auth/status - Check authentication status
router.get('/status', authController.checkStatus);

module.exports = router;