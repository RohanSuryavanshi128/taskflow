import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const Dashboard = () => {
  const { user } = useAuth();
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBoards = async () => {
      try {
        const res = await api.get('/boards');
        setBoards(res.data.data);
      } catch (_) {}
      setLoading(false);
    };
    fetchBoards();
  }, []);

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="row">
          {[1,2,3].map(i => (
            <div className="col-md-4 mb-4" key={i}>
              <div className="card">
                <div className="card-body">
                  <div className="placeholder-glow">
                    <span className="placeholder col-8"></span>
                    <div className="mt-3">
                      <span className="placeholder col-6"></span>
                      <span className="placeholder col-4"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Dashboard</h1>
        {user.role === 'admin' && <Link to="/boards/create" className="btn btn-primary">+ New Board</Link>}
      </div>
      {boards.length === 0 ? (
        <div className="alert alert-info">No boards available.</div>
      ) : (
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {boards.map(board => (
            <div className="col" key={board._id}>
              <div className="card h-100" style={{ cursor: 'pointer' }} onClick={() => navigate(`/boards/${board._id}`)}>
                <div className="card-body">
                  <h5 className="card-title">{board.title}</h5>
                  <p className="card-text text-muted">{board.description || ''}</p>
                </div>
                <div className="card-footer bg-transparent">
                  <small><i className="bi bi-people me-1"></i> {board.members?.length || 0} members</small>
                  <small className="ms-3"><i className="bi bi-list-task me-1"></i> {board.taskCount || 0} tasks</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;