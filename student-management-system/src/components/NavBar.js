import React from 'react';
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <nav className="mb-4">
      <Link to="/" className="btn btn-outline-primary me-2">Home</Link>
      <Link to="/add" className="btn btn-outline-success">Add Student</Link>
    </nav>
  );
};

export default NavBar;
