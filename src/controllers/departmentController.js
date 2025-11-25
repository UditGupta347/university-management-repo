/**
 * Department Controller
 * Handles department-related operations
 */

const Department = require('../models/Department');
const logger = require('../utils/logger');

class DepartmentController {
  /**
   * Get all departments
   */
  static async getAll(req, res) {
    try {
      const { search, type } = req.query;
      const departments = Department.getAll({ search, type });

      return res.json({
        success: true,
        departments
      });
    } catch (error) {
      logger.error('Get departments error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error fetching departments'
      });
    }
  }

  /**
   * Get department by ID
   */
  static async getById(req, res) {
    try {
      const { id } = req.params;
      const department = Department.findById(id);

      if (!department) {
        return res.status(404).json({
          success: false,
          message: 'Department not found'
        });
      }

      return res.json({
        success: true,
        department
      });
    } catch (error) {
      logger.error('Get department error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error fetching department'
      });
    }
  }

  /**
   * Create a new department
   */
  static async create(req, res) {
    try {
      const { name, abbreviation, type, address } = req.body;

      // Validate required fields
      if (!name || !abbreviation || !type) {
        return res.status(400).json({
          success: false,
          message: 'Name, abbreviation, and type are required'
        });
      }

      // Validate department data
      const validation = Department.validate({ name, abbreviation, type, address });
      if (!validation.isValid) {
        return res.status(400).json({
          success: false,
          message: validation.errors.join(', ')
        });
      }

      // Create department
      const newDepartment = Department.create({ name, abbreviation, type, address });

      logger.info(`Department created: ${name} (${abbreviation})`);

      return res.status(201).json({
        success: true,
        message: 'Department created successfully',
        department: newDepartment
      });
    } catch (error) {
      logger.error('Create department error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error creating department'
      });
    }
  }

  /**
   * Update a department
   */
  static async update(req, res) {
    try {
      const { id } = req.params;
      const { name, abbreviation, type, address } = req.body;

      // Validate required fields
      if (!name || !abbreviation || !type) {
        return res.status(400).json({
          success: false,
          message: 'Name, abbreviation, and type are required'
        });
      }

      // Check if department exists
      const existingDept = Department.findById(id);
      if (!existingDept) {
        return res.status(404).json({
          success: false,
          message: 'Department not found'
        });
      }

      // Validate department data
      const validation = Department.validate({ name, abbreviation, type, address }, id);
      if (!validation.isValid) {
        return res.status(400).json({
          success: false,
          message: validation.errors.join(', ')
        });
      }

      // Update department
      const updatedDepartment = Department.update(id, { name, abbreviation, type, address });

      logger.info(`Department updated: ${name} (${abbreviation})`);

      return res.json({
        success: true,
        message: 'Department updated successfully',
        department: updatedDepartment
      });
    } catch (error) {
      logger.error('Update department error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error updating department'
      });
    }
  }

  /**
   * Delete a department
   */
  static async delete(req, res) {
    try {
      const { id } = req.params;

      const department = Department.findById(id);
      if (!department) {
        return res.status(404).json({
          success: false,
          message: 'Department not found'
        });
      }

      // Check if department has users
      if (Department.hasUsers(department.abbreviation)) {
        return res.status(400).json({
          success: false,
          message: 'Cannot delete department with existing users'
        });
      }

      Department.delete(id);

      logger.info(`Department deleted: ${department.name}`);

      return res.json({
        success: true,
        message: 'Department deleted successfully'
      });
    } catch (error) {
      logger.error('Delete department error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error deleting department'
      });
    }
  }

  /**
   * Get department statistics
   */
  static async getStats(req, res) {
    try {
      const stats = Department.getStats();
      return res.json({
        success: true,
        stats
      });
    } catch (error) {
      logger.error('Get department stats error:', error);
      return res.status(500).json({
        success: false,
        message: 'Error fetching statistics'
      });
    }
  }
}

module.exports = DepartmentController;