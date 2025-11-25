/**
 * Input Validation Middleware
 * Validates and sanitizes user input
 */

/**
 * Validate login input
 */
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required'
    });
  }

  // Sanitize email
  req.body.email = email.trim().toLowerCase();

  next();
};

/**
 * Validate user creation input
 */
const validateUserCreation = (req, res, next) => {
  const { name, email, password, role } = req.body;
  
  const errors = [];

  if (!name || name.trim().length === 0) {
    errors.push('Name is required');
  }

  if (!email || !isValidEmail(email)) {
    errors.push('Valid email is required');
  }

  if (!password || password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  // Role must be one of the allowed values (Student, Professor, HOD)
  const roleMap = {
    student: 'Student',
    professor: 'Professor',
    hod: 'HOD'
  };

  const normalizedRole = typeof role === 'string' ? role.trim() : '';
  const lowerRole = normalizedRole.toLowerCase();
  const canonicalRole = roleMap[lowerRole];

  if (!canonicalRole) {
    errors.push('Valid role is required');
  } else {
    // store canonical role so downstream validation & storage are consistent
    req.body.role = canonicalRole;
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors.join(', ')
    });
  }

  // Sanitize inputs
  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();

  next();
};

/**
 * Validate department input
 */
const validateDepartment = (req, res, next) => {
  const { name, abbreviation, type } = req.body;

  const errors = [];

  if (!name || name.trim().length === 0) {
    errors.push('Department name is required');
  }

  if (!abbreviation || abbreviation.trim().length === 0) {
    errors.push('Abbreviation is required');
  }

  if (!type || type.trim().length === 0) {
    errors.push('Department type is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors.join(', ')
    });
  }

  // Sanitize inputs
  req.body.name = name.trim();
  req.body.abbreviation = abbreviation.trim().toUpperCase();
  req.body.type = type.trim();

  next();
};

/**
 * Helper function to validate email format
 */
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

module.exports = {
  validateLogin,
  validateUserCreation,
  validateDepartment
};