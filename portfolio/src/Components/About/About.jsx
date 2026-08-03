import { useState } from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaCertificate, FaLanguage } from "react-icons/fa";
import "./About.css";

function About() {
  const [activeTab, setActiveTab] = useState("education");

  const tabContents = {
    education: [
      {
        title: "Bachelor of Computer and Information Sciences",
        institution: "Mansoura University",
        location: "Mansoura, Egypt",
        duration: "2022 - 2026",
        details: "Information Technology Department • Grade: Excellent",
        icon: <FaGraduationCap />,
      },
    ],
    certifications: [
      {
        title: "ITI Full-Stack Web Development Training",
        institution: "Information Technology Institute (ITI)",
        duration: "2025",
        details: "Intensive practical training focusing on modern React architectures, state management, and backend integration.",
        icon: <FaCertificate />,
      },
      {
        title: "HR Management Certificate",
        institution: "Mansoura University",
        duration: "2024",
        details: "Competency training on leadership, professional communication, and project coordination skills.",
        icon: <FaCertificate />,
      },
    ],
    languages: [
      {
        title: "Arabic",
        level: "Native Speaker",
        details: "Native fluency in written and spoken technical communication.",
        icon: <FaLanguage />,
      },
      {
        title: "English",
        level: "Good",
        details: "Good reading, writing, and professional technical discussion capabilities.",
        icon: <FaLanguage />,
      },
    ],
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-title">
          <span>Get To Know Me</span>
          <h2>About Me</h2>
        </div>

        <div className="about-grid">
          <motion.div
            className="about-info glass-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h3>Professional Profile</h3>
            <p className="about-bio">
              I am a Front-End Developer with practical experience building responsive web interfaces, structuring component-based systems, and integrating REST APIs. With an academic background in Information Technology and hands-on experience in full-stack frameworks, I focus on delivering scalable, developer-friendly code and pixel-perfect UX designs.
            </p>
            
            <div className="about-objective-box">
              <span className="objective-title">Career Objective</span>
              <p className="about-objective">
                To secure a challenging Front-End Developer position within a collaborative, growth-oriented environment where I can apply my React.js skills, optimize web architectures, and build modern digital systems.
              </p>
            </div>

            <div className="about-summary-stats">
              <div className="stat-item">
                <span className="stat-num">Excellent</span>
                <span className="stat-label">Academic GPA Grade</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">React.js</span>
                <span className="stat-label">Core Specialization</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-details"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="tab-buttons">
              <button
                className={`tab-btn ${activeTab === "education" ? "active" : ""}`}
                onClick={() => setActiveTab("education")}
              >
                <FaGraduationCap /> Education
              </button>
              <button
                className={`tab-btn ${activeTab === "certifications" ? "active" : ""}`}
                onClick={() => setActiveTab("certifications")}
              >
                <FaCertificate /> Certifications
              </button>
              <button
                className={`tab-btn ${activeTab === "languages" ? "active" : ""}`}
                onClick={() => setActiveTab("languages")}
              >
                <FaLanguage /> Languages
              </button>
            </div>

            <motion.div
              className="tab-content"
              key={activeTab}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {tabContents[activeTab].map((item, index) => (
                <motion.div key={index} className="detail-item glass-card" variants={itemVariants}>
                  <div className="detail-icon">{item.icon}</div>
                  <div className="detail-info">
                    <span className="detail-duration">{item.duration}</span>
                    <h4 className="detail-title">{item.title}</h4>
                    <h5 className="detail-sub">
                      {item.institution} {item.location && `• ${item.location}`}
                    </h5>
                    <p className="detail-desc">{item.details}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
