import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary" to={user ? '/dashboard' : '/'}>
          <i className="bi bi-tasks me-2"></i>TaskFlow
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            {user ? (
              <>
                <li className="nav-item">
                  <Link className={`nav-link ${isActive('/dashboard')}`} to="/dashboard">Dashboard</Link>
                </li>
                {user.role === 'admin' && (
                  <>
                    <li className="nav-item">
                      <Link className={`nav-link ${isActive('/admin/users')}`} to="/admin/users">Users</Link>
                    </li>
                    <li className="nav-item">
                      <Link className={`nav-link ${isActive('/admin/boards')}`} to="/admin/boards">All Boards</Link>
                    </li>
                  </>
                )}
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className={`nav-link ${isActive('/')}`} to="/">Home</Link>
                </li>
              </>
            )}
          </ul>
          <div className="d-flex align-items-center">
            {user ? (
              <>
                <span className="me-3">
                  <span className="rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center" style={{ width: 32, height: 32, fontSize: 14 }}>
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </span>
                  <span className="ms-2 d-none d-sm-inline">{user.name || user.email}</span>
                </span>
                <button className="btn btn-outline-danger btn-sm" onClick={logout}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-primary btn-sm me-2">Login</Link>
                <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;