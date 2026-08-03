import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheckCircle,
} from "react-icons/fa";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required.";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid.";
    }
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required.";
    if (!formData.message.trim()) tempErrors.message = "Message is required.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
      }, 1200);
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-title">
          <span>Get In Touch</span>
          <h2>Contact Me</h2>
        </div>

        <div className="contact-grid">
          {/* Card Info List */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h3>Let's Connect</h3>
            <p className="contact-subtitle">
              Have an exciting project idea, a job opportunity, or just want to
              chat? Drop me a message, and I'll get back to you as soon as
              possible!
            </p>

            <div className="contact-details-list">
              <a
                href="mailto:mtarekabdelmonem@gmail.com"
                className="contact-detail-card glass-card"
              >
                <div className="contact-detail-icon">
                  <FaEnvelope />
                </div>
                <div className="contact-detail-text">
                  <span className="contact-detail-label">Email</span>
                  <span className="contact-detail-value">
                    mtarekabdelmonem@gmail.com
                  </span>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/mariam-tarek-752044279/"
                target="_blank"
                rel="noreferrer"
                className="contact-detail-card glass-card"
              >
                <div className="contact-detail-icon">
                  <FaLinkedin />
                </div>
                <div className="contact-detail-text">
                  <span className="contact-detail-label">LinkedIn</span>
                  <span className="contact-detail-value">
                    linkedin.com/in/mariamtarek
                  </span>
                </div>
              </a>

              <a
                href="https://github.com/mariemtarek1"
                target="_blank"
                rel="noreferrer"
                className="contact-detail-card glass-card"
              >
                <div className="contact-detail-icon">
                  <FaGithub />
                </div>
                <div className="contact-detail-text">
                  <span className="contact-detail-label">GitHub</span>
                  <span className="contact-detail-value">
                    github.com/mtarekabdelmonem
                  </span>
                </div>
              </a>

              <div className="contact-detail-card glass-card">
                <div className="contact-detail-icon">
                  <FaMapMarkerAlt />
                </div>
                <div className="contact-detail-text">
                  <span className="contact-detail-label">Location</span>
                  <span className="contact-detail-value">Mansoura, Egypt</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Interactive Grid */}
          <motion.div
            className="contact-form-container glass-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="form-group-row">
                    <div className="form-group">
                      <label htmlFor="name">Your Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={errors.name ? "error" : ""}
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <span className="error-text">{errors.name}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Your Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? "error" : ""}
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <span className="error-text">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={errors.subject ? "error" : ""}
                      placeholder="Project Proposal"
                    />
                    {errors.subject && (
                      <span className="error-text">{errors.subject}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      className={errors.message ? "error" : ""}
                      placeholder="Hi Mariam, I'd like to discuss a project..."
                    ></textarea>
                    {errors.message && (
                      <span className="error-text">{errors.message}</span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message <FaPaperPlane />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-message"
                  className="success-message-container"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", duration: 0.5 }}
                >
                  <div className="success-icon" aria-hidden="true">
                    <FaCheckCircle />
                  </div>
                  <h3>Message Sent!</h3>
                  <p>
                    Thank you for reaching out. Your message has been sent
                    successfully. I will review it and get back to you shortly.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="btn btn-secondary success-back-btn"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
