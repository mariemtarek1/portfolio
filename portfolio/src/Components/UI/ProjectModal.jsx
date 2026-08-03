import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaTimes } from "react-icons/fa";
import "./ProjectModal.css";

function ProjectModal({ isOpen, onClose, project }) {
  // Prevent background scrolling when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay" onClick={onClose}>
          <motion.div
            className="modal-content glass-card"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
          >
            <button className="modal-close" onClick={onClose} aria-label="Close Modal">
              <FaTimes />
            </button>

            <div className="modal-body">
              <div className="modal-image-container">
                <img src={project.image} alt={project.title} className="modal-image" />
                <div className="modal-image-overlay"></div>
              </div>

              <div className="modal-details">
                <span className="modal-tag">{project.featured ? "Graduation Project / Featured" : "Project Details"}</span>
                <h2 className="modal-title">{project.title}</h2>
                
                <div className="modal-section">
                  <h3>Project Overview</h3>
                  <p>{project.longDescription || project.description}</p>
                </div>

                <div className="modal-grid">
                  <div className="modal-section">
                    <h3>My Role</h3>
                    <p>{project.role}</p>
                  </div>
                  <div className="modal-section">
                    <h3>Challenges & Solutions</h3>
                    <p>{project.challenges}</p>
                  </div>
                </div>

                <div className="modal-section">
                  <h3>Technologies & Frameworks</h3>
                  <div className="modal-tech-list">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="tech-badge">{t}</span>
                    ))}
                  </div>
                </div>

                <div className="modal-actions">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                      <FaGithub /> View Source
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;
