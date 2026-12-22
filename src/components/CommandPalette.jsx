import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "../data/profile";
import { AppIcon } from "../utils/icons";

function CommandPalette({ isOpen, onClose, onToggleTheme }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const commands = useMemo(
    () => [
      { id: "home", label: "Jump to Home", category: "Section", action: () => (window.location.hash = "#home") },
      { id: "about", label: "Jump to About", category: "Section", action: () => (window.location.hash = "#about") },
      { id: "skills", label: "Jump to Technical Skills", category: "Section", action: () => (window.location.hash = "#skills") },
      { id: "experience", label: "Jump to Experience", category: "Section", action: () => (window.location.hash = "#experience") },
      { id: "projects", label: "Jump to Projects", category: "Section", action: () => (window.location.hash = "#projects") },
      { id: "education", label: "Jump to Education & Achievements", category: "Section", action: () => (window.location.hash = "#education") },
      { id: "contact", label: "Jump to Contact", category: "Section", action: () => (window.location.hash = "#contact") },
      { id: "theme", label: "Toggle Light / Dark Theme", category: "Action", action: onToggleTheme },
      { id: "github", label: "Open GitHub Profile", category: "Link", action: () => window.open(profile.githubUrl, "_blank", "noopener,noreferrer") },
      { id: "linkedin", label: "Open LinkedIn Profile", category: "Link", action: () => window.open(profile.linkedinUrl, "_blank", "noopener,noreferrer") },
      { id: "resume", label: "Download Resume (PDF)", category: "Action", action: () => window.open(profile.resume, "_blank", "noopener,noreferrer") },
    ],
    [onToggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="cmd-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Command Search"
      onClick={onClose}
    >
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-modal-header">
          <AppIcon name="icon_search.png" className="icon-sm" fallback="⌕" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command or jump to section (e.g., Projects, GitHub, Theme)..."
            autoComplete="off"
          />
          <button
            type="button"
            className="cmd-close-btn"
            onClick={onClose}
            aria-label="Close Command Palette"
          >
            ESC
          </button>
        </div>

        <ul className="cmd-list" role="listbox" aria-label="Available commands">
          {filtered.length === 0 ? (
            <li className="cmd-item">No matching commands found.</li>
          ) : (
            filtered.map((cmd, idx) => (
              <li key={cmd.id}>
                <button
                  type="button"
                  className={`cmd-item ${idx === selectedIndex ? "is-active" : ""}`}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    cmd.action();
                    onClose();
                  }}
                >
                  <span>{cmd.label}</span>
                  <span className="cmd-item-category">{cmd.category}</span>
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="cmd-modal-footer">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> to navigate
          </span>
          <span>
            <kbd>Enter</kbd> to execute
          </span>
          <span>
            <kbd>Esc</kbd> to dismiss
          </span>
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;