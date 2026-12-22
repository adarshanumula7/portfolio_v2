import { about } from "../data/profile";
import { AppIcon } from "../utils/icons";

function AboutSection({ id }) {
  return (
    <section id={id} className="section">
      <div className="portfolio-container">
        <div className="section-header">
          <span className="section-eyebrow">{about.eyebrow}</span>
          <h2 className="section-title">{about.heading}</h2>
        </div>

        <div className="about-grid">
          <div className="about-prose">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "lead-paragraph" : ""}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="about-pillars">
            {about.roles.map((role) => (
              <RoleCard
                key={role.id ?? role.name}
                imgSrc={role.imgSrc}
                roleName={role.name}
                desc={role.desc}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function RoleCard({ imgSrc, roleName, desc }) {
  return (
    <article className="pillar-card spotlight-card">
      <div className="pillar-icon" aria-hidden="true">
        <AppIcon name={imgSrc} className="icon" fallback="★" />
      </div>
      <div>
        <h3 className="pillar-title">{roleName}</h3>
        <p className="pillar-desc">{desc}</p>
      </div>
    </article>
  );
}

export default AboutSection;