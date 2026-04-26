import "../styles/Services.css";
import {
  FaCode,
  FaMobileAlt,
  FaShoppingCart,
  FaCloud,
  FaMicrochip,
  FaChartLine,
  FaLightbulb,
  FaClipboardList,
  FaBug,
  FaRocket,
  FaHeadset,
} from "react-icons/fa";
import { processSteps, serviceOfferings, technologies } from "../data/siteContent";

const serviceIcons = [FaCode, FaMobileAlt, FaShoppingCart, FaCloud, FaMicrochip, FaChartLine];
const processIcons = [FaLightbulb, FaClipboardList, FaCode, FaBug, FaRocket, FaHeadset];

const Services = () => {
  return (
    <>
    <section className="services-hero">
  <div className="services-hero-content">
    <h1>Our Services</h1>
    <p>
      We build scalable, secure, and high-performance digital solutions
      designed to grow your business faster.
    </p>
  </div>
</section>

      {/* ================= SERVICES SECTION ================= */}
      <section className="services-section">

        <div className="services-grid">
          {serviceOfferings.map((service, index) => {
            const Icon = serviceIcons[index];

            return (
              <div className="service-card" key={service.title}>
                <div className="icon"><Icon aria-hidden="true" /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <h4>What We Offer:</h4>
                <ul className="service-list">
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= DEVELOPMENT PROCESS SECTION ================= */}
      <section className="process-section">
        <div className="process-header">
          <h2>Our Development Process</h2>
          <p>A proven methodology that ensures successful project delivery</p>
        </div>

        <div className="process-grid">
          {processSteps.map(([title, description], index) => {
            const Icon = processIcons[index];

            return (
              <div className="process-card" key={title}>
                <div className="process-icon"><Icon aria-hidden="true" /></div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="process-step">Step {index + 1}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= TECHNOLOGIES WE USE ================= */}
      <section className="services-tech">
        <div className="services-tech-header">
          <h2>Technologies We Use</h2>
          <p>Cutting-edge technologies and frameworks for modern solutions</p>
        </div>

        <div className="services-tech-slider">
          <div className="services-tech-track">
            {[...technologies, ...technologies].map((tech, index) => (
              <div className="services-tech-card" key={index}>
                <img src={tech.img} alt={tech.name} width="55" height="55" loading="lazy" />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
