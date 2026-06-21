const router = require('express').Router();
const Board = require('../models/Board');
const Task = require('../models/Task');
const auth = require('../middleware/auth');

// Create board (admin only)
router.post('/', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin only' });
  try {
    const { title, description, members } = req.body;
    const board = new Board({ title, description, owner: req.user._id, members: members || [] });
    await board.save();
    res.status(201).json({ success: true, data: board });
  } catch (err) { next(err); }
});

// List boards (admin sees all, user sees own)
router.get('/', auth, async (req, res, next) => {
  try {
    let query = {};
    if (req.user.role !== 'admin') {
      query.members = req.user._id;
    }
    const boards = await Board.find(query).populate('owner', 'name email');
    // Add task count
    const withCount = await Promise.all(boards.map(async (b) => {
      const count = await Task.countDocuments({ board: b._id });
      return { ...b.toObject(), taskCount: count };
    }));
    res.json({ success: true, data: withCount });
  } catch (err) { next(err); }
});

// Get single board (must be member or admin)
router.get('/:id', auth, async (req, res, next) => {
  try {
    const board = await Board.findById(req.params.id).populate('owner members', 'name email');
    if (!board) return res.status(404).json({ success: false, message: 'Board not found' });
    if (req.user.role !== 'admin' && !board.members.some(m => m._id.equals(req.user._id))) {
      return res.status(403).json({ success: false, message: 'Not a member' });
    }
    res.json({ success: true, data: board });
  } catch (err) { next(err); }
});

// Update board (admin only)
router.put('/:id', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin only' });
  try {
    const { title, description, members } = req.body;
    const board = await Board.findByIdAndUpdate(req.params.id, { title, description, members }, { new: true });
    if (!board) return res.status(404).json({ success: false, message: 'Board not found' });
    res.json({ success: true, data: board });
  } catch (err) { next(err); }
});

// Delete board (admin only)
router.delete('/:id', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin only' });
  try {
    await Board.findByIdAndDelete(req.params.id);
    await Task.deleteMany({ board: req.params.id });
    res.json({ success: true, data: {} });
  } catch (err) { next(err); }
});

// Add member (admin)
router.post('/:id/members', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin only' });
  try {
    const board = await Board.findById(req.params.id);
    if (!board) return res.status(404).json({ success: false, message: 'Board not found' });
    const { userId } = req.body;
    if (!board.members.includes(userId)) board.members.push(userId);
    await board.save();
    res.json({ success: true, data: board });
  } catch (err) { next(err); }
});

// Remove member (admin)
router.delete('/:id/members/:userId', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin only' });
  try {
    const board = await Board.findById(req.params.id);
    if (!board) return res.status(404).json({ success: false, message: 'Board not found' });
    board.members = board.members.filter(m => m.toString() !== req.params.userId);
    await board.save();
    res.json({ success: true, data: board });
  } catch (err) { next(err); }
});

module.exports = router;