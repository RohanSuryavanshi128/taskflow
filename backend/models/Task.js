const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 150 },
  description: { type: String, trim: true, maxlength: 1000 },
  status: { type: String, enum: ['Todo', 'InProgress', 'Done'], default: 'Todo' },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  comment: { type: String, trim: true, maxlength: 1000 },
  dueDate: { type: Date },
  board: { type: mongoose.Schema.Types.ObjectId, ref: 'Board', required: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

TaskSchema.index({ board: 1, status: 1 });
TaskSchema.index({ board: 1, assignedTo: 1 });

module.exports = mongoose.model('Task', TaskSchema);
