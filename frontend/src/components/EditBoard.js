import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api';

const EditBoard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [board, setBoard] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [members, setMembers] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [boardRes, usersRes] = await Promise.all([
          api.get(`/boards/${id}`),
          api.get('/users'),
        ]);
        const b = boardRes.data.data;
        setBoard(b);
        setTitle(b.title);
        setDescription(b.description || '');
        setMembers(b.members?.map(m => m._id) || []);
        setAllUsers(usersRes.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load board');
      } finally {
        setFetching(false);
      }
    };
    fetchData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await api.put(`/boards/${id}`, { title: title.trim(), description: description.trim(), members });
      navigate(`/boards/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update board');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this board and all its tasks?')) return;
    setLoading(true);
    try {
      await api.delete(`/boards/${id}`);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete board');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="text-center mt-5"><div className="spinner-border" /></div>;
  if (error) return <div className="container mt-4"><div className="alert alert-danger">{error}</div></div>;
  if (!board) return <div className="container mt-4"><div className="alert alert-warning">Board not found</div></div>;

  return (
    <div className="container mt-4" style={{ maxWidth: 600 }}>
      <Link to={`/boards/${id}`} className="btn btn-outline-secondary mb-3">&larr; Back to Board</Link>
      <h1>Edit Board</h1>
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
          <label className="form-label">Members</label>
          <select className="form-select" multiple style={{ height: '120px' }} value={members} onChange={e => {
            const selected = Array.from(e.target.selectedOptions, opt => opt.value);
            setMembers(selected);
          }}>
            {allUsers.map(u => (
              <option key={u._id} value={u._id}>{u.name || u.email} {u._id === board.owner?._id ? '(owner)' : ''}</option>
            ))}
          </select>
          <small className="text-muted">Hold Ctrl/Cmd to select multiple</small>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</button>
          <button type="button" className="btn btn-danger" onClick={handleDelete} disabled={loading}>
            <i className="bi bi-trash me-1"></i>Delete Board
          </button>
          <Link to={`/boards/${id}`} className="btn btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
};

export default EditBoard;
