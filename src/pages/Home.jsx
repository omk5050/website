import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaSmile,
  FaHeadset,
  FaCalendarAlt,
  FaBriefcase,
  FaCode,
  FaMobileAlt,
  FaShoppingCart,
  FaCloud,
  FaMicrochip,
  FaChartLine,
} from "react-icons/fa";
import ContactForm from "../components/ContactForm";
import { services } from "../data/siteContent";
import { useContactForm } from "../hooks/useContactForm";

import "../styles/Home.css";

const statsData = [
  { icon: <FaSmile aria-hidden="true" />, value: "100%", label: "Client Satisfaction" },
  { icon: <FaHeadset aria-hidden="true" />, value: "24/7", label: "Support Available" },
  { icon: <FaCalendarAlt aria-hidden="true" />, value: "6+", label: "Months Experience" },
  { icon: <FaBriefcase aria-hidden="true" />, value: "10+", label: "Projects Completed" },
];

const serviceIconMap = [FaCode, FaMobileAlt, FaShoppingCart, FaCloud, FaMicrochip, FaChartLine];

const Home = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const { formData, isSubmitting, submitState, handleChange, handleSubmit } = useContactForm();
  const MotionDiv = motion.div;
  const MotionButton = motion.button;

  return (
    <>
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-grid">
          <MotionDiv
            className="hero-content"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 60 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <p className="eyebrow">Fayzora Technologies</p>
            <h1>Building Digital Solutions That Feel Fast, Clear & Ready to Scale</h1>
            <p>
              We design and build modern web apps, mobile products, cloud systems,
              and growth-focused digital experiences for ambitious teams.
            </p>

            <div className="hero-buttons">
              <MotionButton
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                onClick={() => navigate("/contact")}
                className="hero-btn hero-btn-primary"
              >
                Start Your Project
              </MotionButton>

              <MotionButton
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                onClick={() => navigate("/portfolio")}
                className="hero-btn hero-btn-secondary"
              >
                Explore Our Work
              </MotionButton>
            </div>
          </MotionDiv>

          <aside className="hero-panel" aria-label="Fayzora highlights">
            <span>What We Deliver</span>
            <ul>
              <li>Responsive product design</li>
              <li>Scalable engineering systems</li>
              <li>Deployment, cloud & growth support</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-marquee">
          <div className="stats-track">
            <div className="stats-row">
              {statsData.map((item, index) => (
                <div className="stat-card" key={index}>
                  <span className="stat-icon">{item.icon}</span>
                  <div>
                    <h3>{item.value}</h3>
                    <p>{item.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="stats-row">
              {statsData.map((item, index) => (
                <div className="stat-card" key={`dup-${index}`}>
                  <span className="stat-icon">{item.icon}</span>
                  <div>
                    <h3>{item.value}</h3>
                    <p>{item.label}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="services-header">
          <h2>Our Services</h2>
          <p>What we offer to help your business grow</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = serviceIconMap[index];

            return (
              <div className="service-card" key={service.title}>
                <div className="service-icon">
                  <Icon aria-hidden="true" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="home-contact-main">
        <div className="home-contact-wrapper">
          <div className="home-contact-intro">
            <p className="eyebrow">Let&apos;s build together</p>
            <h2>Start with a quick conversation about your product, timeline, and goals.</h2>
            <p>
              Share a few details and we&apos;ll reach out with the right next step for
              your team.
            </p>
          </div>

          <ContactForm
            formData={formData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            submitState={submitState}
          />
        </div>
      </section>
    </>
  );
};

export default Home;
