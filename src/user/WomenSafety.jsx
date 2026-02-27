import { useState } from "react";
import { usePortalData } from "../context/PortalDataContext";

export default function WomenSafety() {
  const { setSafetyAlerts } = usePortalData();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    emergencyName: "",
    emergencyPhone: "",
    message: "",
  });

  const [locationEnabled, setLocationEnabled] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const enableLocation = () => {
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocationEnabled(true);
        setError("");
      },
      () => {
        setError("Location permission denied!");
      }
    );
  };

  const submitAlert = () => {
    // 🔥 VALIDATION
    if (!form.name || !form.phone || !form.message) {
      setError("Please fill all required fields!");
      return;
    }

    if (!locationEnabled) {
      setError("Please enable location before sending alert!");
      return;
    }

    // SAVE ALERT
    setSafetyAlerts((prev) => [...prev, form]);

    alert("Emergency Alert Sent Successfully!");
    setError("");

    // RESET FORM
    setForm({
      name: "",
      phone: "",
      emergencyName: "",
      emergencyPhone: "",
      message: "",
    });

    setLocationEnabled(false);
  };

  return (
    <>
      <style>{`
  .container {
    min-height: calc(100vh - 64px);
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 30px;
  }

  .card {
    width: 420px;
    background: #f1f5f9;
    border-radius: 20px;
    padding: 25px;
  }

  input, textarea {
    width: 100%;
    margin-bottom: 12px;
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #ccc;
  }

  .loc-btn, .send-btn {
    width: 100%;
    padding: 10px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
  }

  .loc-btn {
    background: #2563eb;
    color: white;
    margin-bottom: 10px;
  }

  .send-btn {
    background: red;
    color: white;
  }

  .error {
    color: red;
    margin-bottom: 10px;
  }
`}</style>

      <div className="container">
        <div className="card">
          <h2>🚨 Women Safety Alert</h2>

          {error && <div className="error">{error}</div>}

          <input
            name="name"
            value={form.name}
            placeholder="Your Name"
            onChange={handleChange}
          />

          <input
            name="phone"
            value={form.phone}
            placeholder="Phone Number"
            onChange={handleChange}
          />

          <input
            name="emergencyName"
            value={form.emergencyName}
            placeholder="Emergency Contact Name"
            onChange={handleChange}
          />

          <input
            name="emergencyPhone"
            value={form.emergencyPhone}
            placeholder="Emergency Contact Phone"
            onChange={handleChange}
          />

          <button
            className="loc-btn"
            onClick={enableLocation}
          >
            {locationEnabled ? "Location Enabled ✅" : "Enable Location"}
          </button>

          <textarea
            name="message"
            value={form.message}
            placeholder="Describe the situation..."
            onChange={handleChange}
          />

          <button
            className="send-btn"
            onClick={submitAlert}
          >
            Send Emergency Alert
          </button>
        </div>
      </div>
    </>
  );
}