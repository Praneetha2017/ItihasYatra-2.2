export default function Analysis() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const admins = users.filter(u => u.role === "admin" && u.approved);
  const pendingAdmins = users.filter(u => u.role === "admin" && !u.approved);

  return (
    <>
      <style>{`
        .analysis-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
        }

        .analysis-card {
          background: #e5e7eb;
          padding: 25px;
          border-radius: 16px;
          text-align: center;
        }

        .analysis-card h2 {
          color: #1e3a8a;
          font-size: 1.8rem;
        }

        .analysis-card p {
          margin-top: 8px;
          font-size: 0.95rem;
          color: #334155;
        }
      `}</style>

      <h1>Dashboard Analysis</h1>

      <div className="analysis-grid">
        <div className="analysis-card">
          <h2>{users.length}</h2>
          <p>Total Users</p>
        </div>

        <div className="analysis-card">
          <h2>{admins.length}</h2>
          <p>Approved Admins</p>
        </div>

        <div className="analysis-card">
          <h2>{pendingAdmins.length}</h2>
          <p>Pending Admin Requests</p>
        </div>

        <div className="analysis-card">
          <h2>70%</h2>
          <p>App Completion</p>
        </div>
      </div>
    </>
  );
}