import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="container text-center text-white">
          <h1 className="display-2 fw-bold">TaskFlow</h1>
          <p className="lead fs-3">Collaborate, organize, and ship faster.</p>
          <div className="mt-4">
            <Link to="/login" className="btn btn-light btn-lg me-3 px-4">Sign In</Link>
            <Link to="/register" className="btn btn-outline-light btn-lg px-4">Get Started</Link>
          </div>
        </div>
      </div>
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-md-4 text-center">
            <i className="bi bi-kanban display-1 text-primary"></i>
            <h3 className="mt-3">Board Management</h3>
            <p className="text-muted">Create boards, add team members, and keep everything in one place.</p>
          </div>
          <div className="col-md-4 text-center">
            <i className="bi bi-people display-1 text-success"></i>
            <h3 className="mt-3">Team Collaboration</h3>
            <p className="text-muted">Assign tasks, track progress, and communicate with your team.</p>
          </div>
          <div className="col-md-4 text-center">
            <i className="bi bi-graph-up display-1 text-warning"></i>
            <h3 className="mt-3">Real‑time Sync</h3>
            <p className="text-muted">Stay updated with live task changes and instant notifications.</p>
          </div>
        </div>
      </div>
      <footer className="bg-dark text-white text-center py-3">
        <p className="mb-0">&copy; 2026 TaskFlow. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;