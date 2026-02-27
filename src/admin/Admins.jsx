import { useState } from "react";

export default function Admins() {
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  const approveAdmin = (email) => {
    const updated = users.map(u =>
      u.email === email ? { ...u, approved: true } : u
    );
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
  };

  const approvedAdmins = users.filter(
    u => u.role === "admin" && u.approved
  );

  const pendingAdmins = users.filter(
    u => u.role === "admin" && !u.approved
  );

  return (
    <>
      <style>{`
        .admin-section {
          margin-bottom: 30px;
        }

        .admin-card {
          background: #e5e7eb;
          padding: 18px;
          border-radius: 14px;
          margin-bottom: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .admin-card span {
          color: #0f172a;
        }

        .approve-btn {
          background: #1e3a8a;
          color: white;
          border: none;
          padding: 6px 14px;
          border-radius: 20px;
          cursor: pointer;
        }
      `}</style>

      <h1>Admin Management</h1>

      {/* PENDING ADMINS */}
      <div className="admin-section">
        <h3>Pending Admin Requests</h3>

        {pendingAdmins.length === 0 && <p>No pending requests</p>}

        {pendingAdmins.map(admin => (
          <div className="admin-card" key={admin.email}>
            <span>{admin.name} ({admin.email})</span>
            <button
              className="approve-btn"
              onClick={() => approveAdmin(admin.email)}
            >
              Approve
            </button>
          </div>
        ))}
      </div>

      {/* APPROVED ADMINS */}
      <div className="admin-section">
        <h3>Approved Admins</h3>

        {approvedAdmins.length === 0 && <p>No admins approved yet</p>}

        {approvedAdmins.map(admin => (
          <div className="admin-card" key={admin.email}>
            <span>{admin.name} ({admin.email})</span>
          </div>
        ))}
      </div>
    </>
  );
}