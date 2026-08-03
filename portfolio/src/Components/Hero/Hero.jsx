import { motion } from "framer-motion";
import { Link } from "react-scroll";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";
import profile from "../../assets/images/profile.png";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="hero-greeting"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            Hello, I'm
          </motion.span>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Mariam Tarek <span className="gradient-text">Abdelmonem</span>
          </motion.h1>

          <motion.h2
            className="hero-subtitle"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Front-End Developer
          </motion.h2>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            A Front-End Developer with practical experience in React.js,
            JavaScript, and modern web development. Skilled in building
            responsive user interfaces, integrating REST APIs, and collaborating
            within full-stack development teams. Worked as a freelance developer
            on Smart Pharmacy and contributed to QalifAi, a graduation project
            focused on quality assurance for higher education institutions.
            Passionate about developing scalable, user-friendly, and
            high-quality web applications.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <Link
              to="projects"
              smooth={true}
              duration={500}
              offset={-70}
              className="btn btn-primary hero-btn"
            >
              View Projects <FaArrowRight className="btn-icon-right" />
            </Link>

            <a
              href="/Mariam-Tarek-Frontend-Developer (2).pdf"
              download="Mariam-Tarek-Frontend-Developer (2).pdf"
              className="btn btn-secondary hero-btn"
            >
              <FaDownload /> Download CV
            </a>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <a
              href="https://github.com/mariemtarek1"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label="GitHub Profile"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/mariam-tarek-752044279/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:mtarekabdelmonem@gmail.com"
              className="social-icon"
              aria-label="Send Email"
            >
              <FaEnvelope />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="profile-glow"></div>
          <div className="profile-frame">
            <img src={profile} alt="Mariam Tarek" className="profile-img" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
