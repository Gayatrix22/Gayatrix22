import React from "react";

export default function AboutPage() {
  return (
    <div style={styles.wrapper}>
      {/* HERO SECTION */}
      <section style={styles.hero}>
        <h1 style={styles.title}>About Our Company</h1>
        <p style={styles.subtitle}>
          Empowering businesses with innovative IT solutions, modern technology,
          and world-class support.
        </p>
      </section>

      {/* WHO WE ARE */}
      <section style={styles.section}>
        <h2 style={styles.heading}>Who We Are</h2>
        <p style={styles.text}>
          We are a leading IT solutions company specializing in software
          development, cloud computing, AI integrations, automation, and digital
          transformation. With a commitment to operational excellence, we help
          companies adopt modern technology that boosts performance, efficiency,
          and scalability.
        </p>

        <p style={styles.text}>
          Our team consists of highly skilled developers, cloud specialists,
          cybersecurity experts, and creative problem-solvers who are passionate
          about delivering top-tier digital solutions.
        </p>
      </section>

      {/* OUR MISSION */}
      <section style={styles.sectionColored}>
        <h2 style={styles.heading}>Our Mission</h2>
        <p style={styles.textWhite}>
          To provide high-quality IT solutions that help businesses grow,
          innovate, and stay competitive in an ever-changing digital world.
        </p>
      </section>

      {/* OUR VALUES */}
      <section style={styles.section}>
        <h2 style={styles.heading}>Our Core Values</h2>

        <div style={styles.valuesGrid}>
          {values.map((item, index) => (
            <div key={index} style={styles.valueCard}>
              <h3 style={styles.valueTitle}>{item.title}</h3>
              <p style={styles.valueText}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OUR SERVICES */}
      <section style={styles.sectionColored}>
        <h2 style={styles.heading}>What We Do</h2>

        <div style={styles.servicesGrid}>
          {services.map((item, index) => (
            <div key={index} style={styles.serviceCard}>
              <h3 style={styles.serviceTitle}>{item.title}</h3>
              <p style={styles.serviceText}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM SECTION */}
      <section style={styles.section}>
        <h2 style={styles.heading}>Meet Our Team</h2>

        <div style={styles.teamGrid}>
          {team.map((member, index) => (
            <div key={index} style={styles.teamCard}>
              <img
                src={member.image}
                alt={member.name}
                style={styles.teamImage}
              />
              <h3 style={styles.teamName}>{member.name}</h3>
              <p style={styles.teamRole}>{member.role}</p>
              <p style={styles.teamBio}>{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <h2 style={styles.ctaHeading}>
          Ready to Transform Your Business with Technology?
        </h2>
        <p style={styles.ctaText}>Let’s build something great together.</p>

        <a href="/contact" style={styles.ctaButton}>
          Contact Us Today
        </a>
      </section>
    </div>
  );
}

//
// DATA
//

const values = [
  {
    title: "Innovation",
    desc: "We embrace modern technologies to deliver advanced, future-ready digital solutions.",
  },
  {
    title: "Quality",
    desc: "We focus on precision, performance, and excellence in every project we deliver.",
  },
  {
    title: "Integrity",
    desc: "Honesty, transparency, and professionalism guide everything we do.",
  },

  {
    title: "Customer-Centric",
    desc: "We believe in building long-lasting relationships with our clients.",
  },
];

const services = [
  {
    title: "Software Development",
    desc: "Custom websites, applications, AI tools, automation, and scalable backend systems.",
  },
  {
    title: "Cloud Services",
    desc: "Migration, deployment, optimization, and management of cloud infrastructure.",
  },
  {
    title: "Cybersecurity",
    desc: "Security audits, risk management, and enterprise-grade protection.",
  },
  {
    title: "IT Consulting",
    desc: "Expert guidance to help businesses embrace digital transformation.",
  },
];

const team = [
  {
    name: "John Carter",
    role: "CEO & Founder",
    image: "/team1.jpg",
    bio: "Visionary entrepreneur with 12+ years of experience in developing enterprise-grade software.",
  },
  {
    name: "Emily Johnson",
    role: "Lead Developer",
    image: "/team2.jpg",
    bio: "Full-stack developer specializing in React, Laravel, Node.js, and cloud integration.",
  },
  {
    name: "Michael Smith",
    role: "AI & Automation Engineer",
    image: "/team3.jpg",
    bio: "Expert in machine learning, automation systems, and intelligent business solutions.",
  },
];

//
// STYLES
//

const styles = {
  wrapper: {
    fontFamily: "Arial, sans-serif",
    lineHeight: 1.6,
    color: "#222",
  },

  hero: {
    background: "#0b0f19",
    padding: "80px 20px",
    textAlign: "center",
    color: "white",
  },

  title: {
    fontSize: "42px",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "18px",
    opacity: 0.8,
    maxWidth: "700px",
    margin: "0 auto",
  },

  section: {
    padding: "60px 20px",
    maxWidth: "1100px",
    margin: "0 auto",
  },

  sectionColored: {
    padding: "60px 20px",
    background: "#f5f5f5",
    maxWidth: "1100px",
    margin: "0 auto",
  },

  heading: {
    fontSize: "32px",
    marginBottom: "20px",
    textAlign: "center",
  },

  text: {
    fontSize: "18px",
    marginBottom: "20px",
    opacity: 0.9,
  },

  textWhite: {
    fontSize: "18px",
    marginBottom: "20px",
    opacity: 0.9,
    color: "#000",
    textAlign: "center",
  },

  valuesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px",
    marginTop: "30px",
  },

  valueCard: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },

  valueTitle: {
    fontSize: "22px",
    marginBottom: "10px",
    fontWeight: "bold",
  },

  valueText: {
    opacity: 0.8,
  },

  servicesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px",
    marginTop: "30px",
  },

  serviceCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },

  serviceTitle: {
    fontSize: "20px",
    marginBottom: "10px",
  },

  serviceText: {
    opacity: 0.8,
  },

  teamGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "30px",
    marginTop: "40px",
  },

  teamCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  },

  teamImage: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "15px",
  },

  teamName: {
    fontSize: "20px",
    fontWeight: "bold",
  },

  teamRole: {
    opacity: 0.6,
    marginBottom: "10px",
  },

  teamBio: {
    fontSize: "14px",
    opacity: 0.9,
  },

  ctaSection: {
    background: "#0b0f19",
    padding: "80px 20px",
    textAlign: "center",
    color: "#fff",
  },

  ctaHeading: {
    fontSize: "32px",
    marginBottom: "10px",
  },

  ctaText: {
    opacity: 0.8,
    marginBottom: "20px",
  },

  ctaButton: {
    background: "#ffffff",
    color: "#0b0f19",
    padding: "12px 28px",
    fontSize: "18px",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
    display: "inline-block",
  },
};
