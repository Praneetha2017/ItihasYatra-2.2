import { usePortalData } from "../context/PortalDataContext";
import { useState } from "react";

export default function WomenSafetyAdmin() {
  const { safetyAlerts, setSafetyAlerts } = usePortalData();
  const [selected, setSelected] = useState(null);

  const updateStatus = (id, status) => {
    setSafetyAlerts(prev =>
      prev.map(alert =>
        alert.id === id ? { ...alert, status } : alert
      )
    );
    setSelected(null);
  };

  return (
    <>
      <div style={{ maxWidth: "1100px", margin: "auto" }}>
        <h2>Women Safety Alerts</h2>

        {(!safetyAlerts || safetyAlerts.length === 0) ? (
          <p>No safety alerts received.</p>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px"
          }}>
            {safetyAlerts.map(alert => (
              <div
                key={alert.id}
                onClick={() => setSelected(alert)}
                style={{
                  background: "#fff",
                  padding: "18px",
                  borderRadius: "16px",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
                  cursor: "pointer",
                  borderLeft: "6px solid #dc2626"
                }}
              >
                <h4>{alert.name || "Unknown User"}</h4>
                <p>Phone: {alert.phone || "Not provided"}</p>
                <p>Location: {alert.locationOn ? "Live Location ON" : "Not Shared"}</p>
                <p>Time: {alert.time || "Unknown"}</p>
                <p>
                  Status: {alert.status || "Pending"}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {selected && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
          onClick={() => setSelected(null)}
        >
          <div
            style={{
              background: "#fff",
              width: "440px",
              borderRadius: "16px",
              padding: "24px"
            }}
            onClick={e => e.stopPropagation()}
          >
            <h3>🚨 Emergency Alert Details</h3>

            <p><b>Name:</b> {selected.name || "N/A"}</p>
            <p><b>Phone:</b> {selected.phone || "N/A"}</p>
            <p><b>Emergency Contact:</b> {selected.emergencyName || "N/A"} ({selected.emergencyPhone || "N/A"})</p>
            <p><b>Location:</b> {selected.locationOn ? "Live Location Enabled" : "Location Off"}</p>
            <p><b>Message:</b> {selected.message || "No message provided"}</p>
            <p><b>Time:</b> {selected.time || "N/A"}</p>

            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button
                onClick={() => updateStatus(selected.id, "Acknowledged")}
                style={{
                  flex: 1,
                  padding: "10px",
                  background: "#d97706",
                  color: "white",
                  border: "none",
                  borderRadius: "10px"
                }}
              >
                Acknowledge
              </button>

              <button
                onClick={() => updateStatus(selected.id, "Resolved")}
                style={{
                  flex: 1,
                  padding: "10px",
                  background: "#16a34a",
                  color: "white",
                  border: "none",
                  borderRadius: "10px"
                }}
              >
                Mark Safe
              </button>

              <button
                onClick={() => setSelected(null)}
                style={{
                  flex: 1,
                  padding: "10px",
                  background: "#6b7280",
                  color: "white",
                  border: "none",
                  borderRadius: "10px"
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}