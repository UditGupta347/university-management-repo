/**
 * Department Model
 * Handles department data operations
 */
const database = require('../config/database');
const User = require('./User');

class Department {
  /**
   * Get all active departments
   */
  static getAll(filters = {}) {
    let departments = database.getDepartments().filter(dept => dept.isActive);

    // Apply search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      departments = departments.filter(dept =>
        dept.name.toLowerCase().includes(searchLower)
      );
    }

    // Apply type filter
    if (filters.type && filters.type !== 'All') {
      departments = departments.filter(dept => dept.type === filters.type);
    }

    // Add user count to each department
    return departments.map(dept => ({
      ...dept,
      userCount: this.getUserCount(dept.abbreviation)
    }));
  }

  /**
   * Get department by ID
   */
  static findById(id) {
    return database.findDepartmentById(id);
  }

  /**
   * Get department by abbreviation
   */
  static findByAbbreviation(abbreviation) {
    return database.findDepartmentByAbbreviation(abbreviation);
  }

  /**
   * Create a new department
   */
  static create(deptData) {
    const newDepartment = {
      _id: Date.now().toString(),
      name: deptData.name,
      abbreviation: deptData.abbreviation.toUpperCase(),
      type: deptData.type,
      address: deptData.address,
      isActive: true,
      createdAt: new Date()
    };
    return database.addDepartment(newDepartment);
  }

  /**
   * Update department
   */
  static update(id, deptData) {
    const updateData = {
      name: deptData.name,
      abbreviation: deptData.abbreviation.toUpperCase(),
      type: deptData.type,
      address: deptData.address
    };
    return database.updateDepartment(id, updateData);
  }

  /**
   * Delete department
   */
  static delete(id) {
    return database.deleteDepartment(id);
  }

  /**
   * Get department statistics
   */
  static getStats() {
    const departments = database.getDepartments().filter(dept => dept.isActive);
    return {
      totalDepartments: departments.length
    };
  }

  /**
   * Get user count for a department
   */
  static getUserCount(abbreviation) {
    return User.getByDepartment(abbreviation).length;
  }

  /**
   * Check if department has users
   */
  static hasUsers(abbreviation) {
    return this.getUserCount(abbreviation) > 0;
  }

  /**
   * Validate department data
   */
  static validate(deptData, excludeId = null) {
    const errors = [];

    if (!deptData.name || deptData.name.trim().length === 0) {
      errors.push('Department name is required');
    }

    if (!deptData.abbreviation || deptData.abbreviation.trim().length === 0) {
      errors.push('Abbreviation is required');
    }

    if (!deptData.type || deptData.type.trim().length === 0) {
      errors.push('Department type is required');
    }

    // Check for duplicate name or abbreviation
    const departments = database.getDepartments();
    const duplicate = departments.find(dept =>
      dept._id !== excludeId && (
        dept.abbreviation.toUpperCase() === deptData.abbreviation.toUpperCase() ||
        dept.name.toLowerCase() === deptData.name.toLowerCase()
      )
    );

    if (duplicate) {
      errors.push('Department with this name or abbreviation already exists');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

module.exports = Department;