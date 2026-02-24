import React from "react";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>

        {/* Logo + About Section - FIXED LEFT ALIGN */}
        <div style={styles.column}>
          <div style={styles.logoRow}>
            <img
              src="/logo.png"
              alt="Company Logo"
              style={styles.logo}
            />
            <h3 style={styles.title}>Computer Solution</h3>
          </div>

          <p style={styles.text}>
            We deliver innovative IT solutions, cloud services, 
            and business automation to help your company grow.
          </p>
        </div>

        {/* Quick Links */}
        <div style={styles.column}>
          <h3 style={styles.title}>Quick Links</h3>
          <a style={styles.link} href="/">Home</a>
          <a style={styles.link} href="/about">About</a>
          <a style={styles.link} href="/service">Service</a>
          <a style={styles.link} href="/pricing">Pricing</a>
          <a style={styles.link} href="/blog">Blog</a>
          <a style={styles.link} href="/contact">Contact</a>
        </div>

        {/* Contact Section */}
        <div style={styles.column}>
          <h3 style={styles.title}>Contact Us</h3>

          <p style={styles.text}>📞 +1 234 567 890</p>
          <p style={styles.text}>📧 support@computersolution.com</p>
          <p style={styles.text}>📍 Silicon Valley, CA</p>
        </div>

      </div>

      <div style={styles.bottom}>
        © 2026 Computer Solution — All Rights Reserved
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#060A14",
    color: "#fff",
    padding: "50px 20px 0",
    marginTop: 50,
  },
  container: {
    maxWidth: 1200,
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 40,
    paddingBottom: 40,
  },
  column: {
    flex: "1 1 250px",
  },

  /* LOGO + TEXT INLINE FIX */
  logoRow: {
    display: "flex",
    alignItems: "center",
    gap: 15,
    marginBottom: 15,
  },
  logo: {
    width: 60,
    height: "auto",
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  text: {
    color: "#ddd",
    margin: "6px 0",
    lineHeight: 1.5,
    maxWidth: 350,
  },
  link: {
    display: "block",
    color: "#ddd",
    margin: "6px 0",
    textDecoration: "none",
    fontSize: 15,
  },
  bottom: {
    textAlign: "center",
    borderTop: "1px solid #333",
    padding: "15px 0",
    marginTop: 20,
    fontSize: 14,
    color: "#aaa",
  },
};
