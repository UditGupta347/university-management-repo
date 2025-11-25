/**
 * User Routes
 */
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const { validateUserCreation } = require('../middleware/validator');

// GET /api/users - Get all users
router.get('/', requireAuth, userController.getAll);

// POST /api/users - Create a new user
router.post('/', (req, res, next)=>{
    console.log("here")
    next()
},requireAdmin, validateUserCreation, userController.create);

// GET /api/users/stats - Get user statistics
router.get('/stats', requireAuth, userController.getStats);

// DELETE /api/users/:id - Delete a user
router.delete('/:id', requireAdmin, userController.delete);

module.exports = router;