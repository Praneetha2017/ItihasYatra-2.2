import { useEffect, useState } from "react";

export default function Home() {
  const slides = [
    {
      title: "Historic Monuments",
      subtitle: "Stories carved in stone",
      img: "https://images.unsplash.com/photo-1587135941948-670b381f08ce",
    },
    {
      title: "Spiritual India",
      subtitle: "Where faith meets history",
      img: "https://images.unsplash.com/photo-1548013146-72479768bada",
    },
    {
      title: "Cultural Heritage",
      subtitle: "Traditions that live forever",
      img: "https://images.unsplash.com/photo-1590077428593-a55bb07c4665",
    },
    {
      title: "Royal Architecture",
      subtitle: "Legacy of kings & queens",
      img: "https://images.unsplash.com/photo-1604213410393-89f141bb96b8",
    },
  ];

  const [index, setIndex] = useState(0);

  // 🔥 AUTO SLIDE FIXED
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ===== CSS INSIDE JSX ===== */}
      <style>{`
        .home-container {
          height: calc(100vh - 70px);
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(180deg, #041c3c, #0b2f5f);
        }

        .slider-card {
          width: 85%;
          max-width: 950px;
          height: 430px;
          border-radius: 22px;
          overflow: hidden;
          position: relative;
          background: linear-gradient(180deg, #e6e8ec, #cfd3d9);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);
        }

        .slider-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .slider-overlay {
          position: absolute;
          bottom: 50px;
          left: 45px;
          color: white;
          text-shadow: 0 3px 8px rgba(0,0,0,0.8);
        }

        .slider-overlay h2 {
          font-size: 34px;
          margin: 0;
        }

        .slider-overlay p {
          font-size: 16px;
          margin-top: 6px;
        }

        .slider-dots {
          position: absolute;
          bottom: 20px;
          right: 35px;
          display: flex;
          gap: 10px;
        }

        .dot {
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: rgba(255,255,255,0.5);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dot.active {
          background: white;
          transform: scale(1.3);
        }
      `}</style>

      {/* ===== JSX ===== */}
      <div className="home-container">
        <div className="slider-card">
          <img src={slides[index].img} alt="slide" />

          <div className="slider-overlay">
            <h2>{slides[index].title}</h2>
            <p>{slides[index].subtitle}</p>
          </div>

          <div className="slider-dots">
            {slides.map((_, i) => (
              <span
                key={i}
                className={i === index ? "dot active" : "dot"}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}