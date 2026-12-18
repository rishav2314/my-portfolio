# Rishav Sinha — Personal Portfolio (Next.js)

A distinctive portfolio for **Rishav Sinha**, Software Engineer (DevOps), with a video-led hero,
editorial typography, responsive layouts, and **light / dark mode (default: light)**.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS 3** (dark mode via `class` strategy)
- No UI libraries — icons are inline SVG

## Features

- 🎬 Full-screen background video that **scrubs with horizontal mouse movement**
  (`SENSITIVITY = 0.8`, seek-queueing via `onSeeked` to prevent seek-flooding)
- ✍️ Typewriter introduction with reduced-motion support
- 🟢 A custom visual system with a responsive hero, animated skill ticker, and editorial section layouts
- 📋 Click-to-copy email actions and direct contact links
- ☀️🌙 Light / dark mode toggle — **default light**, persisted in `localStorage`
- 📱 Mobile hamburger menu with animated bars + full-screen overlay
- Sections: About · Stack · Experience · Engineering principles · Contact

## Contact details baked in

| Channel | Link |
|---|---|
| Email | rishav292514@gmail.com |
| LinkedIn | https://www.linkedin.com/in/rishav-sinha-2469741b6/ |
| GitHub | https://github.com/rishav2314/ |

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Production build

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx        # fonts, metadata, theme flash-prevention script
  page.tsx          # assembles all sections
  globals.css       # font vars, blink animation, scrollbar
components/
  Navbar.tsx        # fixed nav, hamburger, mobile overlay, theme toggle
  Hero.tsx          # video hero, DevOps headline, and desktop portrait cutout
  ThemeProvider.tsx # light/dark context (default: light)
  About.tsx
  Skills.tsx
  Experience.tsx
  Projects.tsx
  Contact.tsx
  Footer.tsx
hooks/
  useTypewriter.ts
public/
  favicon.svg
```

## Customize
- **Experience:** edit `components/Experience.tsx` to add verified company names,
  dates, locations, and role details when available.
- **Projects:** edit `components/Projects.tsx` with your own project details and
  links when you are ready to feature specific work.
- **Video:** change `VIDEO_URL` in `components/Hero.tsx`.
- **Portrait:** replace `public/rishav-sinha-cutout.webp` with a transparent image
  using the same filename to update the desktop hero photo.
- **Fonts:** Helvetica Now Display links live in `app/layout.tsx`; CSS variables
  (`--font-heading`, `--font-body`) are defined in `app/globals.css`.
- **Theme default:** light is the default. To change it, flip the initial state in
  `components/ThemeProvider.tsx` and the flash-prevention script in `app/layout.tsx`.

## Deploy

## Deploy to Vercel

This is a standard Next.js App Router project and is ready for Vercel:

1. Push the project to a GitHub, GitLab, or Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the detected **Next.js** framework settings and deploy. No environment
   variables or custom build settings are required.

Vercel uses `npm run build` automatically. To verify a production build locally:

```bash
npm run build
npm run start
```

For other Node.js hosts, deploy with `npm install`, `npm run build`, and
`npm run start`.
