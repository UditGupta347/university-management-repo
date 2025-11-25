/**
 * User Model
 * Handles user data operations
 */
const database = require('../config/database');

class User {
  /**
   * Get all users (excluding admins)
   */
  static getAll() {
    return database.getUsers().filter(user => user.role !== 'Admin');
  }

  /**
   * Get user by ID
   */
  static findById(id) {
    return database.findUserById(id);
  }

  /**
   * Get user by email
   */
  static findByEmail(email) {
    return database.findUserByEmail(email);
  }

  /**
   * Create a new user
   * NOTE: For this assignment we store the password in plain text in the JSON file
   * so students can authenticate using the credentials emailed to them.
   */
  static create(userData) {
    const newUser = {
      _id: Date.now().toString(),
      name: userData.name,
      email: userData.email.toLowerCase(),
      role: userData.role,
      department: userData.role === 'Admin' ? undefined : userData.department,
      phone: userData.phone,
      password: userData.password,
      createdAt: new Date()
    };

    return database.addUser(newUser);
  }

  /**
   * Update user
   */
  static update(id, userData) {
    return database.updateUser(id, userData);
  }

  /**
   * Delete user
   */
  static delete(id) {
    return database.deleteUser(id);
  }

  /**
   * Get user statistics
   */
  static getStats() {
    const users = database.getUsers();
    return {
      students: users.filter(u => u.role === 'Student').length,
      professors: users.filter(u => u.role === 'Professor').length,
      hods: users.filter(u => u.role === 'HOD').length
    };
  }

  /**
   * Get users by department
   */
  static getByDepartment(departmentAbbr) {
    return database.getUsers().filter(u => u.department === departmentAbbr);
  }

  /**
   * Validate user data
   */
  static validate(userData) {
    const errors = [];

    if (!userData.name || userData.name.trim().length === 0) {
      errors.push('Name is required');
    }

    if (!userData.email || !this.isValidEmail(userData.email)) {
      errors.push('Valid email is required');
    }

    const roleMap = {
      student: 'Student',
      professor: 'Professor',
      hod: 'HOD',
      admin: 'Admin'
    };

    const normalizedRole = typeof userData.role === 'string' ? userData.role.trim() : '';
    const lowerRole = normalizedRole.toLowerCase();
    const canonicalRole = roleMap[lowerRole];

    if (!canonicalRole || canonicalRole === 'Admin') {
      errors.push('Valid role is required (Student, Professor, or HOD)');
    } else {
      // normalize role so rest of the system sees a consistent value
      userData.role = canonicalRole;
    }

    if (userData.role !== 'Admin' && !userData.department) {
      errors.push('Department is required for non-admin users');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Check if email is valid
   */
  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

module.exports = User;