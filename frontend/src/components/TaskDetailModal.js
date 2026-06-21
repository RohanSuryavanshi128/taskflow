import React, { useState } from 'react';

const normalizeOptions = (items = []) => items.map(item => ({
  value: item.value || item._id,
  label: item.label || item.name || item.email,
})).filter(item => item.value);

const TaskDetailModal = ({ task, onClose, onUpdate, onDelete, isAdmin, members, users }) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [status, setStatus] = useState(task.status);
  const [priority, setPriority] = useState(task.priority);
  const [dueDate, setDueDate] = useState(task.dueDate ? task.dueDate.split('T')[0] : '');
  const [assignedTo, setAssignedTo] = useState(task.assignedTo?._id || '');
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const options = normalizeOptions(isAdmin ? users : members);

  const statusOptions = ['Todo', 'InProgress', 'Done'];
  const statusLabels = { Todo: 'To Do', InProgress: 'In Progress', Done: 'Done' };
  const priorityColors = { Low: 'bg-success', Medium: 'bg-warning', High: 'bg-danger' };

  const handleSave = async () => {
    setLoading(true);
    try {
      const updates = {
        title,
        description,
        status,
        priority,
        dueDate: dueDate || undefined,
        assignedTo,
        comment: comment || undefined,
      };
      await onUpdate(task._id, updates);
    } catch (_) { /* handled by parent */ } finally { setLoading(false); }
  };

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content app-modal">
          <div className="modal-header">
            <h5 className="modal-title">Task Details</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label">Title *</label>
              <input type="text" className="form-control" value={title} onChange={e => setTitle(e.target.value)} disabled={!isAdmin} maxLength={150} />
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea className="form-control" value={description} onChange={e => setDescription(e.target.value)} disabled={!isAdmin} maxLength={1000} rows="2" />
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Status</label>
                <select className="form-select" value={status} onChange={e => setStatus(e.target.value)}>
                  {statusOptions.map(s => <option key={s} value={s}>{statusLabels[s]}</option>)}
                </select>
                {!isAdmin && <small className="text-muted">You can only change status</small>}
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Priority</label>
                <select className="form-select" value={priority} onChange={e => setPriority(e.target.value)} disabled={!isAdmin}>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
                <span className={`badge ${priorityColors[priority] || 'bg-secondary'} mt-1 d-inline-block`}>{priority}</span>
              </div>
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Due Date</label>
                <input type="date" className="form-control" value={dueDate} onChange={e => setDueDate(e.target.value)} disabled={!isAdmin} />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Assigned To</label>
                <select className="form-select" value={assignedTo} onChange={e => setAssignedTo(e.target.value)} disabled={!isAdmin}>
                  {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Comment / Note</label>
              <textarea className="form-control" value={comment} onChange={e => setComment(e.target.value)} placeholder="Add a comment..." rows="2" disabled={isAdmin} />
              {!isAdmin && <small className="text-muted">Add a comment when updating status</small>}
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
            {isAdmin && (
              <button className="btn btn-danger" onClick={() => onDelete(task._id)}>
                Delete
              </button>
            )}
            <button className="btn btn-primary" onClick={handleSave} disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailModal;
