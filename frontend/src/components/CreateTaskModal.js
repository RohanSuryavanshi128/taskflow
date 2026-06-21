import React, { useState } from 'react';

const CreateTaskModal = ({ onClose, onSubmit, members, isAdmin, users }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [loading, setLoading] = useState(false);

  // Use the appropriate list of users
  const userList = isAdmin ? users : members;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!assignedTo) {
      alert('Please select a user to assign the task.');
      return;
    }
    setLoading(true);
    try {
      await onSubmit({
        title,
        description,
        priority,
        dueDate: dueDate || undefined,
        assignedTo, // this is the user's _id
      });
      onClose();
    } catch (error) {
      // Parent component already shows the error, but we log it
      console.error('Task creation error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content app-modal">
          <div className="modal-header">
            <h5 className="modal-title">Create Task</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Title *</label>
                <input type="text" className="form-control" value={title} onChange={e => setTitle(e.target.value)} required maxLength={150} />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea className="form-control" value={description} onChange={e => setDescription(e.target.value)} maxLength={1000} rows="2" />
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Priority</label>
                  <select className="form-select" value={priority} onChange={e => setPriority(e.target.value)}>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Due Date</label>
                  <input type="date" className="form-control" value={dueDate} onChange={e => setDueDate(e.target.value)} />
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label">Assign To *</label>
                <select className="form-select" value={assignedTo} onChange={e => setAssignedTo(e.target.value)} required>
                  <option value="">Select a user...</option>
                  {userList.map(user => (
                    <option key={user._id} value={user._id}>
                      {user.name || user.email}
                    </option>
                  ))}
                </select>
                {assignedTo && (
                  <small className="text-muted d-block mt-1">Selected user ID: {assignedTo}</small>
                )}
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Creating...' : 'Create Task'}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateTaskModal;