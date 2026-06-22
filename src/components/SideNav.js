import React from 'react';

const SideNav = () => {
  return (
    <nav className="side-nav">
      <div className="nav-header">
        <h1>HealthTrack</h1>
        <div className="nav-icon">...</div>
      </div>
      <ul className="nav-menu">
        <li className="active"><span>🏠</span> Dashboard</li>
        <li><span>📊</span> Analytics</li>
        <li><span>💊</span> Medications</li>
        <li><span>📅</span> Appointments</li>
        <li><span>⚙️</span> Settings</li>
      </ul>
    </nav>
  );
};

export default SideNav;