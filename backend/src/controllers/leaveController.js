const Leave = require('../models/Leave');
const User = require('../models/User');
const { validationResult } = require('express-validator');

exports.applyLeave = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { type, startDate, endDate, reason } = req.body;
    const s = new Date(startDate);
    const e = new Date(endDate);
    const diff = Math.ceil((e - s) / (1000 * 60 * 60 * 24)) + 1;
    if (diff <= 0) return res.status(400).json({ message: 'End date must be after start date' });
    const leaveData = {
      user: req.user.id,
      type,
      startDate: s,
      endDate: e,
      days: diff,
      reason
    };
    if (req.file) leaveData.attachment = req.file.path;
    const leave = await Leave.create(leaveData);
    res.status(201).json(leave);
  } catch (err) { next(err); }
};

exports.getMyLeaves = async (req, res, next) => {
  try {
    const leaves = await Leave.find({ user: req.user.id }).sort({ createdAt: -1 }).populate('comments.user', 'name email');
    res.json(leaves);
  } catch (err) { next(err); }
};

exports.getLeaveById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const leave = await Leave.findById(id).populate('comments.user', 'name email').populate('user', 'name email leaveBalance');
    if (!leave) return res.status(404).json({ message: 'Leave not found' });
    res.json(leave);
  } catch (err) { next(err); }
};

exports.addComment = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { id } = req.params;
    const { text } = req.body;
    const leave = await Leave.findById(id);
    if (!leave) return res.status(404).json({ message: 'Leave not found' });

    // Only owner or admin can add comments
    if (leave.user.toString() !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });

    leave.comments = leave.comments || [];
    leave.comments.push({ user: req.user.id, text, role: req.user.role });
    await leave.save();
    const populated = await Leave.findById(leave._id).populate('comments.user', 'name email');
    res.json({ message: 'Comment added', leave: populated });
  } catch (err) { next(err); }
};

exports.getDashboard = async (req, res, next) => {
  try {
    const leaveBalance = req.user.leaveBalance || 0;
    const approvedLeaves = await Leave.find({ user: req.user.id, status: 'Approved' });
    const used = approvedLeaves.reduce((acc, l) => acc + (l.days || 0), 0);
    const pending = await Leave.countDocuments({ user: req.user.id, status: 'Pending' });
    const approvedCount = await Leave.countDocuments({ user: req.user.id, status: 'Approved' });
    // Provide explicit fields: usedDays (sum of days) and approvedCount (number of approved requests)
    res.json({ leaveBalance, usedDays: used, usedLeaves: used, pendingRequests: pending, approvedCount, approvedLeaves: approvedCount });
  } catch (err) { next(err); }
};
