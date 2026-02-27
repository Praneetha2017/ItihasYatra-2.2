import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          font-family: "Segoe UI", sans-serif;
        }

        .page {
          background: linear-gradient(135deg, #06162f, #0b2a5a);
          color: white;
        }

        /* HERO SECTION */
        .hero {
          height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 20px;
        }

        .hero h1 {
          font-size: 3.5rem;
          letter-spacing: 3px;
          margin-bottom: 14px;
        }

        .hero p {
          font-size: 1.1rem;
          opacity: 0.85;
          margin-bottom: 30px;
        }

        .hero button {
          padding: 14px 36px;
          font-size: 1rem;
          border-radius: 30px;
          border: none;
          background: #1e90ff;
          color: white;
          cursor: pointer;
          transition: 0.3s;
        }

        .hero button:hover {
          background: #4aa3ff;
        }

        /* ABOUT SECTION */
        .about {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 60px 20px;
        }

        .about-card {
          max-width: 900px;
          background: #e5e7eb;
          color: #0b1f4d;
          border-radius: 20px;
          padding: 40px;
        }

        .about-card h2 {
          text-align: center;
          margin-bottom: 20px;
          font-size: 2.2rem;
        }

        .about-card p {
          line-height: 1.7;
          margin-bottom: 16px;
        }

        .about-list {
          margin-top: 20px;
        }

        .about-list li {
          margin-bottom: 10px;
        }
      `}</style>

      <div className="page">
        {/* HERO */}
        <section className="hero">
          <h1>ITIHAS YATRA</h1>
          <p>Let’s begin our journey through India’s culture, heritage, and history</p>
          <button onClick={() => navigate("/auth")}>Let’s Go</button>
        </section>

        {/* ABOUT */}
        <section className="about">
          <div className="about-card">
            <h2>About the Project</h2>

            <p>
              <strong>Itihas Yatra</strong> is a digital heritage exploration platform designed
              to inspire awareness about Indian culture, historical places, and famous monuments.
              The application provides an interactive and educational experience for users to
              explore India’s rich legacy.
            </p>

            <p>
              This platform bridges the gap between technology and heritage by offering virtual
              exploration, guided tours, and safety-focused features, all within a single
              user-friendly web application.
            </p>

            <div className="about-list">
              <ul>
                <li>📍 Explore historical monuments state-wise</li>
                <li>🧭 Request or register as a tour guide</li>
                <li>👩‍🦰 Women safety registration with optional location tracking</li>
                <li>🛠️ Admin-controlled content management system</li>
                <li>📊 Admin dashboard for analysis and approvals</li>
              </ul>
            </div>

            <p>
              With separate user and admin portals, Itihas Yatra ensures secure access,
              controlled content updates, and a structured learning experience for all users.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}