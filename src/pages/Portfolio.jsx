import "../styles/Portfolio.css";
import { projects } from "../data/siteContent";

const Portfolio = () => {
  return (
    <section className="portfolio-page">
      <h2>Our Projects</h2>
      <p>Check out some of the IT dashboards and projects we have developed.</p>

      <div className="portfolio-list">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <img
              src={project.image}
              alt={project.title}
              width="350"
              height="220"
              loading="lazy"
            />
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href="/contact" className="btn">Discuss a Similar Project</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
