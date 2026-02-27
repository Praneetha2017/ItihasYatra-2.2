import { usePortalData } from "../context/PortalDataContext";
import { useState } from "react";

export default function GuideRequests() {
  const { guideRequests, setGuideRequests } = usePortalData();
  const [selected, setSelected] = useState(null);

  const updateStatus = (id, status) => {
    setGuideRequests(prev =>
      prev.map(req =>
        req.id === id ? { ...req, status } : req
      )
    );
    setSelected(null);
  };

  return (
    <>
      <style>{`
        .gr-container {
          max-width: 1100px;
          margin: auto;
        }

        .gr-title {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 20px;
        }

        .gr-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }

        .gr-card {
          background: #ffffff;
          border-radius: 14px;
          padding: 18px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.12);
          cursor: pointer;
          transition: transform 0.2s;
        }

        .gr-card:hover {
          transform: translateY(-4px);
        }

        .gr-card h4 {
          margin: 0 0 6px;
          color: #0b1d3a;
        }

        .gr-card p {
          margin: 4px 0;
          font-size: 14px;
        }

        .status {
          font-weight: bold;
          margin-top: 10px;
        }

        .status.pending { color: #d97706; }
        .status.accepted { color: #16a34a; }
        .status.rejected { color: #dc2626; }

        /* MODAL */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal {
          background: #fff;
          width: 420px;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 25px 50px rgba(0,0,0,0.3);
        }

        .modal h3 {
          margin-bottom: 14px;
        }

        .modal p {
          font-size: 14px;
          margin: 6px 0;
        }

        .modal-actions {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }

        .btn {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
        }

        .btn.accept {
          background: #16a34a;
          color: white;
        }

        .btn.reject {
          background: #dc2626;
          color: white;
        }

        .btn.close {
          background: #6b7280;
          color: white;
        }
      `}</style>

      <div className="gr-container">
        <div className="gr-title">Guide Requests</div>

        {guideRequests.length === 0 ? (
          <p>No guide requests yet.</p>
        ) : (
          <div className="gr-grid">
            {guideRequests.map(req => (
              <div
                key={req.id}
                className="gr-card"
                onClick={() => setSelected(req)}
              >
                <h4>{req.user}</h4>
                <p>State: {req.state}</p>
                <p>People: {req.people}</p>
                <p className={`status ${req.status.toLowerCase()}`}>
                  {req.status}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>Guide Request Details</h3>

            <p><b>User:</b> {selected.user}</p>
            <p><b>Email:</b> {selected.email}</p>
            <p><b>Phone:</b> {selected.phone}</p>
            <p><b>State:</b> {selected.state}</p>
            <p><b>City:</b> {selected.city}</p>
            <p><b>Date:</b> {selected.date}</p>
            <p><b>People:</b> {selected.people}</p>
            <p><b>Language:</b> {selected.language}</p>
            <p><b>Requirements:</b> {selected.requirements}</p>

            <div className="modal-actions">
              <button
                className="btn accept"
                onClick={() => updateStatus(selected.id, "Accepted")}
              >
                Accept
              </button>
              <button
                className="btn reject"
                onClick={() => updateStatus(selected.id, "Rejected")}
              >
                Reject
              </button>
              <button
                className="btn close"
                onClick={() => setSelected(null)}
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