import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { AppIcon } from "../utils/icons";

function HeadlineCard({ id }) {
  const [specialtyIndex, setSpecialtyIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = profile.typedSpecialties[specialtyIndex];
    const typingSpeed = isDeleting ? 28 : 48;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText.length < fullText.length) {
        setDisplayedText(fullText.slice(0, displayedText.length + 1));
      } else if (!isDeleting && displayedText.length === fullText.length) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(fullText.slice(0, displayedText.length - 1));
      } else {
        setIsDeleting(false);
        setSpecialtyIndex((prev) => (prev + 1) % profile.typedSpecialties.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, specialtyIndex]);

  const { architectureCard } = profile;

  return (
    <section id={id} className="hero-section">
      <div className="portfolio-container hero-grid">
        <div className="hero-content">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.statusPill}</span>
          </div>

          <h1 className="hero-title">{profile.name}</h1>

          <p className="hero-headline">
            {profile.headlineParts.map((part, idx) => (
              <span key={part}>
                {part}
                {idx < profile.headlineParts.length - 1 && (
                  <span className="headline-divider">|</span>
                )}
              </span>
            ))}
          </p>

          <div className="hero-typed-wrapper" aria-live="polite">
            <span className="typed-prefix">&gt;</span>
            <span className="typed-text">
              {displayedText}
              <span className="typed-cursor" aria-hidden="true" />
            </span>
          </div>

          <p className="hero-description">{profile.description}</p>

          <div className="hero-cta-group">
            <a href="#projects" className="portfolio-btn portfolio-btn-primary">
              <span>View My Projects</span>
              <AppIcon name="icon_arrow_right.png" className="icon-sm" fallback="→" />
            </a>

            <a
              href={profile.githubUrl}
              className="portfolio-btn portfolio-btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <AppIcon name="icon_github.png" className="icon-sm" fallback="GH" />
              <span>Explore My GitHub</span>
            </a>

            <a
              href={profile.resume}
              download={profile.resumeDownloadName}
              className="portfolio-btn portfolio-btn-outline"
            >
              <AppIcon name="icon_download.png" className="icon-sm" fallback="↓" />
              <span>Download Resume</span>
            </a>

            <a href="#contact" className="portfolio-btn portfolio-btn-ghost">
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero-meta-strip">
            <div className="hero-social-links" aria-label="Professional profiles">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <AppIcon name="icon_github.png" className="icon-sm" fallback="GH" />
                <span>{profile.githubLabel}</span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <AppIcon name="icon_linkedin.png" className="icon-sm" fallback="IN" />
                <span>LinkedIn</span>
              </a>

              <a href={`mailto:${profile.email}`} className="social-pill">
                <AppIcon name="icon_mail.png" className="icon-sm" fallback="@" />
                <span>{profile.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="arch-card spotlight-card">
            <div className="arch-card-header">
              <span className="arch-badge">
                <AppIcon name="icon_layers.png" className="icon-xs" fallback="◆" />
                {architectureCard.badge}
              </span>
              <span className="arch-location">
                <AppIcon name="icon_map_pin.png" className="icon-xs" fallback="📍" />
                {profile.shortLocation}
              </span>
            </div>

            <div className="arch-diagram">
              <div className="arch-node arch-node-primary">
                <div className="arch-node-title">{architectureCard.primaryNode.title}</div>
                <div className="arch-node-subtitle">{architectureCard.primaryNode.subtitle}</div>
                <div className="arch-chip-row">
                  {architectureCard.primaryNode.chips.map((chip) => (
                    <span key={chip} className="arch-chip">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className="arch-connector">
                <span className="arch-connector-line" />
                <span className="arch-connector-label">{architectureCard.connectorLabel}</span>
                <span className="arch-connector-line" />
              </div>

              <div className="arch-node arch-node-accent">
                <div className="arch-node-title">{architectureCard.accentNode.title}</div>
                <div className="arch-node-subtitle">{architectureCard.accentNode.subtitle}</div>
                <div className="arch-chip-row">
                  {architectureCard.accentNode.chips.map((chip) => (
                    <span key={chip} className="arch-chip">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="arch-card-footer">
              {architectureCard.metrics.map((metric) => (
                <div key={metric.label} className="arch-metric">
                  <span className="arch-metric-label">{metric.label}</span>
                  <span className="arch-metric-value">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeadlineCard;