import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Explore() {
  const navigate = useNavigate();

  const ALL_STATES = [
    "Telangana",
    "Andhra Pradesh",
    "Tamil Nadu",
    "Karnataka",
    "Kerala",
    "Maharashtra",
    "Rajasthan",
    "Uttar Pradesh",
    "Delhi",
    "West Bengal",
    "Gujarat",
    "Punjab",
    "Haryana",
    "Madhya Pradesh",
    "Bihar",
  ];

  const DOMAINS = [
    "Monuments",
    "Culture",
    "Speciality",
    "Foods",
    "Sacred Rivers",
    "Hotels",
  ];

  const [selectedState, setSelectedState] = useState("");

  return (
    <>
      <style>{`
        .explore-container {
          min-height: calc(100vh - 64px);
          background: linear-gradient(180deg, #0b2c5d, #061a3a);
          display:flex;
          flex-direction:column;
          align-items:center;
          padding:60px 20px;
          color:white;
        }

        .state-card {
          width:420px;
          background:rgba(255, 255, 255, 0.15);
          backdrop-filter:blur(12px);
          padding:30px;
          border-radius:20px;
          text-align:center;
          box-shadow:0 20px 40px rgba(0,0,0,0.4);
        }

        .domain-grid {
          margin-top:60px;
          display:flex;
          flex-wrap:wrap;
          justify-content:center;
          gap:30px;
        }

        .domain-card {
          width:220px;
          padding:25px;
          border-radius:18px;
          background:white;
          color:#1e293b;
          text-align:center;
          font-weight:600;
          cursor:pointer;
          transition:0.3s;
          box-shadow:0 10px 30px rgba(0,0,0,0.25);
        }

        .domain-card:hover {
          transform:translateY(-8px);
        }
      `}</style>

      <div className="explore-container">

        {/* STATE SELECT */}
        <div className="state-card">
          <h3>Select State</h3>
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
          >
            <option value="">-- Choose State --</option>
            {ALL_STATES.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>

        {/* DOMAIN CARDS */}
        {selectedState && (
          <div className="domain-grid">
            {DOMAINS.map(domain => (
              <div
                key={domain}
                className="domain-card"
                onClick={() =>
                  navigate(`/user/explore/${selectedState}/${domain}`)
                }
              >
                {domain}
              </div>
            ))}
          </div>
        )}

      </div>
    </>
  );
}