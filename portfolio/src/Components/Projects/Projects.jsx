import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaInfoCircle } from "react-icons/fa";
import ProjectModal from "../UI/ProjectModal";
import qualifaiImg from "../../assets/images/qualifai.png";
import topicoImg from "../../assets/images/topico.png";
import nouvilImg from "../../assets/images/nouvil.png";
import moviesImg from "../../assets/images/movies.png";
import "./Projects.css";

const projectsData = [
  {
    title: "QualifAI (Graduation Project)",
    description:
      "A quality assurance management platform for higher education institutions, featuring responsive analytics dashboards and audit progress trackers.",
    longDescription:
      "QualifAI is a custom enterprise quality assurance platform built for higher education institutions to manage accreditation workflows, evaluate KPI progress, and coordinate compliance audits. The front-end features a component-based dashboard interface integrating responsive charts, data metrics representation, and multi-tier user role navigations.",
    tech: ["React.js", "REST APIs", "CSS3", "Recharts", "Framer Motion"],
    role: "Front-End Developer",
    challenges:
      "Building responsive dynamic charts representing deep hierarchical educational QA criteria; managing complex client state synchronization across deep dashboard pages; and ensuring smooth RTL Arabic layouts.",
    github: "https://github.com/mariemtarek1/QualifAi",
    image: qualifaiImg,
    featured: true,
  },
  {
    title: "Topico - Electronics E-Commerce",
    description:
      "A highly responsive e-commerce web platform featuring dynamic product listing, category filtering, and shopping cart functions.",
    longDescription:
      "Topico is an electronics e-commerce store implementing category-based product filtration, product previews, a dynamic shopping cart system, and persistent checkout listings.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "LocalStorage"],
    role: "Front-End Developer",
    challenges:
      "Implementing client-side category and keyword filters; managing the shopping cart state purely through LocalStorage without backend databases; and assuring UI fluidity across tablets and mobile viewports.",
    github: "https://github.com/mariemtarek1/E-Commerce",
    image: topicoImg,
    featured: false,
  },
  {
    title: "Nouvil - Scrolling Parallax Website",
    description:
      "An interactive scrolling website showcasing layered parallax layouts and smooth vector motion graphics.",
    longDescription:
      "Nouvil is a premium visual landing page utilizing multi-layered parallax scrolling, scroll-bound transitions, and high-performance SVG animations to create an immersive storytelling experience.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "Parallax.js"],
    role: "Front-End Developer",
    challenges:
      "Optimizing scrolling frame-rates to 60fps on mobile browsers; calculating dynamic element translations relative to scroll position without causing layout thrashing.",
    github: "https://github.com/mariemtarek1/scrolling_website1",
    image: nouvilImg,
    featured: false,
  },
  {
    title: "ITI Full-Stack Web Application",
    description:
      "A collaborative full-stack web application linking React state interfaces with Node.js backend endpoints.",
    longDescription:
      "Developed as a key milestone of the ITI Training, this full-stack portal features client-side routing, user account creation, data dashboard tables, and API communication synchronized directly with React hooks.",
    tech: ["React.js", "Bootstrap", "REST APIs", "Node.js", "MongoDB"],
    role: "Full-Stack Web Developer",
    challenges:
      "Structuring component-based schemas matching backend APIs; managing dynamic authorization tokens in request headers; and preventing React form state collisions.",
    github: "https://github.com/Mariom3343/SocialHub",
    image:
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><rect width='100%' height='100%' fill='%23111827'/><defs><linearGradient id='g1' x1='0%25' y1='0%25' x2='100%25' y2='100%25'><stop offset='0%25' stop-color='%236c63ff' stop-opacity='0.2'/><stop offset='100%25' stop-color='%2300c2ff' stop-opacity='0.2'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23g1)'/><circle cx='400' cy='220' r='75' stroke='%236c63ff' stroke-width='2' fill='none' opacity='0.3'/><circle cx='400' cy='220' r='45' stroke='%2300c2ff' stroke-width='2' fill='none' opacity='0.4'/><text x='50%25' y='75%25' fill='%2394a3b8' font-family='Poppins, sans-serif' font-size='22' text-anchor='middle' font-weight='600'>Full-Stack Portal Project</text></svg>",
    featured: false,
  },
  {
    title: "Movies Browsing Platform",
    description:
      "An asynchronous movie catalog portal pulling TMDB databases to process searches, page indexes, and bookmark states.",
    longDescription:
      "A responsive movie browsing library that queries live movie database APIs to show titles, ratings, search filters, detail models, and custom client-side favorites bookmarks.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "REST APIs"],
    role: "Front-End Developer",
    challenges:
      "Implementing debounced API fetch calls to prevent request overflows; designing dynamic movie card skeletons; and managing search pagination states.",
    github: "https://github.com/mariemtarek1/films-web",
    image: moviesImg,
    featured: false,
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const featuredProject = projectsData.find((p) => p.featured);
  const gridProjects = projectsData.filter((p) => !p.featured);

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="section-title">
          <span>My Portfolio</span>
          <h2>Featured Projects</h2>
        </div>

        {/* Featured Project Layout */}
        {featuredProject && (
          <motion.div
            className="featured-project-card glass-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="featured-image-wrapper">
              <img
                src={featuredProject.image}
                alt={featuredProject.title}
                className="featured-img"
              />
              <div className="featured-img-overlay"></div>
            </div>
            <div className="featured-details">
              <span className="featured-badge">
                Featured Graduation Project
              </span>
              <h3 className="featured-title">{featuredProject.title}</h3>
              <p className="featured-desc">{featuredProject.description}</p>

              <div className="project-tech-tags">
                {featuredProject.tech.map((tag, idx) => (
                  <span key={idx} className="tech-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={featuredProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary project-action-btn"
                >
                  <FaGithub /> GitHub
                </a>

                <button
                  onClick={() => handleOpenModal(featuredProject)}
                  className="btn btn-secondary project-details-btn"
                  aria-label={`View details of ${featuredProject.title}`}
                >
                  <FaInfoCircle /> Details
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Projects Grid Layout */}
        <div className="projects-grid">
          {gridProjects.map((project, index) => (
            <motion.div
              key={index}
              className="project-grid-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="project-card-image-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-card-img"
                />
                <div className="project-card-img-overlay"></div>
              </div>
              <div className="project-card-details">
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.description}</p>

                <div className="project-tech-tags">
                  {project.tech.map((tag, idx) => (
                    <span key={idx} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary project-action-btn"
                  >
                    <FaGithub />
                  </a>

                  <button
                    onClick={() => handleOpenModal(project)}
                    className="btn btn-secondary project-details-btn"
                    aria-label={`View details of ${project.title}`}
                  >
                    Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        project={selectedProject}
      />
    </section>
  );
}

export default Projects;
