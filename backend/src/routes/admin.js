const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const adminController = require('../controllers/adminController');

router.get('/dashboard', auth, role('admin'), adminController.getDashboard);
router.get('/leaves', auth, role('admin'), adminController.getAllLeaves);
router.put('/leaves/:id', auth, role('admin'), [ body('status').notEmpty() ], adminController.updateLeaveStatus);

router.get('/employees', auth, role('admin'), adminController.getEmployees);
router.post('/employees', auth, role('admin'), adminController.createEmployee);
router.put('/employees/:id', auth, role('admin'), adminController.updateEmployee);
router.delete('/employees/:id', auth, role('admin'), adminController.deleteEmployee);

module.exports = router;
