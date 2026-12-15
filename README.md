# Dinesh B — Developer Portfolio

A modern, responsive personal developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

## Project Structure

```text
src/
├── assets/             # Profile placeholder and bespoke SVG project illustrations
├── components/         # Reusable UI sections (Navbar, Hero, About, Skills, etc.)
├── data/
│   └── content.js      # Single source of truth for all portfolio content & links
├── hooks/              # Theme (localStorage) and active scroll section observer
├── pages/              # Route pages (HomePage)
├── App.jsx             # HashRouter & MotionConfig setup
└── index.css           # Tailwind CSS + light/dark CSS theme variables
public/
├── favicon.svg         # Custom DB monogram favicon
├── og-image.svg        # Open Graph social preview card
└── resume.pdf          # Replaceable resume PDF served by Download Resume button
```

## Customization Guide

### 1. Edit Content (`src/data/content.js`)
All personal details, typing roles, skills, internships, projects, certifications, education, and contact settings live in `src/data/content.js`.

- **Profile Photo**: Place your photo (e.g., `dinesh.png`) inside `src/assets/` and update the import at the top of `src/data/content.js`:
  ```js
  import dineshPhoto from '../assets/dinesh.png';
  ```
  Then set `profileImage: dineshPhoto`.
- **GitHub Profile & Project Links**:
  - Set `social.github` in `src/data/content.js` to display your GitHub icon in the Hero and Footer.
  - Add real `githubUrl` and `demoUrl` values to each item in `projects.items`.

### 2. Replace the Resume PDF
Overwrite `public/resume.pdf` with your actual PDF file (keeping the filename `resume.pdf`), or update `personal.resumeUrl` and `personal.resumeFileName` in `src/data/content.js`.

### 3. Configure the Contact Form (Formspree)
1. Create a free form at [Formspree](https://formspree.io/) and copy your form endpoint URL (e.g., `https://formspree.io/f/xxxxxxx`).
2. Paste it into `contact.formspreeEndpoint` in `src/data/content.js`.
3. While `formspreeEndpoint` is empty, the form validates inputs and provides a pre-filled **Open in Email App** (`mailto:`) fallback.

### 4. Deploy to GitHub Pages
1. In `package.json`, update `"homepage"` to your GitHub Pages URL:
   ```json
   "homepage": "https://<your-github-username>.github.io/<your-repo-name>/"
   ```
2. Optionally, in `vite.config.js`, set `base: '/<your-repo-name>/'` (the default `'./'` also works for relative static hosting).
3. Push your code to GitHub and run:
   ```bash
   npm run deploy
   ```
   This builds the production bundle (`dist/`) and publishes it to the `gh-pages` branch.
