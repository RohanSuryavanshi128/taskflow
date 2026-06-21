import React from 'react';

const LoadingScreen = ({ label = 'Loading workspace...' }) => (
  <div className="loading-screen">
    <div className="loading-orbit">
      <span></span>
      <span></span>
      <span></span>
    </div>
    <p>{label}</p>
  </div>
);

export default LoadingScreen;
