const router = require('express').Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// List all users
router.get('/', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin only' });
  try {
    const users = await User.find().select('-password');
    res.json({ success: true, data: users });
  } catch (err) { next(err); }
});

// Get single user
router.get('/:id', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin only' });
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: user });
  } catch (err) { next(err); }
});

// Delete user
router.delete('/:id', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin only' });
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, data: {} });
  } catch (err) { next(err); }
});

module.exports = router;