# My Portfolio

A personal portfolio project built with React and Vite. The current app is a simple starter interface that can be expanded with portfolio sections such as About, Projects, and Contact.

## Tech Stack

- React for building the user interface with components
- JavaScript (JSX) for application code
- Vite for local development and production builds
- Bootstrap is included as a dependency for optional styling

## Project Structure

```text
.
├── index.html       # HTML document and React mount element
├── src/
│   ├── components/Header.jsx  # Stores reusable components that will make a page/section later
│   ├── components/HeadlineCard.jsx
│   ├── components/AboutDescriptionCard.jsx
│   ├── components/RolesCard.jsx
│   ├── components/ExperienceCard.jsx
│   ├── components/DomainLevelSkillCard.jsx
│   ├── components/ProjectCard.jsx
│   ├── components/EducationCard.jsx
│   ├── components/ContactCard.jsx
│   ├── components/Footer.jsx
│   ├── pages/HeadlineSection.jsx      # creates all pages/modules before adding to 'App.jsx'
│   ├── pages/AboutSection.jsx
│   ├── pages/ProfessionalExperience.jsx
│   ├── pages/TechnicalSkills.jsx
│   ├── pages/Projects.jsx
│   ├── pages/Education.jsx
│   ├── pages/Contact.jsx
│   ├── data/headline.json        # Stores all user data to be displayed in website.
│   ├── data/about.json
│   ├── data/professionalExperience.json
│   ├── data/skills.json
│   ├── data/projects.json
│   ├── data/education.json
│   ├── data/contactDetails.json
│   ├── main.jsx     # React entry point
│   └── App.jsx      # Top-level application component
├── package.json     # Dependencies and npm scripts
└── package-lock.json
```

## Architecture

This project uses a basic, component-based React architecture. It is currently a single-page client-side app, so there is no routing or backend.

1. The browser loads `index.html`, which provides the `<div id="root">` mount point and loads `src/main.jsx`.
2. `main.jsx` creates the React root, enables `StrictMode`, and renders the top-level `App` component.
3. `App.jsx` defines and composes the page's UI components (currently `Header`, the main content, and `Footer`).
4. As the portfolio grows, larger sections can be moved into reusable components under `src/components/`. Separate pages, shared data, or routing can be introduced when the app needs them.

This keeps the startup code separate from the page UI and makes it straightforward to add and organize features without introducing extra architecture before it is needed.

## Getting Started

Install the project dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Vite prints the local URL in the terminal. Open that URL in a browser to view the app.

## Available Scripts

- `npm run dev` — start the Vite development server
- `npm run build` — create a production build in `dist/`
- `npm run preview` — serve the production build locally (run `npm run build` first)

## Styling

Bootstrap is present in the dependencies, but its stylesheet is not currently imported by the app. To use Bootstrap classes, import its CSS from the application entry point (for example, `import 'bootstrap/dist/css/bootstrap.min.css';` in `src/main.jsx`).

## Deployment

Build the project with `npm run build`, then deploy the generated `dist/` directory to a static hosting provider. Add the public URL here once the portfolio is deployed.
