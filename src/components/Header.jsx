import { useState } from "react";
import { profile } from "../data/profile";
import { AppIcon } from "../utils/icons";

function Header({ navs, activeSection, theme, onToggleTheme, onOpenCommandPalette }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header" id="site-header">
        <div className="portfolio-container nav-container">
          <a href="#home" className="brand-logo" aria-label={`${profile.name} Home`}>
            <span className="brand-monogram" aria-hidden="true">
              {profile.monogram}
            </span>
            <span className="brand-text">
              <span className="brand-name">{profile.name}</span>
              <span className="brand-role">{profile.designation}</span>
            </span>
          </a>

          <nav
            className={`primary-nav ${mobileMenuOpen ? "is-open" : ""}`}
            id="primary-nav"
            aria-label="Primary section navigation"
          >
            <ul className="nav-list">
              {navs.map(({ sectionRef, sectionName, sectionId }) => (
                <li key={sectionRef}>
                  <a
                    href={sectionRef}
                    className={`site-nav-link ${activeSection === sectionId ? "active" : ""}`}
                    onClick={handleNavClick}
                  >
                    {sectionName}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="cmd-trigger-btn"
              onClick={onOpenCommandPalette}
              aria-label="Open Command Palette (Ctrl+K)"
              title="Quick Command Palette (Ctrl + K)"
            >
              <AppIcon name="icon_terminal.png" className="icon-xs" fallback=">_" />
              <span className="cmd-trigger-label">Command</span>
              <kbd className="cmd-kbd">Ctrl K</kbd>
            </button>

            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label="Switch color theme"
              title="Toggle Light / Dark Theme"
            >
              {theme === "dark" ? (
                <AppIcon name="icon_sun.png" className="icon-sm" fallback="☀" />
              ) : (
                <AppIcon name="icon_moon.png" className="icon-sm" fallback="☾" />
              )}
            </button>

            <a
              href={profile.resume}
              download={profile.resumeDownloadName}
              className="portfolio-btn portfolio-btn-sm portfolio-btn-outline nav-resume-btn"
              title="Download Updated PDF Resume"
            >
              <span>Resume</span>
              <AppIcon name="icon_download.png" className="icon-xs" fallback="↓" />
            </a>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-expanded={mobileMenuOpen}
              aria-controls="primary-nav"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <span className="hamburger-bar" />
              <span className="hamburger-bar" />
              <span className="hamburger-bar" />
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="nav-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}

export default Header;