/**
 * Application Configuration
 */

require('dotenv').config();

module.exports = {
  // Server Configuration
  port: process.env.PORT || 8000,
  nodeEnv: process.env.NODE_ENV || 'Development',

  // Session Configuration
  session: {
    secret: process.env.SESSION_SECRET || 'university_assignment_secret_key_2024',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    },
  },

  // Admin Configuration
  admin: {
    email: process.env.ADMIN_EMAIL || 'admin@university.edu',
    password: process.env.ADMIN_PASSWORD || 'Admin123'
  },

  // Email Configuration
  email: {
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER || 'your-email@gmail.com',
      pass: process.env.EMAIL_PASSWORD || 'your-password'
    },
    from: process.env.EMAIL_FROM || 'University System <noreply@university.edu>'
  },

  // CORS Configuration
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true
  },
  
logging: {
  file: process.env.LOG_FILE || 'app.log' // Defines a default log file
}
};


