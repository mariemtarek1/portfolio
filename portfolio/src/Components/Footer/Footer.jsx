import { Link } from "react-scroll";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container container">
        <div className="footer-top">
          <Link to="home" smooth={true} duration={500} className="footer-logo">
            Mariam Tarek<span className="logo-dot">.</span>
          </Link>
          <div className="footer-socials">
            <a
              href="https://github.com/mariemtarek1"
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/mariam-tarek-752044279/"
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:mtarekabdelmonem@gmail.com"
              className="footer-social-link"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="footer-divider" aria-hidden="true"></div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {currentYear} Mariam Tarek Abdelmonem. All rights reserved.
          </p>
          <div className="footer-links">
            <Link
              to="about"
              smooth={true}
              duration={500}
              offset={-70}
              className="footer-link"
            >
              About
            </Link>
            <Link
              to="projects"
              smooth={true}
              duration={500}
              offset={-70}
              className="footer-link"
            >
              Projects
            </Link>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-70}
              className="footer-link"
            >
              Contact
            </Link>
          </div>
          <Link
            to="home"
            smooth={true}
            duration={500}
            className="back-to-top"
            aria-label="Back to Top"
          >
            <FaArrowUp />
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
