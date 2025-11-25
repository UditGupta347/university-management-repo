/**
 * Department Routes
 */
const express = require('express');
const router = express.Router();
const departmentController = require('../controllers/departmentController');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const { validateDepartment } = require('../middleware/validator');

// GET /api/departments - Get all departments
router.get('/', requireAuth, departmentController.getAll);

// GET /api/departments/stats - Get department statistics
router.get('/stats', requireAuth, departmentController.getStats);

// GET /api/departments/:id - Get department by ID
router.get('/:id', requireAuth, departmentController.getById);

// POST /api/departments - Create a new department
router.post('/', requireAdmin, validateDepartment, departmentController.create);

// PUT /api/departments/:id - Update a department
router.put('/:id', requireAdmin, validateDepartment, departmentController.update);

// DELETE /api/departments/:id - Delete a department
router.delete('/:id', requireAdmin, departmentController.delete);

module.exports = router;