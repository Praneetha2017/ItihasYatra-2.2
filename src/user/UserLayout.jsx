import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function UserLayout() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: Arial, sans-serif;
        }

        /* ===== TOP NAVBAR ===== */
        .navbar {
          height: 64px;
          background: linear-gradient(90deg, #06224d, #0b3b7a);
          color: white;
          display: flex;
          align-items: center;
          padding: 0 20px;
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 1000;
        }

        .menu-btn {
          font-size: 24px;
          cursor: pointer;
          margin-right: 16px;
        }

        .app-title {
          font-size: 20px;
          font-weight: bold;
          flex: 1;
        }

        .logout-btn {
          background: #ff4d4d;
          border: none;
          padding: 8px 16px;
          border-radius: 20px;
          color: white;
          cursor: pointer;
          width: auto;
        }

        /* ===== OVERLAY ===== */
        .overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.4);
          z-index: 999;
        }

        /* ===== DRAWER ===== */
        .drawer {
          position: fixed;
          top: 64px;
          left: 0;
          width: 260px;
          height: calc(100vh - 64px);
          background: #e9edf2;
          box-shadow: 4px 0 15px rgba(0,0,0,0.25);
          transform: translateX(-100%);
          transition: transform 0.35s ease;
          z-index: 1000;
          padding: 20px 0;
          overflow-y: auto;
        }

        .drawer.open {
          transform: translateX(0);
        }

        .drawer-item {
          padding: 14px 24px;
          cursor: pointer;
          font-size: 16px;
        }

        .drawer-item:hover {
          background: #d6dce5;
        }

        .drawer-divider {
          margin-top: 20px;
          border-top: 1px solid #ccc;
        }

        /* ===== PAGE CONTENT ===== */
        .page-content {
          margin-top: 64px;
          min-height: calc(100vh - 64px);
          background: linear-gradient(180deg, #041c3c, #0b2f5f);
          padding: 20px;
        }
      `}</style>

      {/* ===== NAVBAR ===== */}
      <div className="navbar">
        <div className="menu-btn" onClick={() => setOpen(true)}>☰</div>
        <div className="app-title">ITIHAS YATRA</div>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      {/* ===== OVERLAY ===== */}
      {open && <div className="overlay" onClick={() => setOpen(false)} />}

      {/* ===== DRAWER ===== */}
      <div className={`drawer ${open ? "open" : ""}`}>

        <div
          className="drawer-item"
          onClick={() => { navigate("/user/home"); setOpen(false); }}
        >
          Home
        </div>

        <div
          className="drawer-item"
          onClick={() => { navigate("/user/explore"); setOpen(false); }}
        >
          Explore
        </div>

        <div
          className="drawer-item"
          onClick={() => { navigate("/user/tour-guide"); setOpen(false); }}
        >
          Tour Guide
        </div>

        <div
          className="drawer-item"
          onClick={() => { navigate("/user/women-safety"); setOpen(false); }}
        >
          Women Safety
        </div>

        <div className="drawer-divider"></div>

        <div
          className="drawer-item"
          onClick={() => { navigate("/user/contact"); setOpen(false); }}
        >
          Contact
        </div>

        <div
          className="drawer-item"
          onClick={() => { navigate("/user/profile"); setOpen(false); }}
        >
          Profile
        </div>

      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="page-content">
        <Outlet />
      </div>
    </>
  );
}