import React, { useState } from "react";

function PricingPage() {
  const [popup, setPopup] = useState({ visible: false, text: "", x: 0, y: 0 });

  // --- TOUCH ANIMATION LOGIC ---
  const handleCardTouch = (e) => {
    const card = e.currentTarget;

    // Add bounce effect
    card.style.animation = "touchBounce 0.35s ease";
    setTimeout(() => (card.style.animation = ""), 350);

    // Create ripple effect
    const ripple = document.createElement("span");
    ripple.className = "touch-ripple";
    card.appendChild(ripple);

    const rect = card.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

    setTimeout(() => ripple.remove(), 600);
  };

  // --- CURSOR POPUP HANDLERS ---
  const handleMouseMove = (e, text) => {
    setPopup({
      visible: true,
      text,
      x: e.clientX + 20,
      y: e.clientY + 20,
    });
  };

  const hidePopup = () => {
    setPopup((p) => ({ ...p, visible: false }));
  };

  return (
    <div style={styles.container}>
      {/* CURSOR POPUP BOX */}
      {popup.visible && (
        <div
          className="cursor-popup"
          style={{ left: popup.x, top: popup.y }}
        >
          {popup.text}
        </div>
      )}

      <style>
        {`
        /* Entrance Animation */
        @keyframes cardShow {
          0% { opacity: 0; transform: translateY(40px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* Popular Glow */
        @keyframes glow {
          0% { box-shadow: 0 0 10px rgba(0, 177, 255, 0.2); }
          100% { box-shadow: 0 0 24px rgba(0, 177, 255, 0.8); }
        }

        /* Touch Bounce */
        @keyframes touchBounce {
          0% { transform: scale(1); }
          40% { transform: scale(0.92); }
          100% { transform: scale(1); }
        }

        /* Ripple Effect */
        @keyframes ripple {
          to {
            transform: scale(2.5);
            opacity: 0;
          }
        }

        .touch-ripple {
          position: absolute;
          background: rgba(0, 177, 255, 0.35);
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.6s ease-out forwards;
          pointer-events: none;
        }

        .pricing-card {
          animation: cardShow 0.8s ease forwards;
          transition: 0.3s ease;
          border: 2px solid #00b1ff;
          position: relative;
          overflow: hidden;
        }

        .pricing-card:hover {
          transform: scale(1.06);
          box-shadow: 0 8px 30px rgba(0, 177, 255, 0.45);
        }

        .popular {
          animation: glow 1.5s infinite alternate, cardShow 0.8s ease forwards;
        }

        /* ================================
              CURSOR POPUP EFFECT
        ================================= */
        .cursor-popup {
          position: fixed;
          padding: 10px 16px;
          background: white;
          color: #000;
          border-radius: 8px;
          font-size: 14px;
          font-weight: bold;
          box-shadow: 0 4px 20px rgba(0,0,0,0.25);
          transform: translate(-50%, -50%);
          pointer-events: none;
          animation: fadeIn 0.2s ease forwards;
          z-index: 9999;
        }

        @keyframes fadeIn {
          0% { opacity: 0; transform: scale(0.8); }
          100% { opacity: 1; transform: scale(1); }
        }
      `}
      </style>

      <h1 style={styles.heading}>Our Pricing Plans</h1>
      <p style={styles.subheading}>Choose the plan that fits your business</p>

      <div style={styles.cardContainer}>

        {/* BASIC */}
        <div
          className="pricing-card"
          style={styles.card}
          onClick={handleCardTouch}
          onMouseMove={(e) => handleMouseMove(e, "Best for small starters")}
          onMouseLeave={hidePopup}
        >
          <h2 style={styles.cardTitle}>Basic</h2>
          <p style={styles.price}>$19 / month</p>

          <ul style={styles.features}>
            <li>✔ 5 Pages Website</li>
            <li>✔ Basic Support</li>
            <li>✔ Free Hosting</li>
            <li>✔ Email Support</li>
          </ul>

          <button style={styles.button}>Choose Plan</button>
        </div>

        {/* STANDARD */}
        <div
          className="pricing-card popular"
          style={styles.card}
          onClick={handleCardTouch}
          onMouseMove={(e) => handleMouseMove(e, "Most Popular Choice")}
          onMouseLeave={hidePopup}
        >
          <h2 style={styles.cardTitle}>Standard</h2>
          <p style={styles.price}>$49 / month</p>

          <ul style={styles.features}>
            <li>✔ 15 Pages Website</li>
            <li>✔ Priority Support</li>
            <li>✔ Free Hosting + SSL</li>
            <li>✔ WhatsApp Support</li>
          </ul>

          <button style={styles.button}>Choose Plan</button>
        </div>

        {/* PREMIUM */}
        <div
          className="pricing-card"
          style={styles.card}
          onClick={handleCardTouch}
          onMouseMove={(e) => handleMouseMove(e, "Full Professional Package")}
          onMouseLeave={hidePopup}
        >
          <h2 style={styles.cardTitle}>Premium</h2>
          <p style={styles.price}>$99 / month</p>

          <ul style={styles.features}>
            <li>✔ Unlimited Pages</li>
            <li>✔ 24/7 VIP Support</li>
            <li>✔ Free Hosting + SSL</li>
            <li>✔ Mobile App + Website</li>
          </ul>

          <button style={styles.button}>Choose Plan</button>
        </div>

      </div>
    </div>
  );
}

/* INLINE CSS */
const styles = {
  container: {
    padding: "50px 20px",
    background: "#f4f9ff",
    minHeight: "100vh",
    textAlign: "center",
  },

  heading: {
    fontSize: "2.8rem",
    marginBottom: "10px",
    color: "#222",
    fontWeight: "bold",
  },

  subheading: {
    fontSize: "1.2rem",
    marginBottom: "40px",
    color: "#666",
  },

  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    flexWrap: "wrap",
  },

  card: {
    width: "280px",
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    position: "relative",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    overflow: "hidden",
  },

  cardTitle: {
    fontSize: "1.6rem",
    marginBottom: "10px",
  },

  price: {
    fontSize: "2rem",
    marginBottom: "20px",
    fontWeight: "bold",
  },

  features: {
    listStyle: "none",
    padding: 0,
    textAlign: "left",
    marginBottom: "25px",
    lineHeight: "1.7",
    color: "#444",
  },

  button: {
    padding: "10px 20px",
    background: "#00b1ff",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s ease",
  },
};

export default PricingPage;
