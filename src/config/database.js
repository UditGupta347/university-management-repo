/**
 * Database Configuration
 * File-based JSON storage for users and departments
 */
const fs = require('fs');
const path = require('path');

class Database {
  constructor() {
    this.usersFile = path.join(__dirname, '../../data/users.json');
    this.departmentsFile = path.join(__dirname, '../../data/departments.json');
    this.users = [];
    this.departments = [];
    this.loadData();
  }

  /**
   * Load data from JSON files
   */
  loadData() {
    try {
      // Ensure data directory exists
      const dataDir = path.dirname(this.usersFile);
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }

      // Load users
      if (fs.existsSync(this.usersFile)) {
        const usersData = fs.readFileSync(this.usersFile, 'utf8');
        this.users = JSON.parse(usersData);
        console.log(`Loaded ${this.users.length} users from ${this.usersFile}`);
      } else {
        this.users = [];
        this.saveUsers();
        console.log(`Created new users.json file`);
      }

      // Load departments
      if (fs.existsSync(this.departmentsFile)) {
        const departmentsData = fs.readFileSync(this.departmentsFile, 'utf8');
        this.departments = JSON.parse(departmentsData);
        console.log(`Loaded ${this.departments.length} departments from ${this.departmentsFile}`);
      } else {
        this.departments = [];
        this.saveDepartments();
        console.log(`Created new departments.json file`);
      }
    } catch (error) {
      console.error('Error loading data:', error);
      this.users = [];
      this.departments = [];
    }
  }

  /**
   * Save users to JSON file
   */
  saveUsers() {
    try {
      fs.writeFileSync(this.usersFile, JSON.stringify(this.users, null, 2), 'utf8');
      console.log(`Saved ${this.users.length} users to ${this.usersFile}`);
    } catch (error) {
      console.error('Error saving users:', error);
      throw error;
    }
  }

  /**
   * Save departments to JSON file
   */
  saveDepartments() {
    try {
      fs.writeFileSync(this.departmentsFile, JSON.stringify(this.departments, null, 2), 'utf8');
      console.log(`Saved ${this.departments.length} departments to ${this.departmentsFile}`);
    } catch (error) {
      console.error('Error saving departments:', error);
      throw error;
    }
  }

  getUsers() {
    return this.users;
  }

  getDepartments() {
    return this.departments;
  }

  addUser(user) {
    this.users.push(user);
    this.saveUsers();
    return user;
  }

  addDepartment(department) {
    this.departments.push(department);
    this.saveDepartments();
    return department;
  }

  updateUser(id, userData) {
    const index = this.users.findIndex((u) => u._id === id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...userData, updatedAt: new Date() };
      this.saveUsers();
      return this.users[index];
    }
    return null;
  }

  updateDepartment(id, deptData) {
    const index = this.departments.findIndex((d) => d._id === id);
    if (index !== -1) {
      this.departments[index] = { ...this.departments[index], ...deptData, updatedAt: new Date() };
      this.saveDepartments();
      return this.departments[index];
    }
    return null;
  }

  deleteUser(id) {
    const index = this.users.findIndex((u) => u._id === id);
    if (index !== -1) {
      this.users.splice(index, 1);
      this.saveUsers();
      return true;
    }
    return false;
  }

  deleteDepartment(id) {
    const index = this.departments.findIndex((d) => d._id === id);
    if (index !== -1) {
      this.departments.splice(index, 1);
      this.saveDepartments();
      return true;
    }
    return false;
  }

  findUserById(id) {
    return this.users.find((u) => u._id === id);
  }

  findDepartmentById(id) {
    return this.departments.find((d) => d._id === id);
  }

  findUserByEmail(email) {
    return this.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  }

  findDepartmentByAbbreviation(abbreviation) {
    return this.departments.find((d) => d.abbreviation.toUpperCase() === abbreviation.toUpperCase());
  }
}

module.exports = new Database();