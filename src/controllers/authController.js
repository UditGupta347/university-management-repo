/**
 * Authentication Controller
 * Handles user authentication and session management
 */
const config = require('../config/config');
const logger = require('../utils/logger');
const User = require('../models/User');

class AuthController {
  /**
   * Login user
   */
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      // Validate input
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required'
        });
      }

      // Check if it's the admin
      if (email === config.admin.email && password === config.admin.password) {
        req.session.user = {
          email: email,
          role: 'Admin',
          name: 'Administrator'
        };
        
        logger.info(`Admin logged in: ${email}`);

        return res.json({
          success: true,
          message: 'Login successful',
          user: req.session.user
        });
      }

      // Invalid credentials (admin)
      logger.warn(`Failed admin login attempt: ${email}`);
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    } catch (error) {
      logger.error('Login error:', error);
      return res.status(500).json({
        success: false,
        message: 'Server error during login'
      });
    }
  }

  /**
   * Logout user
   */
  static async logout(req, res) {
    try {
      const userEmail = req.session.user?.email;

      req.session.destroy((err) => {
        if (err) {
          logger.error('Logout error:', err);
          return res.status(500).json({
            success: false,
            message: 'Could not log out'
          });
        }

        logger.info(`User logged out: ${userEmail}`);
        return res.json({
          success: true,
          message: 'Logged out successfully'
        });
      });
    } catch (error) {
      logger.error('Logout error:', error);
      res.status(500).json({
        success: false,
        message: 'Server error during logout'
      });
    }
  }

  /**
   * Check authentication status
   */
  static async checkStatus(req, res) {
    try {
      if (req.session.user) {
        return res.json({
          authenticated: true,
          user: req.session.user
        });
      }

      return res.json({
        authenticated: false
      });
    } catch (error) {
      logger.error('Check status error:', error);
      return res.status(500).json({
        success: false,
        message: 'Server error'
      });
    }
  }

  /**
   * Student login - authenticate student users by email & password
   */
  static async loginStudent(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required'
        });
      }

      const user = User.findByEmail(email);

      if (!user || user.role !== 'Student' || !user.password || user.password !== password) {
        logger.warn(`Failed student login attempt: ${email}`);
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }

      // Store minimal user info in session
      req.session.user = {
        id: user._id,
        email: user.email,
        role: user.role,
        name: user.name
      };

      logger.info(`Student logged in: ${email}`);

      return res.json({
        success: true,
        message: 'Login successful',
        user: req.session.user
      });
    } catch (error) {
      logger.error('Student login error:', error);
      return res.status(500).json({
        success: false,
        message: 'Server error during login'
      });
    }
  }
}

module.exports = AuthController;