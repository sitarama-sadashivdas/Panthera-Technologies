const User = require('../models/User');

exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password').populate('department', 'name');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) { next(err); }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const { name, department, joiningDate } = req.body;
    user.name = name || user.name;
    user.department = department || user.department;
    user.joiningDate = joiningDate || user.joiningDate;
    await user.save();
    res.json({ message: 'Profile updated', user });
  } catch (err) { next(err); }
};
