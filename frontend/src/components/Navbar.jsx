// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="nav-container">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="text-white mb-0">座位预约系统</h2>
          <div className="d-flex">
            <Link to="/" className="nav-link">座位视图</Link>
            <Link to="/reservations" className="nav-link">我的预约</Link>
            <Link to="/personal" className="nav-link">个人中心</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;