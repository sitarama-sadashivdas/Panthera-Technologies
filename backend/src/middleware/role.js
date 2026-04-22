module.exports = (roles = []) => (req, res, next) => {
  if (typeof roles === 'string') roles = [roles];
  if (!req.user) return res.status(401).json({ message: 'Not authorized' });
  if (roles.length && !roles.includes(req.user.role)) return res.status(403).json({ message: 'Forbidden' });
  next();
};
