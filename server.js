/**
 * University Assignment Approval System
 * Main Server Entry Point
 */
const app = new require('./src/app');
const config = require('./src/config/config');
const logger = require('./src/utils/logger');

// Start server
const server = app.listen(config.port, () => {
  logger.info(`Server running on port ${config.port}`);
  logger.info(`Environment: ${config.nodeEnv}`);
  logger.info(`Access the application at: http://localhost:${config.port}`);
  logger.info(`Admin credentials: ${config.admin.email} / ${config.admin.password}`);
  console.log(`Server running on port ${config.port}`);
  console.log(`Access the application at: http://localhost:${config.port}`);
  console.log(`Admin credentials: ${config.admin.email} / ${config.admin.password}\n`);
  
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
    process.exit(0);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', { error: error.message, stack: error.stack });
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection:', { reason, promise });
  process.exit(1);
});

module.exports = server;