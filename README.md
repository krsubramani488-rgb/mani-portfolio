# Subramani — Developer Portfolio

A dark cyberpunk-themed, premium portfolio site built with **React + Vite + Tailwind CSS + Framer Motion**.

## ✨ Features

- Terminal-style boot sequence loader
- Custom cursor with glow trail (desktop only)
- Animated particle field + grid background
- Scroll progress bar, sticky HUD navbar with active-section highlight
- Typing-effect hero, animated stat counters
- Glassmorphism cards, animated glowing borders, glowing progress bars
- Scroll-reveal animations on every section (Framer Motion `whileInView`)
- Fully responsive (mobile → desktop), `prefers-reduced-motion` respected
- SEO meta tags + Open Graph / Twitter cards

## 🚀 Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # preview the production build locally
```

The build output goes to `dist/` — deploy that folder to Netlify, Vercel, GitHub Pages, or any static host.

## 🛠️ Customize

All editable content (name, bio, skills, experience, projects, certifications, contact info, social
links) lives in one place:

```
src/data/portfolioData.js
```

Edit that file and every section updates automatically — no need to touch component code.

### Things to personalize before going live

- `profile.linkedin` and `profile.instagram` in `portfolioData.js` are placeholder `"#"` links — add your real
  profile URLs.
- `project.github` / `project.demo` — point these at your actual repository and live demo (currently set
  to your GitHub profile as a placeholder for the repo link).
- `public/resume.pdf` — a starter resume has already been generated from your details. Swap it out any
  time you update your resume; the "Download Resume" button always points at this file.
- The hero profile card currently shows your initials in a glowing avatar. If you'd like a real photo
  instead, drop an image into `public/` (e.g. `profile.jpg`) and swap the initials block in
  `src/components/Hero.jsx` for an `<img>` tag.
- The contact form opens the visitor's email client with a pre-filled message (no backend required). For
  a fully automated inbox, wire it up to a service like Formspree or EmailJS inside
  `src/components/Contact.jsx`.

## 📁 Project structure

```
src/
  components/      All UI sections (Hero, About, TechStack, Experience, Projects, ...)
  data/            portfolioData.js — single source of truth for content
  hooks/           useActiveSection.js — nav scroll-spy
  index.css        Design tokens, glow/glass utilities, custom cursor styles
  App.jsx          Composes the page + loading screen state
public/
  resume.pdf       Auto-generated resume — replace anytime
```

## 🎨 Design tokens

| Token | Value |
|---|---|
| Background | `#050714` (void) |
| Panel | `#0a1130` |
| Cyan glow | `#2ef2ff` |
| Violet glow | `#a93eff` |
| Signal accent | `#ff2bd6` |
| Display font | Orbitron |
| Body font | Rajdhani |
| Mono/data font | Space Grotesk |

Built for Subramani — BCA student, Tamil Nadu, India.
