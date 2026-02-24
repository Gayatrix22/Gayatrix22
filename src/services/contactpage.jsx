import emailjs from "emailjs-com"; // ✅ ADDED

export default function ContactPage() {

  // --- VALIDATION + EMAILJS LOGIC ---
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

    // RESET BORDER COLORS BEFORE CHECKING
    [name, email, subject, message].forEach((f) => {
      f.style.borderColor = "#30363d";
    });

    // --- VALIDATION RULES ---
    if (name.value.trim().length < 3) markError(name);       // Name must be 3 letters
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) markError(email);
    if (subject.value.trim().length < 3) markError(subject); // Subject must be 3 letters
    if (message.value.trim().length < 10) markError(message); // Message must be 10 letters

    // If all fields are valid → send mail
    if (valid) {
      emailjs.send(
        "YOUR_SERVICE_ID",     // <-- REPLACE
        "YOUR_TEMPLATE_ID",    // <-- REPLACE
        {
          from_name: name.value,
          from_email: email.value,
          subject: subject.value,
          message: message.value,
        },
        "YOUR_PUBLIC_KEY"       // <-- REPLACE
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
  // --- END VALIDATION + EMAILJS LOGIC ---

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

        button:active {
          transform: scale(0.98);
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

        .info-box p span {
          font-weight: bold;
        }

        @media (max-width: 992px) {
          .contact-container {
            flex-direction: column;
            align-items: center;
            gap: 20px;
          }

          .form-box,
          .info-box {
            width: 100%;
            max-width: 500px;
          }
        }

        @media (max-width: 600px) {
          .form-box h2, .info-title {
            font-size: 22px;
          }

          .form-box, .info-box {
            padding: 20px;
          }

          input, textarea {
            font-size: 14px;
          }

          button {
            padding: 12px;
            font-size: 15px;
          }

          .info-box p {
            font-size: 14px;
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
