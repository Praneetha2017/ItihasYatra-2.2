import { useState, useEffect } from "react";
import { usePortalData } from "../context/PortalDataContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function TourGuide() {
  const { setGuideRequests } = usePortalData();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    state: "",
    city: "",
    date: "",
    people: "",
    language: "",
    experience: "",
    requirements: "",
  });

  useEffect(() => {
    if (!user) {
      navigate("/auth");
    } else {
      setForm((prev) => ({
        ...prev,
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      }));
    }
  }, [user, navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitRequest = () => {
    setError("");
    setSuccess("");

    if (!mode) {
      setError("Please select an option.");
      return;
    }

    if (!form.state || !form.city || !form.date || !form.language) {
      setError("Please fill all required fields.");
      return;
    }

    if (mode === "need" && !form.people) {
      setError("Please enter number of people.");
      return;
    }

    if (mode === "apply" && !form.experience) {
      setError("Please enter your experience.");
      return;
    }

    const requestData = {
      id: Date.now(),
      type: mode === "apply" ? "Apply as Guide" : "Need a Guide",
      user: form.name,
      phone: form.phone,
      email: form.email,
      state: form.state,
      city: form.city,
      date: form.date,
      people: form.people,
      language: form.language,
      experience: form.experience,
      requirements: form.requirements,
      status: "Pending",
      time: new Date().toLocaleString(),
    };

    setGuideRequests((prev) => [...prev, requestData]);

    setSuccess("✅ Request submitted successfully!");

    setForm((prev) => ({
      ...prev,
      state: "",
      city: "",
      date: "",
      people: "",
      language: "",
      experience: "",
      requirements: "",
    }));

    setMode("");
  };

  if (!user) return null;

  return (
    <>
      <style>{`
        .guide-page {
          min-height: calc(100vh - 80px);
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(180deg, #0b2c5d, #061a3a);
        }

        .guide-card {
          width: 520px;
          background: #eef1f5;
          border-radius: 18px;
          padding: 30px;
          box-shadow: 0 25px 45px rgba(0,0,0,0.35);
        }

        h2 {
          text-align: center;
          color: #0b2c5d;
          margin-bottom: 20px;
        }

        .mode-buttons {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }

        .mode-buttons button {
          flex: 1;
          padding: 10px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          font-weight: 600;
        }

        .active {
          background: #1e40af;
          color: white;
        }

        input, textarea {
          width: 100%;
          padding: 10px;
          margin-bottom: 10px;
          border-radius: 8px;
          border: 1px solid #c7c7c7;
        }

        textarea {
          resize: none;
          height: 70px;
        }

        .submit-btn {
          width: 100%;
          background: #16a34a;
          color: white;
          padding: 12px;
          border-radius: 10px;
          border: none;
          font-weight: 700;
          cursor: pointer;
        }

        .disabled {
          background: #e5e7eb;
        }

        .error {
          color: red;
          margin-bottom: 10px;
          font-weight: bold;
        }

        .success {
          color: green;
          margin-bottom: 10px;
          font-weight: bold;
        }
      `}</style>

      <div className="guide-page">
        <div className="guide-card">
          <h2>🧭 Tour Guide Portal</h2>

          <div className="mode-buttons">
            <button
              className={mode === "apply" ? "active" : ""}
              onClick={() => setMode("apply")}
            >
              Apply as Guide
            </button>
            <button
              className={mode === "need" ? "active" : ""}
              onClick={() => setMode("need")}
            >
              Need a Guide
            </button>
          </div>

          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}

          {mode && (
            <>
              <input value={form.name} disabled className="disabled" />
              <input value={form.phone} disabled className="disabled" />
              <input value={form.email} disabled className="disabled" />

              <input name="state" placeholder="State *" value={form.state} onChange={handleChange} />
              <input name="city" placeholder="City *" value={form.city} onChange={handleChange} />
              <input type="date" name="date" value={form.date} onChange={handleChange} />

              {mode === "need" && (
                <input name="people" placeholder="Number of People *" value={form.people} onChange={handleChange} />
              )}

              <input name="language" placeholder="Language *" value={form.language} onChange={handleChange} />

              {mode === "apply" && (
                <textarea name="experience" placeholder="Experience *" value={form.experience} onChange={handleChange} />
              )}

              <textarea name="requirements" placeholder="Special requirements (optional)" value={form.requirements} onChange={handleChange} />

              <button className="submit-btn" onClick={submitRequest}>
                Submit Request
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}