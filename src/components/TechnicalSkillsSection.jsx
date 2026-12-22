import { TechnicalSkills } from "../data/skills";
import { AppIcon } from "../utils/icons";

export function TechnicalSkillsSection({ id }) {
  return (
    <section id={id} className="section section-alt">
      <div className="portfolio-container">
        <div className="section-header">
          <span className="section-eyebrow">{TechnicalSkills.eyebrow}</span>
          <h2 className="section-title">{TechnicalSkills.heading}</h2>
          <p className="section-subtitle">{TechnicalSkills.description}</p>
        </div>

        <div className="skills-legend" aria-label="Technology focus key">
          {TechnicalSkills.techstack.map((stack) => (
            <span key={stack.id} className="legend-item">
              <span
                className={`provenance-dot provenance-${stack.provenance}`}
                aria-hidden="true"
              />
              <span>
                <strong>{stack.label}:</strong> {stack.text}
              </span>
            </span>
          ))}
        </div>

        <div className="skills-grid">
          {TechnicalSkills.domainSkills.map((item) => (
            <DomainLevelSkillCard
              key={item.domain}
              domain={item.domain}
              icon={item.icon}
              description={item.desc}
              skills={item.skills}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function DomainLevelSkillCard({ domain, icon, description, skills }) {
  return (
    <article className="skill-card spotlight-card">
      <div className="skill-card-header">
        <AppIcon name={icon} className="icon" fallback="</>" />
        <h3 className="skill-card-title">{domain}</h3>
      </div>

      <p className="skill-card-context">{description}</p>

      <ul className="skill-tag-list" aria-label={domain}>
        {skills.map((skill) => (
          <li
            key={skill.name}
            className="skill-tag"
            title={skill.tooltip}
          >
            <span
              className={`provenance-dot provenance-${skill.provenance}`}
              aria-hidden="true"
            />
            {skill.name}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default TechnicalSkillsSection;