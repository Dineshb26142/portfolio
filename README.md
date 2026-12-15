# Dinesh B — Developer Portfolio

A modern, responsive personal developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **React Router**.

- **Live Site**: https://dineshb26142.github.io/portfolio/
- **Repository**: https://github.com/Dineshb26142/portfolio

## Features

- Sticky navigation bar with active scroll-section highlighting, smooth scrolling, mobile drawer, and dark/light theme toggle (persisted in `localStorage`).
- Hero section with profile headshot, typing role animation, resume download, and social links.
- Categorized About, Technical Skills, Internship Experience & Education vertical timelines, Projects showcase, Certifications grid, and validated Contact form.
- SEO meta tags, Open Graph preview metadata, and custom SVG favicon.

## Quick Start

```bash
npm install
npm run dev
```

## Project Structure

```text
src/
├── assets/
│   ├── dinesh.jpg              # Hero profile headshot
│   ├── profile-placeholder.svg # Fallback avatar illustration
│   └── projects/               # Bespoke SVG illustrations for each project card
├── components/                 # Reusable UI sections (Navbar, Hero, About, Skills, etc.)
├── data/
│   └── content.js              # Single source of truth for all portfolio content & links
├── hooks/                      # Theme (localStorage) and active scroll section observer
├── pages/                      # Route pages (HomePage)
├── App.jsx                     # HashRouter & MotionConfig setup
└── index.css                   # Tailwind CSS + light/dark CSS theme variables
public/
├── favicon.svg                 # Custom DB monogram favicon
├── og-image.svg                # Open Graph social preview card
└── resume.pdf                  # Replaceable resume PDF served by Download Resume button
```

## Customization Guide

### 1. Edit Content (`src/data/content.js`)
All personal details, typing roles, skills, internships, projects, certifications, education, and contact settings live in `src/data/content.js`.

- **Profile Photo**: Replace `src/assets/dinesh.jpg` with a new photo (or update the `dineshPhoto` import at the top of `src/data/content.js`).
- **GitHub Profile & Project Links**:
  - `social.github` is currently set to `https://github.com/Dineshb26142`.
  - Add real `githubUrl` and `demoUrl` values to each item in `projects.items`.

### 2. Replace the Resume PDF
Overwrite `public/resume.pdf` with your final formatted PDF file (keeping the filename `resume.pdf`), or update `personal.resumeUrl` and `personal.resumeFileName` in `src/data/content.js`.

### 3. Configure the Contact Form (Formspree)
1. Create a free form at [Formspree](https://formspree.io/) and copy your form endpoint URL (e.g., `https://formspree.io/f/xxxxxxx`).
2. Paste it into `contact.formspreeEndpoint` in `src/data/content.js`.
3. While `formspreeEndpoint` is empty, the form validates inputs and provides a pre-filled **Open in Email App** (`mailto:`) fallback.

### 4. Deploy Updates to GitHub Pages
This project is pre-configured for `https://dineshb26142.github.io/portfolio/` (`base: '/portfolio/'` in `vite.config.js` and `"homepage"` in `package.json`).

1. Commit and push your source changes to `main`:
   ```bash
   git add .
   git commit -m "Update portfolio content"
   git push origin main
   ```
2. Build and publish the `dist/` bundle to the `gh-pages` branch:
   ```bash
   npm run deploy
   ```
3. In your GitHub repository **Settings -> Pages**, ensure **Source** is set to **Deploy from a branch** -> `gh-pages` (`/ (root)`).
