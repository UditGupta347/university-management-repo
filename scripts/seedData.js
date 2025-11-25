const mongoose = require('mongoose');
const Department = require('../models/Department');
require('dotenv').config();

const sampleDepartments = [
    {
        name: 'Civil Engineering',
        abbreviation: 'CE',
        type: 'Engineering',
        address: 'Block A, Engineering Wing'
    },
    {
        name: 'Electrical Engineering',
        abbreviation: 'EE',
        type: 'Engineering',
        address: 'Block B, Engineering Wing'
    },
    {
        name: 'Mechanical Engineering',
        abbreviation: 'ME',
        type: 'Engineering',
        address: 'Block C, Engineering Wing'
    },
    {
        name: 'Computer Science',
        abbreviation: 'CSE',
        type: 'Engineering',
        address: 'Block D, Engineering Wing'
    },
    {
        name: 'Physics',
        abbreviation: 'PHY',
        type: 'Science',
        address: 'Block A, Science Wing'
    },
    {
        name: 'Chemistry',
        abbreviation: 'CHEM',
        type: 'Science',
        address: 'Block B, Science Wing'
    }
];

async function seedDepartments() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/university_assignment_system');
        
        // Clear existing departments
        await Department.deleteMany({});
        
        // Insert sample departments
        await Department.insertMany(sampleDepartments);
        
        console.log('Sample departments seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding departments:', error);
        process.exit(1);
    }
}

seedDepartments();