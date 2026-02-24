import React from "react";

const services = [
  { icon: "🧠", title: "Web Development", desc: "Fast, responsive and modern websites built with React.js." },
  { icon: "📱", title: "Mobile App Development", desc: "High-performance mobile apps using React Native." },
  { icon: "🎨", title: "UI/UX Design", desc: "Beautiful and user-friendly interface designs." },
  { icon: "⚙️", title: "Backend & API", desc: "Secure backend systems with database integration." }
];

function ServicePage() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>

      {/* 🌟 Animation & Hover Styles Added */}
      <style>{`
        /* FADE-IN FOR SECTION */
        section {
          animation: fadeIn 1s ease-in-out;
        }

        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        /* CARD HOVER */
        .service-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .service-card:hover {
          transform: translateY(-10px) scale(1.03);
          box-shadow: 0 10px 20px rgba(0,0,0,0.2) !important;
        }

        /* BUTTON HOVER */
        .service-btn {
          transition: background 0.3s ease, transform 0.2s ease;
        }
        .service-btn:hover {
          transform: scale(1.05);
          background: #0056c7 !important;
        }

        /* GREEN CTA BUTTON */
        .cta-btn:hover {
          transform: scale(1.05);
          background: #1e7e34 !important;
        }
      `}</style>

      {/* Hero Section */}
      <section style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>Our Services</h1>
        <p style={{ color: "#555" }}>
          We provide high quality digital solutions to grow your business.
        </p>
      </section>

      {/* Services Grid */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "25px",
        }}
      >
        {services.map((service, index) => (
          <div
            key={index}
            className="service-card"  // <-- ADDED ONLY A CLASS
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              textAlign: "center",
              borderRadius: "8px",
              background: "#fff",
              boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)"
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "12px" }}>
              {service.icon}
            </div>
            <h3 style={{ marginBottom: "10px" }}>{service.title}</h3>
            <p style={{ color: "#666" }}>{service.desc}</p>

            <button
              className="service-btn"  // <-- ADDED ONLY A CLASS
              style={{
                marginTop: "15px",
                padding: "8px 14px",
                background: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Learn More
            </button>
          </div>
        ))}
      </section>

      {/* Call To Action */}
      <section style={{ textAlign: "center", marginTop: "60px" }}>
        <h2 style={{ fontSize: "1.8rem", marginBottom: "15px" }}>
          Ready to start your project?
        </h2>
        <button
          className="cta-btn"   // <-- ADDED ONLY A CLASS
          style={{
            padding: "10px 20px",
            background: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "5px",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          Contact Us
        </button>
      </section>

    </div>
  );
}

export default ServicePage;
