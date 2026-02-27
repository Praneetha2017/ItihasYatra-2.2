import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isLogin) {
      if (form.password !== form.confirmPassword) {
        alert("Passwords do not match");
        return;
      }
    }

    login(form.email, form.password);
  };

  return (
    <>
      <style>{`
        .auth-bg {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(180deg, #021b3a, #042f6b);
        }

        .auth-card {
          width: 380px;
          background: #e9ecef;
          border-radius: 16px;
          padding: 26px;
          box-shadow: 0 12px 28px rgba(0,0,0,0.35);
        }

        .auth-tabs {
          display: flex;
          margin-bottom: 18px;
          background: #d3d7dc;
          border-radius: 10px;
          overflow: hidden;
        }

        .auth-tabs button {
          flex: 1;
          padding: 10px;
          border: none;
          background: transparent;
          cursor: pointer;
          font-weight: bold;
          color: #1e293b;
        }

        .auth-tabs button.active {
          background: #1e3a8a;
          color: white;
        }

        .auth-card h3 {
          text-align: center;
          margin-bottom: 16px;
          color: #1e293b;
        }

        .auth-card input {
          width: 100%;
          padding: 10px;
          margin-bottom: 12px;
          border-radius: 8px;
          border: 1px solid #aab0b6;
          font-size: 14px;
        }

        .auth-card button.submit {
          width: 100%;
          padding: 11px;
          background: #1e40af;
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: bold;
          cursor: pointer;
          margin-top: 6px;
        }

        .auth-card button.submit:hover {
          background: #1d4ed8;
        }
      `}</style>

      <div className="auth-bg">
        <div className="auth-card">
          <div className="auth-tabs">
            <button
              className={isLogin ? "active" : ""}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              className={!isLogin ? "active" : ""}
              onClick={() => setIsLogin(false)}
            >
              Signup
            </button>
          </div>

          <h3>{isLogin ? "Welcome Back" : "Create Account"}</h3>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </>
            )}

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            {!isLogin && (
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            )}

            <button className="submit" type="submit">
              {isLogin ? "Login" : "Signup"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}