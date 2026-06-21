const router = require('express').Router();
const mongoose = require('mongoose'); // <-- add this for ObjectId validation
const Task = require('../models/Task');
const Board = require('../models/Board');
const User = require('../models/User'); // <-- only once
const auth = require('../middleware/auth');

// Create task (board member or admin)
router.post('/boards/:boardId/tasks', auth, async (req, res, next) => {
  try {
    const board = await Board.findById(req.params.boardId);
    if (!board) {
      return res.status(404).json({ success: false, message: 'Board not found' });
    }

    const isMember = board.members.some(m => m.equals(req.user._id));
    if (req.user.role !== 'admin' && !isMember) {
      return res.status(403).json({ success: false, message: 'You are not a member of this board' });
    }

    const { title, description, priority, dueDate, assignedTo } = req.body;

    // Validate assignedTo is a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
      return res.status(400).json({ success: false, message: 'Invalid user ID format' });
    }

    // Check that assigned user exists
    const assignedUser = await User.findById(assignedTo);
    if (!assignedUser) {
      return res.status(400).json({ success: false, message: 'Assigned user does not exist' });
    }

    // For non‑admin, ensure the assigned user is a board member
    if (req.user.role !== 'admin') {
      const isAssignedMember = board.members.some(m => m.equals(assignedTo));
      if (!isAssignedMember) {
        return res.status(400).json({
          success: false,
          message: 'Assigned user must be a member of this board'
        });
      }
    }

    const task = new Task({
      title,
      description,
      priority,
      dueDate,
      board: board._id,
      assignedTo,
      createdBy: req.user._id,
    });

    await task.save();
    const populated = await Task.findById(task._id)
      .populate('assignedTo createdBy', 'name email');

    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    next(err);
  }
});

// List tasks for a board (with filters)
router.get('/boards/:boardId/tasks', auth, async (req, res, next) => {
  try {
    const board = await Board.findById(req.params.boardId);
    if (!board) return res.status(404).json({ success: false, message: 'Board not found' });
    const isMember = board.members.some(m => m.equals(req.user._id));
    if (req.user.role !== 'admin' && !isMember) {
      return res.status(403).json({ success: false, message: 'Not a member' });
    }
    const filter = { board: board._id };
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.assignedTo) filter.assignedTo = req.query.assignedTo;
    const tasks = await Task.find(filter).populate('assignedTo createdBy', 'name email');
    res.json({ success: true, data: tasks });
  } catch (err) { next(err); }
});

// Get single task
router.get('/tasks/:id', auth, async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate('assignedTo createdBy', 'name email');
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    const board = await Board.findById(task.board);
    const isMember = board.members.some(m => m.equals(req.user._id));
    if (req.user.role !== 'admin' && !isMember) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    res.json({ success: true, data: task });
  } catch (err) { next(err); }
});

// Update task (admin: all fields, user: status only)
router.put('/tasks/:id', auth, async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    const board = await Board.findById(task.board);
    const isMember = board.members.some(m => m.equals(req.user._id));
    if (req.user.role !== 'admin' && !isMember) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    let updates = req.body;
    if (req.user.role !== 'admin') {
      if (!task.assignedTo.equals(req.user._id)) {
        return res.status(403).json({ success: false, message: 'Only the assignee can update this task' });
      }
      // Only allow status and comment update for regular users
      updates = { status: req.body.status, comment: req.body.comment };
    }
    const updated = await Task.findByIdAndUpdate(task._id, updates, { new: true })
      .populate('assignedTo createdBy', 'name email');
    res.json({ success: true, data: updated });
  } catch (err) { next(err); }
});

// Delete task (admin only)
router.delete('/tasks/:id', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Admin only' });
  }
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ success: true, data: {} });
  } catch (err) { next(err); }
});

// Admin: list all tasks with filters
router.get('/admin/tasks', auth, async (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Admin only' });
  }
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.assignedTo) filter.assignedTo = req.query.assignedTo;
    const tasks = await Task.find(filter)
      .populate('assignedTo createdBy board', 'name email title');
    res.json({ success: true, data: tasks });
  } catch (err) { next(err); }
});

module.exports = router;