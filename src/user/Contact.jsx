import { useEffect, useState } from "react";

export default function Contact() {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    // default contact details (only once)
    const stored = localStorage.getItem("contactDetails");

    if (!stored) {
      const defaultDetails = {
        teamGmail: "itihasyatra.team@gmail.com",
        owner: "Itihas Yatra Foundation",
        headquarters: "New Delhi, India",
        branches: "Hyderabad, Bengaluru, Mumbai, Chennai",
        phone: "+91 98765 43210",
        landline: "040-23456789",
        office: "011-45678901",
      };
      localStorage.setItem(
        "contactDetails",
        JSON.stringify(defaultDetails)
      );
      setDetails(defaultDetails);
    } else {
      setDetails(JSON.parse(stored));
    }

    // listen for admin updates (live sync)
    const sync = () => {
      const updated = JSON.parse(
        localStorage.getItem("contactDetails")
      );
      setDetails(updated);
    };

    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  if (!details) return null;

  return (
    <>
      <style>{`
        .contact-page {
          min-height: calc(100vh - 60px);
          background: linear-gradient(135deg, #06162f, #0b2a5a);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 30px;
        }

        .contact-card {
          width: 420px;
          background: #e5e7eb;
          border-radius: 20px;
          padding: 30px;
        }

        .contact-card h2 {
          text-align: center;
          color: #0b1f4d;
          margin-bottom: 20px;
        }

        .row {
          margin-bottom: 14px;
          color: #0b1f4d;
        }

        .label {
          font-weight: 600;
          font-size: 0.9rem;
          opacity: 0.8;
        }

        .value {
          font-size: 1rem;
          margin-top: 2px;
        }
      `}</style>

      <div className="contact-page">
        <div className="contact-card">
          <h2>Contact Us</h2>

          <div className="row">
            <div className="label">Team Gmail</div>
            <div className="value">{details.teamGmail}</div>
          </div>

          <div className="row">
            <div className="label">Owner</div>
            <div className="value">{details.owner}</div>
          </div>

          <div className="row">
            <div className="label">Headquarters</div>
            <div className="value">{details.headquarters}</div>
          </div>

          <div className="row">
            <div className="label">Branches</div>
            <div className="value">{details.branches}</div>
          </div>

          <div className="row">
            <div className="label">Phone Number</div>
            <div className="value">{details.phone}</div>
          </div>

          <div className="row">
            <div className="label">Landline Number</div>
            <div className="value">{details.landline}</div>
          </div>

          <div className="row">
            <div className="label">Office Number</div>
            <div className="value">{details.office}</div>
          </div>
        </div>
      </div>
    </>
  );
}