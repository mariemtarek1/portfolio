import { motion } from "framer-motion";
import { FaReact, FaJs, FaHtml5, FaCss3Alt, FaBootstrap, FaGitAlt, FaGithub, FaServer, FaLaptopCode } from "react-icons/fa";
import "./Skills.css";

const skillsData = [
  { name: "React.js", category: "Library", icon: <FaReact />, description: "Component-based architecture, React hooks, state management, and declarative UIs.", level: "Advanced" },
  { name: "JavaScript", category: "Language", icon: <FaJs />, description: "ES6+ syntax, asynchronous programming, JSON parsing, and DOM manipulation.", level: "Advanced" },
  { name: "HTML5", category: "Structure", icon: <FaHtml5 />, description: "Semantic layouts, page organization, web standards, and SEO integration.", level: "Expert" },
  { name: "CSS3", category: "Styling", icon: <FaCss3Alt />, description: "Flexbox, Grid systems, CSS custom properties, and smooth web keyframes.", level: "Expert" },
  { name: "Responsive Design", category: "Concept", icon: <FaLaptopCode />, description: "Mobile-first frameworks, multi-breakpoint media queries, and fluid assets.", level: "Expert" },
  { name: "Bootstrap", category: "Framework", icon: <FaBootstrap />, description: "Responsive grid grids, default styles, rapid component mockup capabilities.", level: "Advanced" },
  { name: "REST APIs", category: "Integration", icon: <FaServer />, description: "Request fetching, async-await loops, request parsing, and error-handling.", level: "Advanced" },
  { name: "Git", category: "Version Control", icon: <FaGitAlt />, description: "Revision control, staged commits, local caching, and merge trees.", level: "Advanced" },
  { name: "GitHub", category: "Collaboration", icon: <FaGithub />, description: "Repository hosting, PR code reviews, branch synchronization, and issues.", level: "Advanced" }
];

function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="section-title">
          <span>My Capabilities</span>
          <h2>Core Technologies</h2>
        </div>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillsData.map((skill, index) => (
            <motion.div
              key={index}
              className="skill-card glass-card"
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <div className="skill-header">
                <div className="skill-icon-wrapper">{skill.icon}</div>
                <span className="skill-level">{skill.level}</span>
              </div>
              <div className="skill-body">
                <span className="skill-category">{skill.category}</span>
                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-desc">{skill.description}</p>
              </div>
              <div className="skill-card-glow"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
