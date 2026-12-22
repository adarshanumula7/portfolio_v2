import { projectsSectionData } from "../data/portfolioData";

function ProjectsSection({ id }) {
  return (
    <section id={id} className="section section-alt">
      <div className="portfolio-container">
        <div className="section-header">
          <span className="section-eyebrow">{projectsSectionData.eyebrow}</span>
          <h2 className="section-title">{projectsSectionData.heading}</h2>
          <p className="section-subtitle">{projectsSectionData.subtitle}</p>
        </div>

        <div className="project-detail-block">
          {projectsSectionData.projects.map((project) => (
            <ProjectCard
              key={project.id}
              name={project.name}
              skills={project.skills}
              links={project.links}
              timeline={project.timeline}
              highlights={project.highlights}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;

function ProjectCard({ name, skills, links = [], timeline, highlights = [] }) {
  return (
    <article className="project-card spotlight-card">
      <h3 className="project-title">{name}</h3>

      <div className="project-tags">
        {skills.map((skill) => (
          <span key={skill} className="project-tag">
            {skill}
          </span>
        ))}
      </div>

      <div className="project-link-timeline">
        <div className="project-links-group">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.url}
              className="project-links"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.name} ↗
            </a>
          ))}
        </div>
        <span className="project-timeline">{timeline}</span>
      </div>

      <ul className="project-detail-list">
        {highlights.map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ul>
    </article>
  );
}