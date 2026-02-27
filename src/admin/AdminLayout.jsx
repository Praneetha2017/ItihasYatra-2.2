import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* SIDEBAR */}
      <aside
        style={{
          width: "240px",
          background: "#0b1d3a",
          color: "#fff",
          padding: "20px",
        }}
      >
        <h2 style={{ marginBottom: "30px" }}>ITHIHAS YATRA</h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <button onClick={() => navigate("/admin")} className="nav-btn">
            Dashboard
          </button>
          <button onClick={() => navigate("/admin/analysis")} className="nav-btn">
            Analysis
          </button>
          <button onClick={() => navigate("/admin/explore")} className="nav-btn">
            Explore Content
          </button>
          <button onClick={() => navigate("/admin/guides")} className="nav-btn">
            Guide Requests
          </button>
          <button onClick={() => navigate("/admin/women-safety")} className="nav-btn">
            Women Safety
          </button>
          <button onClick={() => navigate("/admin/contact")} className="nav-btn">
            Contact Info
          </button>
          <button onClick={() => navigate("/admin/profile")} className="nav-btn">
            Profile
          </button>
        </nav>

        <button
          onClick={logout}
          style={{
            marginTop: "40px",
            background: "#ef4444",
            border: "none",
            color: "#fff",
            padding: "10px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main
        style={{
          flex: 1,
          padding: "30px",
          background: "#f4f6f9",
        }}
      >
        {/* 🔴 THIS WAS MISSING — WITHOUT THIS → BLANK */}
        <Outlet />
      </main>
    </div>
  );
}