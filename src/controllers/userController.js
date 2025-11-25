/**
 * User Controller
 * Handles user-related operations
 */
const User = require('../models/User');
const emailService = require('../utils/emailService');
const logger = require('../utils/logger');


  /**
   * Get all users
   */
  const getAll = async (req, res)=> {
    try {
      const users = User.getAll();
      return res.json({
        success: true,
        users
      });
    } catch (error) {
      logger.error('Get users error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error fetching users'
      });
    }
  }

  /**
   * Create a new user
   */
  const create = async(req, res) => {
    try {
      const { name, email, password, role, department, phone } = req.body;
      console.log(req.body);
      
      // Validate required fields
      if (!name || !email || !password || !role) {
        return res.status(400).json({
          success: false,
          message: 'Name, email, password, and role are required'
        });
      }

      // Validate user data
      const validation = User.validate({ name, email, role, department });
      if (!validation.isValid) {
        return res.status(400).json({
          success: false,
          message: validation.errors.join(', ')
        });
      }

      // Check if user already exists
      const existingUser = User.findByEmail(email);
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'User with this email already exists'
        });
      }

      // Create user (including password so student can log in later)
      const newUser = User.create({ name, email, role, department, phone, password });

      // Send email with credentials
      await emailService.sendCredentials(email, password);

      logger.info(`User created: ${email} (${role})`);

      return res.status(201).json({
        success: true,
        message: 'User created successfully and credentials sent via email',
        user: newUser
      });
    } catch (error) {
      logger.error('Create user error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error creating user'
      });
    }
  }

  /**
   * Get user statistics
   */
  const getStats = async(req, res) => {
    try {
      const stats = User.getStats();
      return res.json({
        success: true,
        stats
      });
    } catch (error) {
      logger.error('Get user stats error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error fetching statistics'
      });
    }
  }

  /**
   * Delete a user
   */
  const deleteUser = async (req, res) => {
    try {
      const { id } = req.params;

      const user = User.findById(id);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      User.delete(id);

      logger.info(`User deleted: ${user.email}`);

      return res.json({
        success: true,
        message: 'User deleted successfully'
      });
    } catch (error) {
      logger.error('Delete user error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error deleting user'
      });
    }
  };


module.exports = {
  getAll,
  create,
  getStats,
  delete: deleteUser
};