---
title: Adarsh Anumula Portfolio
emoji: 💻
colorFrom: blue
colorTo: indigo
sdk: static
app_port: 7860
pinned: false
---

# Developer Portfolio v2

A responsive, single-page developer portfolio built with React, Vite, and Bootstrap. Features a dark/light theme toggle, interactive spotlight cards, a `Ctrl+K` command palette, and modular data-driven sections.

## Tech Stack

- **React** — Component-based UI
- **Vite** — Development server and production bundler
- **Bootstrap 5 & Custom CSS** — Responsive layout and tokenized dark/light theming
- **JavaScript (ES6+ / JSX)** — Application logic and interactivity

## Project Structure

```text
.
├── index.html                   # HTML entry point and root mount
├── public/
│   └── files/resume.pdf         # Downloadable resume PDF
├── src/
│   ├── assets/icons/            # Custom icon assets (loaded dynamically)
│   ├── components/              # Modular UI & section components
│   │   ├── Header.jsx
│   │   ├── HeadlineCard.jsx
│   │   ├── AboutSection.jsx
│   │   ├── TechnicalSkillsSection.jsx
│   │   ├── ProfessionalExperienceSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── EducationAchievementsSection.jsx
│   │   ├── EducationCard.jsx
│   │   ├── AchievementCard.jsx
│   │   ├── ContactSection.jsx
│   │   ├── ContactCard.jsx
│   │   ├── CommandPalette.jsx
│   │   └── Footer.jsx
│   ├── data/                    # Portfolio content (profile.js, skills.js, portfolioData.js)
│   ├── pages/Home.jsx           # Main page composition and scroll/shortcut listeners
│   ├── utils/icons.js           # Dynamic icon loader with fallback support
│   ├── style.css                # Global theme tokens and component styles
│   ├── App.jsx                  # Theme state management and root wrapper
│   └── main.jsx                 # React entry point and Bootstrap CSS import
├── docker-compose.yml           # Docker Compose configuration
└── package.json                 # Dependencies and scripts
```

## Getting Started

### Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

### Using Docker

```bash
docker compose up
```

The app will be available at `http://localhost:5173`.

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Create a production build in `dist/`
- `npm run preview` — Preview the production build locally

## Deployment

Run `npm run build` and deploy the generated `dist/` directory to any static hosting provider (e.g., Hugging Face Spaces, GitHub Pages, Vercel, or Netlify).