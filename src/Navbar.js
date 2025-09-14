import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">Hospital Admin</a>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/register">Register Patient</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/queue">View Queue</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/doctor">Doctor Portal</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/admin">Admin Dashboard</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
