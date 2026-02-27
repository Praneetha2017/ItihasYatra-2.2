import { useParams, useNavigate } from "react-router-dom";
import { usePortalData } from "../context/PortalDataContext";

export default function StateExplore() {
  const { state, domain, index } = useParams();
  const { exploreData } = usePortalData();
  const navigate = useNavigate();

  const decodedState = decodeURIComponent(state);
  const decodedDomain = decodeURIComponent(domain);

  const items = exploreData?.[decodedState]?.[decodedDomain];

  /* =========================
     DETAILS MODE
  ========================== */
  if (index !== undefined) {
    const item = items?.[index];

    if (!item) {
      return (
        <h2 style={{ padding: "40px", color: "white" }}>
          Content not found
        </h2>
      );
    }

    return (
      <div
        style={{
          minHeight: "calc(100vh - 64px)",
          background: "linear-gradient(180deg, #041c3c, #0b2f5f)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px",
        }}
      >
        <div
          style={{
            width: "600px",
            background: "#ffffff",
            borderRadius: "20px",
            padding: "24px",
            boxShadow: "0 15px 35px rgba(0,0,0,0.3)",
          }}
        >
          <img
            src={item.image}
            alt={item.title}
            style={{
              width: "100%",
              height: "300px",
              objectFit: "cover",
              borderRadius: "16px",
              marginBottom: "20px",
            }}
          />

          <h2 style={{ marginBottom: "10px", color: "#0b2f5f" }}>
            {item.title}
          </h2>

          <p style={{ lineHeight: "1.6", color: "#333" }}>
            {item.description}
          </p>

          {decodedDomain === "Hotels" && (
            <button
              style={{
                marginTop: "20px",
                padding: "12px 24px",
                background: "#1e40af",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Book Trip
            </button>
          )}
        </div>
      </div>
    );
  }

  /* =========================
     LIST MODE
  ========================== */

  if (!Array.isArray(items)) {
    return (
      <h2 style={{ padding: "40px", color: "white" }}>
        Content not found
      </h2>
    );
  }

 return (
  <div
    style={{
      minHeight: "calc(100vh - 64px)",
      background: "linear-gradient(180deg, #041c3c, #0b2f5f)",
      padding: "80px 20px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    }}
  >
    <h2
      style={{
        color: "white",
        marginBottom: "50px",
        fontSize: "30px",
        fontWeight: "600",
        letterSpacing: "1px",
      }}
    >
      {decodedState} – {decodedDomain}
    </h2>

    <div
      style={{
        width: "100%",
        maxWidth: "900px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "40px",
      }}
    >
      {items.map((item, i) => (
        <div
          key={i}
          onClick={() =>
            navigate(
              `/user/explore/${encodeURIComponent(
                decodedState
              )}/${encodeURIComponent(decodedDomain)}/${i}`
            )
          }
          style={{
            background: "#ffffff",
            borderRadius: "20px",
            overflow: "hidden",
            cursor: "pointer",
            boxShadow: "0 15px 35px rgba(0,0,0,0.35)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "translateY(-8px)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "translateY(0px)")
          }
        >
          <img
            src={item.image}
            alt=""
            style={{
              width: "100%",
              height: "260px",   // 🔥 increased height
              objectFit: "cover",
            }}
          />

          <div style={{ padding: "20px" }}>
            <h3
              style={{
                margin: 0,
                fontSize: "20px",
                fontWeight: "600",
                color: "#0b2f5f",
                textAlign: "center",
              }}
            >
              {item.title}
            </h3>
          </div>
        </div>
      ))}
    </div>
  </div>
);

}