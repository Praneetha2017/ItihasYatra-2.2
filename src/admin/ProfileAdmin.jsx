import { useAuth } from "../context/AuthContext";

export default function ProfileAdmin() {
  const { user } = useAuth();

  if (!user) {
    return <h2 style={{ padding: "40px" }}>No Admin Logged In</h2>;
  }

  return (
    <>
      <style>{`
        .profile-page {
          min-height: calc(100vh - 64px);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px;
        }

        .profile-card {
          width: 420px;
          background: #f1f5f9;
          border-radius: 20px;
          padding: 30px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        .avatar {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: #94a3b8;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 40px;
          color: white;
        }

        .info {
          text-align: left;
          margin-top: 20px;
        }

        .info p {
          margin: 8px 0;
          font-size: 16px;
        }

        .label {
          font-weight: 600;
        }
      `}</style>

      <div className="profile-page">
        <div className="profile-card">
          <div className="avatar">
            {user.name?.charAt(0).toUpperCase()}
          </div>

          <h2>{user.name}</h2>

          <div className="info">
            <p><span className="label">Email:</span> {user.email}</p>
            <p><span className="label">Phone:</span> {user.phone || "N/A"}</p>
            <p><span className="label">Role:</span> {user.role}</p>
            <p><span className="label">Status:</span> Approved</p>
          </div>
        </div>
      </div>
    </>
  );
}