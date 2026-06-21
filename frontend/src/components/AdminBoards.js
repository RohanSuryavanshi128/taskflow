import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

const AdminBoards = () => {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchBoards = async () => {
    setLoading(true);
    try {
      const res = await api.get('/boards');
      setBoards(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load boards');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBoards();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this board and all its tasks?')) return;
    try {
      await api.delete(`/boards/${id}`);
      setBoards(prev => prev.filter(b => b._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  if (loading) return <div className="text-center mt-5"><div className="spinner-border" /></div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1><i className="bi bi-clipboard-data me-2"></i>All Boards</h1>
        <Link to="/boards/create" className="btn btn-primary">+ New Board</Link>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      {boards.length === 0 ? (
        <div className="alert alert-info">No boards found.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>Title</th>
                <th>Owner</th>
                <th>Members</th>
                <th>Tasks</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {boards.map(b => (
                <tr key={b._id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/boards/${b._id}`)}>
                  <td><strong>{b.title}</strong></td>
                  <td>{b.owner?.name || b.owner?.email || '—'}</td>
                  <td>{b.members?.length || 0}</td>
                  <td>{b.taskCount || 0}</td>
                  <td>{new Date(b.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={(e) => { e.stopPropagation(); handleDelete(b._id); }}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminBoards;
