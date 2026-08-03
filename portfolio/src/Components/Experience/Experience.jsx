import { motion } from "framer-motion";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import "./Experience.css";

const experienceData = [
  {
    title: "Freelance Front-End Developer",
    company: "Smart Pharmacy System",
    location: "Remote",
    duration: "2026",
    details: [
      "Developed responsive and user-friendly web interfaces using React.js.",
      "Integrated frontend components with backend APIs and services.",
      "Built reusable UI components to improve maintainability and scalability.",
      "Collaborated with project requirements and implemented new features.",
      "Improved application responsiveness and user experience across different devices.",
      "Used Git and GitHub for version control and project collaboration."
    ],
    icon: <FaBriefcase />,
    type: "work"
  },
  {
    title: "ITI Full-Stack Web Development Trainee",
    company: "Information Technology Institute (ITI)",
    location: "Egypt",
    duration: "2025",
    details: [
      "Participated in frontend development and backend integration.",
      "Collaborated on implementing application features and user interfaces.",
      "Acquired comprehensive training in modern React systems, Bootstrap frameworks, and API consumption workflows."
    ],
    icon: <FaGraduationCap />,
    type: "training"
  }
];

function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <div className="section-title">
          <span>My Career Path</span>
          <h2>Experience</h2>
        </div>

        <div className="timeline">
          <div className="timeline-line" aria-hidden="true"></div>

          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="timeline-icon-wrapper" aria-hidden="true">
                <div className="timeline-icon">{exp.icon}</div>
              </div>

              <div className="timeline-content glass-card">
                <span className="timeline-duration">{exp.duration}</span>
                <h3 className="timeline-title">{exp.title}</h3>
                <h4 className="timeline-company">
                  {exp.company} • <span className="timeline-location">{exp.location}</span>
                </h4>
                <ul className="timeline-details">
                  {exp.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
