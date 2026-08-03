import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes, FaDownload } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { to: "home", label: "Home" },
    { to: "about", label: "About" },
    { to: "skills", label: "Skills" },
    { to: "projects", label: "Projects" },
    { to: "experience", label: "Experience" },
    { to: "contact", label: "Contact" },
  ];

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar-container container">
        <Link
          to="home"
          smooth={true}
          duration={500}
          className="logo"
          onClick={closeMobileMenu}
        >
          Mariam Tarek<span className="logo-dot">.</span>
        </Link>

        {/* Desktop Links */}
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                activeClass="active"
                className="nav-link"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <a
            href="/Mariam-Tarek-Frontend-Developer (2).pdf"
            className="btn btn-secondary nav-cv-btn"
            target="_blank"
            rel="noreferrer"
            download
          >
            <FaDownload /> CV
          </a>

          {/* Toggle button */}
          <button
            className="mobile-menu-btn"
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Links Overlay */}
      <div
        className={`mobile-menu-overlay ${isMobileMenuOpen ? "open" : ""}`}
        onClick={closeMobileMenu}
      >
        <ul className="mobile-nav-links" onClick={(e) => e.stopPropagation()}>
          {navLinks.map((link) => (
            <li key={link.to} className="mobile-nav-item">
              <Link
                to={link.to}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                activeClass="active"
                className="mobile-nav-link"
                onClick={closeMobileMenu}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="mobile-nav-item" style={{ width: "100%" }}>
            <a
              href="/Mariam-Tarek-Frontend-Developer (2).pdf"
              download="Mariam-Tarek-Frontend-Developer (2).pdf"
              className="btn btn-secondary hero-btn"
            >
              <FaDownload /> Download CV
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
