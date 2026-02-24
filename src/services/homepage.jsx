import React, { useState } from "react";
import emailjs from "emailjs-com"; // For ContactPage form

/* ============================================================
   CONTACT PAGE COMPONENT
   ============================================================ */
function ContactPage() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const name = document.querySelector("#name");
    const email = document.querySelector("#email");
    const subject = document.querySelector("#subject");
    const message = document.querySelector("#message");

    let valid = true;

    const markError = (field) => {
      field.classList.add("error-shake");
      field.style.borderColor = "red";
      setTimeout(() => field.classList.remove("error-shake"), 500);
      valid = false;
    };

    [name, email, subject, message].forEach((f) => {
      f.style.borderColor = "#30363d";
    });

    if (name.value.trim().length < 3) markError(name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) markError(email);
    if (subject.value.trim().length < 3) markError(subject);
    if (message.value.trim().length < 10) markError(message);

    if (valid) {
      emailjs
        .send(
          "YOUR_SERVICE_ID",
          "YOUR_TEMPLATE_ID",
          {
            from_name: name.value,
            from_email: email.value,
            subject: subject.value,
            message: message.value,
          },
          "YOUR_PUBLIC_KEY"
        )
        .then(() => {
          alert("Message sent successfully!");
          e.target.reset();
        })
        .catch(() => {
          alert("Failed to send message. Please try again.");
        });
    }
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #fff;
        }

        @keyframes fadeSlide {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes floatBox {
          0% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0); }
        }

        @keyframes shake {
          0% { transform: translateX(0px); }
          25% { transform: translateX(-6px); }
          50% { transform: translateX(6px); }
          75% { transform: translateX(-6px); }
          100% { transform: translateX(0px); }
        }

        .error-shake {
          animation: shake 0.3s ease;
        }

        .contact-container {
          display: flex;
          justify-content: center;
          padding: 20px 20px;
          gap: 40px;
          animation: fadeSlide 0.8s ease-out;
        }

        .form-box,
        .info-box {
          background: #294770;
          padding: 30px;
          border-radius: 16px;
          width: fit-content;
          height: fit-content;
          box-shadow: 0 8px 30px rgba(59, 56, 56, 0.3);
          color: #fff;
          min-width: 260px;
          animation: fadeSlide 1s ease-out, floatBox 4s ease-in-out infinite;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .form-box:hover,
        .info-box:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
        }

        .form-box h2 {
          margin-bottom: 10px;
          font-size: 28px;
        }

        .form-box p {
          color: #9ba1a6;
          margin-bottom: 25px;
        }

        label {
          display: block;
          margin-bottom: 6px;
          font-weight: bold;
          color: #d0d7de;
        }

        input, textarea {
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
          padding: 14px;
          margin-bottom: 18px;
          background: #0d1117;
          border: 1px solid #30363d;
          border-radius: 8px;
          color: white;
          font-size: 15px;
          transition: all 0.3s ease;
        }

        input:hover, textarea:hover {
          border-color: #58a6ff;
          box-shadow: 0 0 10px rgba(88, 166, 255, 0.3);
        }

        input:focus, textarea:focus {
          border-color: #58a6ff;
          outline: none;
          transform: scale(1.02);
        }

        button {
          width: 100%;
          padding: 14px;
          background: #238636;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
          font-weight: bold;
          transition: all 0.25s ease;
        }

        button:hover {
          background: #2ea043;
          transform: scale(1.04);
          box-shadow: 0 6px 16px rgba(46, 160, 67, 0.4);
        }

        .info-title {
          font-size: 26px;
          margin-bottom: 5px;
        }

        .info-box p {
          margin: 12px 0;
          font-size: 16px;
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .info-box p:hover {
          color: #58a6ff;
          transform: translateX(4px);
        }

        @media (max-width: 992px) {
          .contact-container {
            flex-direction: column;
            align-items: center;
            gap: 20px;
          }

          .form-box, .info-box {
            width: 100%;
            max-width: 500px;
          }
        }
      `}</style>

      <div className="contact-container">
        <div className="form-box">
          <h2>Submit Your Requirements</h2>
          <p>We'd love to hear from you! Please fill out the form below.</p>

          <form onSubmit={handleSubmit}>
            <label>Your Name</label>
            <input id="name" type="text" placeholder="Enter your name" />

            <label>Your Email</label>
            <input id="email" type="email" placeholder="Enter your email" />

            <label>Subject</label>
            <input id="subject" type="text" placeholder="Enter subject" />

            <label>Your Message</label>
            <textarea id="message" placeholder="Write your message here..."></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>

        <div className="info-box">
          <h2 className="info-title">Contact Us</h2>
          <p>We'd love to hear from you. Reach out anytime!</p>
          <hr style={{ borderColor: "#30363d", marginBottom: "20px" }} />

          <p>👤 <span>Name:</span> My IT Company</p>
          <p>✉️ <span>Email:</span> support@myitcompany.com</p>
          <p>📞 <span>Call Us:</span> +1 234 567 890</p>
          <p>💬 <span>WhatsApp:</span> +1 555 444 3333</p>
        </div>
      </div>
    </>
  );
}

/* ============================================================
   HOME PAGE WITH ICON LINKS ADDED
   ============================================================ */

function HomePage() {
  const [showForm, setShowForm] = useState(false);

  const techStack = [
    { name: "Laravel", icon: "🔥", link: "https://laravel.com" },
    { name: "PHP", icon: "🐘", link: "https://www.php.net" },
    { name: "React.js", icon: "⚛️", link: "https://react.dev" },
    { name: "JavaScript", icon: "🟨", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "Python", icon: "🐍", link: "https://www.python.org" },
    { name: "MongoDB", icon: "🍃", link: "https://www.mongodb.com" },
    { name: ".NET", icon: "💠", link: "https://dotnet.microsoft.com" },
    { name: "HTML5", icon: "📄", link: "https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5" },
    { name: "SQL", icon: "🗄️", link: "https://www.mysql.com" },
    { name: "Java", icon: "☕", link: "https://www.java.com" },
    { name: "Node.js", icon: "🟩", link: "https://nodejs.org" },
    { name: "Artificial Intelligence", icon: "🤖", link: "https://en.wikipedia.org/wiki/Artificial_intelligence" }
  ];

  return (
    <div style={styles.container}>

      {/* POPUP FORM */}
      {showForm && (
        <div style={styles.overlay}>
          <div style={styles.popup}>
            <h2 style={{ marginBottom: "15px" }}>Get Started</h2>

            <input type="text" placeholder="Your Name" style={styles.input} />
            <input type="email" placeholder="Your Email" style={styles.input} />
            <textarea placeholder="Your Message" style={styles.textarea}></textarea>

            <button style={styles.submitButton}>Submit</button>
            <button style={styles.closeButton} onClick={() => setShowForm(false)}>Close</button>
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes fadeInUp {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      {/* HERO */}
      <div style={styles.content}>
        <h1 style={styles.title}>Welcome to Computer Solution</h1>
        <p style={styles.subtitle}>We build modern apps, websites, and digital solutions.</p>

        <button
          style={styles.button}
          onClick={() => (window.location.href = "/contact")}
        >
          Get Started
        </button>
      </div>

      {/* TECHNOLOGIES */}
      <div style={styles.techContainer}>
        <h2 style={styles.techHeading}>Our Technologies</h2>
        <div style={styles.grid}>
          {techStack.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.link}
            >
              <div style={styles.card}>
                <span style={styles.icon}>{item.icon}</span>
                <p style={styles.cardTitle}>{item.name}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <div style={{ padding: "40px", fontFamily: "Arial, sans-serif", marginTop: "60px" }}>
        
        <section style={{ textAlign: "center", marginBottom: "40px" }}>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>Our Services</h1>
          <p style={{ color: "#555" }}>We provide high quality digital solutions to grow your business.</p>
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "25px",
          }}
        >
          {[
            { icon: "🧠", title: "Web Development", desc: "Fast, responsive and modern websites built with React.js." },
            { icon: "📱", title: "Mobile App Development", desc: "High-performance mobile apps using React Native." },
            { icon: "🎨", title: "UI/UX Design", desc: "Beautiful and user-friendly interface designs." },
            { icon: "⚙️", title: "Backend & API", desc: "Secure backend systems with database integration." }
          ].map((service, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ddd",
                padding: "20px",
                textAlign: "center",
                borderRadius: "8px",
                background: "#fff",
                boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "12px" }}>{service.icon}</div>
              <h3 style={{ marginBottom: "10px" }}>{service.title}</h3>
              <p style={{ color: "#666" }}>{service.desc}</p>

              <button
                style={{
                  marginTop: "15px",
                  padding: "8px 14px",
                  background: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Learn More
              </button>
            </div>
          ))}
        </section>
      </div>

      <section style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>Contact Us</h1>
      </section>

      <div style={{ marginTop: "80px", marginBottom: "50px" }}>
        <ContactPage />
      </div>

    </div>
  );
}

/* ==================== STYLES ==================== */
const styles = {
  container: {
    minHeight: "100vh",
    width: "100%",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
  },

  content: {
    textAlign: "center",
    paddingTop: "120px",
    animation: "fadeInUp 1.5s ease",
    color: "#000",
  },

  title: {
    fontSize: "3rem",
    color: "#000",
  },

  subtitle: {
    fontSize: "1.3rem",
    marginBottom: "20px",
    color: "#333",
  },

  button: {
    padding: "20px 20px",
    background: "#000",
    border: "none",
    color: "#fff",
    borderRadius: "8px",
    cursor: "pointer",
    width: "150px",
  },

  techContainer: {
    marginTop: "300px",
    textAlign: "center",
    color: "#000",
  },

  techHeading: {
    fontSize: "2.5rem",
    marginBottom: "20px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "25px",
    maxWidth: "900px",
    margin: "0 auto",
  },

  link: {
    textDecoration: "none",
  },

  card: {
    background: "rgba(0,0,0,0.05)",
    padding: "20px",
    borderRadius: "12px",
    color: "#000",
    cursor: "pointer",
  },

  icon: { fontSize: "40px" },

  cardTitle: { fontSize: "1.1rem", marginTop: "8px", fontWeight: "bold" },

  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },

  popup: {
    background: "#fff",
    padding: "25px",
    borderRadius: "10px",
    width: "350px",
    display: "flex",
    flexDirection: "column",
  },

  input: {
    padding: "10px",
    marginBottom: "12px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },

  textarea: {
    padding: "10px",
    height: "90px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    marginBottom: "12px",
  },

  submitButton: {
    background: "#28a745",
    padding: "10px",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginBottom: "10px",
  },

  closeButton: {
    background: "#dc3545",
    padding: "10px",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default HomePage;
