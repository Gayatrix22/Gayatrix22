import React, { useState } from "react";
import { NavLink } from "react-router-dom";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header-container">
      <style>
        {`
          /* BASE HEADER */
          .header-container {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 15px 40px;
            background: #1b1b1b;
            color: white;
            width: 100%;
            box-sizing: border-box;
            position: sticky;
            top: 0;
            z-index: 1000;
          }

          /* NAV LINKS */
          .nav-links {
            display: flex;
            gap: 20px;
          }

          .nav-links a {
            color: white;
            text-decoration: none;
            transition: 0.3s ease;
          }

          /* HAMBURGER (Hidden by default) */
          .hamburger {
            display: none;
            font-size: 32px;
            cursor: pointer;
            user-select: none;
          }

          /* MOBILE RESPONSIVE */
          @media (max-width: 768px) {
            .nav-links {
              position: absolute;
              top: 85px;
              right: 0;
              width: 230px;
              background: #1b1b1b;
              flex-direction: column;
              padding: 20px;
              display: none;
              border-left: 2px solid #333;
              border-bottom: 2px solid #333;
            }

            .nav-links.open {
              display: flex;
            }

            .hamburger {
              display: block;
            }
          }
        `}
      </style>

      {/* LEFT — LOGO + TEXT */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <img
          src="/logo.png"
          alt="Company Logo"
          style={{ width: "70px", height: "70px", objectFit: "contain" }}
        />
        <h2 style={{ margin: 0 }}>Computer Solution</h2>
      </div>

      {/* HAMBURGER BUTTON */}
      <div className="hamburger" onClick={() => setOpen(!open)}>☰</div>

      {/* RIGHT — NAVIGATION */}
      <nav className={`nav-links ${open ? "open" : ""}`}>
        {[
          { to: "/", label: "Home" },
          { to: "/about", label: "About" },
          { to: "/service", label: "Service" },
          { to: "/pricing", label: "Pricing" },
          { to: "/blog", label: "Blog" },
          { to: "/contact", label: "Contact" },
       
          
        ].map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            style={({ isActive }) => ({
              color: isActive ? "#fff" : "white",
              fontWeight: isActive ? "bold" : "normal",
              paddingBottom: "4px",
              textDecoration: "none",
              transition: "0.3s",
            })}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Header;
