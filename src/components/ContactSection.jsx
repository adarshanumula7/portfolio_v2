import { AppIcon } from "../utils/icons";
import { contactInfo } from "../data/profile";

function ContactSection({ id }) {
  return (
    <section id={id} className="section section-alt">
      <div className="portfolio-container">
        <div className="contact-card spotlight-card">
          <div className="contact-content">
            <span className="section-eyebrow">{contactInfo.eyebrow}</span>
            <h2 className="section-title">{contactInfo.heading}</h2>
            <p className="contact-cta-text">{contactInfo.ctaText}</p>

            <div className="contact-location">
              <AppIcon name="icon_map_pin.png" className="icon-sm" fallback="📍" />
              <span>{contactInfo.location}</span>
            </div>
          </div>

          <div className="contact-links-grid">
            {contactInfo.channels.map((channel) => (
              <ContactCard
                key={channel.id}
                label={channel.label}
                value={channel.value}
                link={channel.link}
                icon={channel.icon}
                arrow={channel.arrow}
                external={channel.external}
                download={channel.download}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;

function ContactCard({ label, value, link, icon, arrow, external, download }) {
  const href = link.endsWith("@gmail.com") ? `mailto:${link}` : link;

  return (
    <a
      href={href}
      className="contact-channel-card"
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download || undefined}
    >
      <div className="channel-icon-wrap" aria-hidden="true">
        <AppIcon name={icon} className="icon" fallback="↗" />
      </div>

      <div className="channel-details">
        <span className="channel-label">{label}</span>
        <span className="channel-value">{value}</span>
      </div>

      <span className="channel-arrow" aria-hidden="true">
        {arrow}
      </span>
    </a>
  );
}