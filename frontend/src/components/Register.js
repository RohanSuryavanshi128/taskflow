import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    setLoading(true);
    try {
      const res = await api.post('/auth/register', { name, email, password, role });
      const { user, token } = res.data.data;
      login(user, token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .register-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 20px;
        }
        .register-card {
          background: #fff;
          border-radius: 20px;
          padding: 40px 35px;
          max-width: 520px;
          width: 100%;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: fadeUp 0.5s ease;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .register-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          color: #fff;
          margin-bottom: 16px;
          box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
        }
        .gradient-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .gradient-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
        }
        .gradient-btn:active {
          transform: translateY(0);
        }
        .input-group-text {
          border-right: none;
          background-color: #f8f9fa;
        }
        .form-control:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
        }
        .role-selector {
          display: flex;
          gap: 12px;
          margin-top: 4px;
        }
        .role-selector label {
          flex: 1;
          background: #f8f9fa;
          border: 2px solid #e9ecef;
          border-radius: 12px;
          padding: 14px 12px;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .role-selector label:hover {
          border-color: #667eea;
          background: #f0f3ff;
        }
        .role-selector label.selected {
          border-color: #667eea;
          background: #eef2ff;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
        }
        .role-selector label input[type="radio"] {
          display: none;
        }
        .role-selector label span {
          font-weight: 600;
          font-size: 1rem;
          color: #1e293b;
        }
        .role-selector label small {
          font-size: 0.75rem;
          color: #64748b;
          margin-top: 2px;
        }
        @media (max-width: 576px) {
          .register-card { padding: 30px 20px; }
          .role-selector { flex-direction: column; }
        }
      `}</style>

      <div className="register-page">
        <div className="register-card">
          <div className="text-center mb-4">
            <div className="register-icon">
              <i className="bi bi-person-plus"></i>
            </div>
            <h2 className="fw-bold">Create Account</h2>
            <p className="text-muted">Join TaskFlow and start collaborating</p>
          </div>

          {error && <div className="alert alert-danger alert-dismissible fade show" role="alert">
            {error}
            <button type="button" className="btn-close" onClick={() => setError('')}></button>
          </div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name</label>
              <div className="input-group">
                <span className="input-group-text bg-light"><i className="bi bi-person"></i></span>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light"><i className="bi bi-envelope"></i></span>
                <input
                  type="email"
                  className="form-control form-control-lg"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Account Type</label>
              <div className="role-selector">
                <label className={role === 'user' ? 'selected' : ''}>
                  <input type="radio" name="role" value="user" checked={role === 'user'} onChange={e => setRole(e.target.value)} />
                  <span><i className="bi bi-person me-1"></i> User</span>
                  <small>Work on boards and tasks</small>
                </label>
                <label className={role === 'admin' ? 'selected' : ''}>
                  <input type="radio" name="role" value="admin" checked={role === 'admin'} onChange={e => setRole(e.target.value)} />
                  <span><i className="bi bi-shield-check me-1"></i> Admin</span>
                  <small>Full control – manage everything</small>
                </label>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-light"><i className="bi bi-lock"></i></span>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="min 8 chars"
                    required
                  />
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">Confirm</label>
                <div className="input-group">
                  <span className="input-group-text bg-light"><i className="bi bi-check-lg"></i></span>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    value={confirm}
                    onChange={e => setConfirm(e.target.value)}
                    placeholder="repeat password"
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg w-100 gradient-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Creating account...
                </>
              ) : 'Create Account'}
            </button>
          </form>
          <p className="text-center mt-4 mb-0">
            Already have an account? <Link to="/login" className="fw-bold">Sign In</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;