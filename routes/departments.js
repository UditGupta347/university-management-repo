const express = require('express');
const Department = require('../models/Department');
const User = require('../models/User');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const router = express.Router();

// Get all departments
router.get('/', requireAuth, async (req, res) => {
  try {
    const { search, type } = req.query;
    let query = { isActive: true };

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    if (type && type !== 'ALL') {
      query.type = type;
    }

    const departments = await Department.find(query).sort({ name: 1 });

    // Get user count for each department
    const departmentsWithUserCount = await Promise.all(
      departments.map(async (dept) => {
        const userCount = await User.countDocuments({
          department: dept.abbreviation,
          role: { $ne: 'Admin' },
        });
        return {
          ...dept.toObject(),
          userCount,
        };
      })
    );

    res.json({ success: true, departments: departmentsWithUserCount });
  } catch (error) {
    console.error('Get departments error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Create new department
router.post('/', requireAdmin, async (req, res) => {
  try {
    const { name, abbreviation, type, address } = req.body;

    if (!name || !abbreviation || !type) {
      return res.status(400).json({
        success: false,
        message: 'Name, abbreviation, and type are required',
      });
    }

    // Check if department already exists
    const existingDept = await Department.findOne({
      $or: [
        { abbreviation: abbreviation.toUpperCase() },
        { name: { $regex: `^${name}$`, $options: 'i' } },
      ],
    });

    if (existingDept) {
      return res.status(400).json({
        success: false,
        message: 'Department with this name or abbreviation already exists',
      });
    }

    const newDepartment = new Department({
      name,
      abbreviation: abbreviation.toUpperCase(),
      type,
      address,
    });

    await newDepartment.save();
    res.status(201).json({
      success: true,
      message: 'Department created successfully',
      department: newDepartment,
    });
  } catch (error) {
    console.error('Create department error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get department statistics
router.get('/stats', requireAuth, async (req, res) => {
  try {
    const totalDepartments = await Department.countDocuments({ isActive: true });
    res.json({ success: true, stats: { totalDepartments } });
  } catch (error) {
    console.error('Get department stats error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Update department
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const { name, abbreviation, type, address } = req.body;

    const department = await Department.findByIdAndUpdate(
      req.params.id,
      { name, abbreviation: abbreviation.toUpperCase(), type, address },
      { new: true }
    );

    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }

    res.json({ success: true, message: 'Department updated successfully', department });
  } catch (error) {
    console.error('Update department error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Delete department
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);
    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }

    // Check if department has users
    const userCount = await User.countDocuments({ department: department.abbreviation });
    if (userCount > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete department with existing users',
      });
    }

    await Department.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Department deleted successfully' });
  } catch (error) {
    console.error('Delete department error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;