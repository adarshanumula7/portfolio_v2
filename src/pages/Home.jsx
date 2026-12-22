import { useEffect, useState } from "react";
import Header from "../components/Header";
import HeadlineCard from "../components/HeadlineCard";
import AboutSection from "../components/AboutSection";
import TechnicalSkillsSection from "../components/TechnicalSkillsSection";
import ProfessionalExperienceSection from "../components/ProfessionalExperienceSection";
import ProjectsSection from "../components/ProjectsSection";
import EducationAchievementsSection from "../components/EducationAchievementsSection";
import ContactSection from "../components/ContactSection";
import CommandPalette from "../components/CommandPalette";
import Footer from "../components/Footer";

const navs = [
  { sectionId: "home", sectionRef: "#home", sectionName: "Home" },
  { sectionId: "about", sectionRef: "#about", sectionName: "About" },
  { sectionId: "skills", sectionRef: "#skills", sectionName: "Skills" },
  { sectionId: "experience", sectionRef: "#experience", sectionName: "Experience" },
  { sectionId: "projects", sectionRef: "#projects", sectionName: "Projects" },
  { sectionId: "education", sectionRef: "#education", sectionName: "Education" },
  { sectionId: "contact", sectionRef: "#contact", sectionName: "Contact" },
];

function Home({ theme, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState("home");
  const [cmdOpen, setCmdOpen] = useState(false);

  // Track active section for navbar highlight
  useEffect(() => {
    const sections = navs
      .map((n) => document.getElementById(n.sectionId))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Mouse-tracking radial spotlight on .spotlight-card elements
  useEffect(() => {
    const handleMouseMove = (e) => {
      const card = e.target.closest(".spotlight-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header
        navs={navs}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onOpenCommandPalette={() => setCmdOpen(true)}
      />

      <main id="main-content" className="flex-grow-1">
        <HeadlineCard id="home" />
        <AboutSection id="about" />
        <TechnicalSkillsSection id="skills" />
        <ProfessionalExperienceSection id="experience" />
        <ProjectsSection id="projects" />
        <EducationAchievementsSection id="education" />
        <ContactSection id="contact" />
      </main>

      <Footer />

      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onToggleTheme={onToggleTheme}
      />
    </div>
  );
}

export default Home;