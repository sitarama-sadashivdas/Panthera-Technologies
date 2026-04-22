const Leave = require('../models/Leave');
const User = require('../models/User');
const { validationResult } = require('express-validator');

exports.getDashboard = async (req, res, next) => {
  try {
    const totalEmployees = await User.countDocuments({});
    const pending = await Leave.countDocuments({ status: 'Pending' });
    const approved = await Leave.countDocuments({ status: 'Approved' });
    const rejected = await Leave.countDocuments({ status: 'Rejected' });
    res.json({ totalEmployees, pending, approved, rejected });
  } catch (err) { next(err); }
};

exports.getAllLeaves = async (req, res, next) => {
  try {
    const { status, type, startDate, endDate } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (type) filter.type = type;
    if (startDate || endDate) filter.startDate = {};
    if (startDate) filter.startDate.$gte = new Date(startDate);
    if (endDate) filter.startDate.$lte = new Date(endDate);
    // populate leave's user including leaveBalance so admin can see remaining days
    const leaves = await Leave.find(filter).populate('user', 'name email department leaveBalance').populate('comments.user', 'name email').sort({ createdAt: -1 });
    res.json(leaves);
  } catch (err) { next(err); }
};

exports.updateLeaveStatus = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { id } = req.params;
    const { status, adminRemarks } = req.body;
    const leave = await Leave.findById(id);
    if (!leave) return res.status(404).json({ message: 'Leave not found' });
    const prevStatus = leave.status;

    // Only allow a single decision: if already decided (not Pending), forbid changes
    if (prevStatus !== 'Pending') return res.status(400).json({ message: 'Decision already made; cannot change status' });

    // Only allow approving or rejecting
    const allowed = ['Approved', 'Rejected'];
    if (!allowed.includes(status)) return res.status(400).json({ message: 'Invalid status' });

    // Apply decision: deduct balance when approving
    if (status === 'Approved') {
      const user = await User.findById(leave.user);
      if (user) {
        user.leaveBalance = Math.max(0, (user.leaveBalance || 0) - (leave.days || 0));
        await user.save();
      }
    }

    leave.status = status;
    leave.adminRemarks = adminRemarks;
    // record admin remark as a comment for history tracking
    if (adminRemarks) {
      leave.comments = leave.comments || [];
      leave.comments.push({ user: req.user.id, text: adminRemarks, role: 'admin' });
    }
    await leave.save();
    const populatedLeave = await Leave.findById(leave._id).populate('user', 'name email department');
    res.json({ message: 'Updated', leave: populatedLeave });
  } catch (err) { next(err); }
};

exports.getEmployees = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    // Attach last leave comment (reason) and explicit leaveBalance for each user
    const enriched = await Promise.all(users.map(async (u) => {
      const last = await Leave.findOne({ user: u._id }).sort({ createdAt: -1 }).select('reason status days startDate endDate');
      return {
        _id: u._id,
        name: u.name,
        email: u.email,
        role: u.role,
        department: u.department,
        joiningDate: u.joiningDate,
        leaveBalance: u.leaveBalance || 0,
        lastLeaveComment: last ? last.reason : null,
        lastLeaveStatus: last ? last.status : null,
        lastLeaveDays: last ? last.days : null,
        createdAt: u.createdAt,
        updatedAt: u.updatedAt
      };
    }));
    res.json(enriched);
  } catch (err) { next(err); }
};

exports.createEmployee = async (req, res, next) => {
  try {
    const { name, email, password, role, department, joiningDate } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already exists' });
    const user = await User.create({ name, email, password, role: role || 'employee', department, joiningDate });
    res.status(201).json(user);
  } catch (err) { next(err); }
};

exports.updateEmployee = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const { name, email, role, department, joiningDate } = req.body;
    user.name = name || user.name;
    user.email = email || user.email;
    user.role = role || user.role;
    user.department = department || user.department;
    user.joiningDate = joiningDate || user.joiningDate;
    await user.save();
    res.json(user);
  } catch (err) { next(err); }
};

exports.deleteEmployee = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await user.remove();
    res.json({ message: 'User deleted' });
  } catch (err) { next(err); }
};
