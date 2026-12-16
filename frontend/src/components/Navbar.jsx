import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-academic sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
          <i className="bi bi-mortarboard-fill fs-4"></i>
          <span>Student Registration System</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-3">
            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link px-3 rounded-2 ${isActive ? 'active bg-white bg-opacity-25 fw-semibold' : ''}`
                }
              >
                <i className="bi bi-person-plus me-1"></i>Student Registration
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/records"
                className={({ isActive }) =>
                  `nav-link px-3 rounded-2 ${isActive ? 'active bg-white bg-opacity-25 fw-semibold' : ''}`
                }
              >
                <i className="bi bi-people me-1"></i>Student Records
              </NavLink>
            </li>
          </ul>

          <span className="badge bg-light text-dark">
            <i className="bi bi-database-check me-1 text-primary"></i>MySQL 8.0 (localhost:3307)
          </span>
        </div>
      </div>
    </nav>
  );
}
