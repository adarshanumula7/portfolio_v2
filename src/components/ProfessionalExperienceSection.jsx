import { experienceSectionData } from "../data/portfolioData";
import { AppIcon } from "../utils/icons";

function ProfessionalExperienceSection({ id }) {
  return (
    <section id={id} className="section">
      <div className="portfolio-container">
        <div className="section-header">
          <span className="section-eyebrow">{experienceSectionData.eyebrow}</span>
          <h2 className="section-title">{experienceSectionData.heading}</h2>
          <p className="section-subtitle">{experienceSectionData.desc}</p>
        </div>

        <div className="timeline">
          <div className="timeline-progress-track" aria-hidden="true" />

          {experienceSectionData.experiences.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ experience }) {
  return (
    <article className="timeline-item">
      <div className="timeline-marker" aria-hidden="true" />
      <div className="timeline-card spotlight-card">
        <div className="timeline-card-header">
          <div>
            {experience.isCurrentRole && (
              <span className="timeline-badge">Current Role</span>
            )}
            <h3 className="timeline-role">{experience.role}</h3>
            <p className="timeline-company">
              <strong>{experience.company}</strong> &bull; {experience.location}
            </p>
          </div>

          <div className="timeline-period">
            <AppIcon name="icon_calendar.png" className="icon-xs" fallback="📅" />
            <span>{experience.timeline}</span>
          </div>
        </div>

        <p className="timeline-summary">{experience.summary}</p>

        <ul className="timeline-achievements">
          {experience.achievements.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong> {item.detail}
            </li>
          ))}
        </ul>

        <div
          className="timeline-tech-stack"
          aria-label={`Technologies used at ${experience.company}`}
        >
          {experience.skills.map((skill) => (
            <span key={skill} className="tech-pill">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProfessionalExperienceSection;