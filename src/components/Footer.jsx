import { profile } from "../data/profile";
import { AppIcon } from "../utils/icons";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="portfolio-container footer-container">
        <div className="footer-left">
          <span className="footer-brand">{profile.name}</span>
          <span className="footer-copy">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </span>
        </div>

        <div className="footer-right">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="footer-link">
            Email
          </a>
          <a href="#home" className="footer-top-link" aria-label="Scroll back to top">
            <span>Back to top</span>
            <AppIcon name="icon_arrow_up.png" className="icon-xs" fallback="↑" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;