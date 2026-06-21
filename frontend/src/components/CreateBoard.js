import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const CreateBoard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [members, setMembers] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get('/users');
        setAllUsers(res.data.data);
      } catch (_) {}
    };
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/boards', {
        title: title.trim(),
        description: description.trim(),
        members,
      });
      navigate(`/boards/${res.data.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create board');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: 600 }}>
      <Link to="/dashboard" className="btn btn-outline-secondary mb-3">Back to Dashboard</Link>
      <h1>Create Board</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Board Title *</label>
          <input type="text" className="form-control" value={title} onChange={e => setTitle(e.target.value)} required maxLength={100} />
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea className="form-control" value={description} onChange={e => setDescription(e.target.value)} rows="3" />
        </div>
        <div className="mb-3">
          <label className="form-label">Add Members</label>
          <select className="form-select" multiple style={{ height: '120px' }} value={members} onChange={e => {
            const selected = Array.from(e.target.selectedOptions, opt => opt.value);
            setMembers(selected);
          }}>
            {allUsers.map(u => (
              <option key={u._id} value={u._id}>{u.name || u.email} {u._id === user?._id ? '(you)' : ''}</option>
            ))}
          </select>
          <small className="text-muted">Hold Ctrl/Cmd to select multiple</small>
        </div>
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Creating...' : 'Create Board'}</button>
          <Link to="/dashboard" className="btn btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
};

export default CreateBoard;
