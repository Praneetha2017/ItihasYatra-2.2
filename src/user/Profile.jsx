import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [edit, setEdit] = useState(false);
  const [formData, setFormData] = useState(user);

  if (!user) {
    return (
      <h2 style={{ color: "white", padding: "40px" }}>
        No user logged in
      </h2>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setUser(formData);
    localStorage.setItem("loggedUser", JSON.stringify(formData));
    setEdit(false);
  };

  return (
    <>
      <style>{`
        .profile-container {
          min-height: 80vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .profile-card {
          width: 420px;
          background: #f1f5f9;
          padding: 30px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.25);
        }

        .profile-title {
          text-align: center;
          margin-bottom: 20px;
        }

        .profile-field {
          display: flex;
          flex-direction: column;
          margin-bottom: 15px;
        }

        .profile-field label {
          font-weight: bold;
          margin-bottom: 5px;
          font-size: 14px;
        }

        .profile-field input {
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #ccc;
        }

        .profile-btn {
          width: 100%;
          padding: 10px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          margin-top: 10px;
          font-weight: bold;
        }

        .edit-btn {
          background: #2563eb;
          color: white;
        }

        .save-btn {
          background: #16a34a;
          color: white;
        }
      `}</style>

      <div className="profile-container">
        <div className="profile-card">

          <h2 className="profile-title">User Profile</h2>

          <div className="profile-field">
            <label>Name</label>
            <input
              name="name"
              value={formData.name || ""}
              disabled={!edit}
              onChange={handleChange}
            />
          </div>

          <div className="profile-field">
            <label>Email</label>
            <input
              name="email"
              value={formData.email || ""}
              disabled
            />
          </div>

          <div className="profile-field">
            <label>Phone Number</label>
            <input
              name="phone"
              value={formData.phone || ""}
              disabled={!edit}
              onChange={handleChange}
            />
          </div>

          <div className="profile-field">
            <label>Role</label>
            <input
              value={user.role}
              disabled
            />
          </div>

          <div className="profile-field">
            <label>Member Since</label>
            <input
              value="2026"
              disabled
            />
          </div>

          {!edit ? (
            <button
              className="profile-btn edit-btn"
              onClick={() => setEdit(true)}
            >
              Edit Profile
            </button>
          ) : (
            <button
              className="profile-btn save-btn"
              onClick={handleSave}
            >
              Save Changes
            </button>
          )}

        </div>
      </div>
    </>
  );
}