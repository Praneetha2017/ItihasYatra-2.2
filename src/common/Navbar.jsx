import React from "react";

export default function Navbar({ onMenuClick, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        {/* Hamburger */}
        <button className="hamburger" onClick={onMenuClick}>
          ☰
        </button>

        {/* App Name */}
        <h1 className="app-title">ITHIHAS YATRA</h1>
      </div>

      <button className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </header>
  );
}