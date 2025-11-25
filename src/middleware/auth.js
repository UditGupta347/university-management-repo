/**
 * Authentication Middleware
 * Protects routes that require authentication
 */
const logger = require('../utils/logger');

/**
 * Require authentication
 */
const requireAuth = (req, res, next) => {
  if (!req.session.user) {
    logger.warn(`Unauthorized access attempt to ${req.path}`);
    return res.status(401).json({
      success: false,
      message: 'Authentication required'
    });
  }
  next();
};

/**
 * Require admin role
 */
const requireAdmin = (req, res, next) => {
  if (!req.session.user || req.session.user.role !== 'Admin') {
    logger.warn(`Unauthorized admin access attempt by ${req.session.user?.email || 'unknown'}`);
    return res.status(403).json({
      success: false,
      message: 'Admin access required'
    });
  }
  next();
};

module.exports = {
  requireAuth,
  requireAdmin
};