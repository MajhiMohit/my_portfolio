# Mohit Majhi — Portfolio

Developer-tool inspired portfolio built with **React 18**, **Vite**, **Tailwind CSS v3**, **Framer Motion**, **Lucide React**, and **React Router**.

## Run Locally

```bash
npm install
npm run dev
```

Build for production and preview:

```bash
npm run build
npm run preview
```

## Configure Profile Data (`src/data/portfolio.js`)

All personal links, projects, skills, certifications, experience, and education live in [`src/data/portfolio.js`](./src/data/portfolio.js).

In `portfolioConfig`:
- `email`: Add your email address to reveal the **Copy Email** and **Send Email** actions.
- `linkedinUrl`: Add your LinkedIn profile URL to reveal LinkedIn links in the Hero, Contact, and Footer.
- `availability.enabled`: Set to `true` to show the availability pill in the Hero section.
- `resumeEnabled` / `resumeUrl`: See below.

Also check the `TODO` comments inside `experience`, `certifications`, and `education.schoolDetails` in `src/data/portfolio.js` to add confirmed dates, topics covered, certificate verification links, or school details.

## Adding Your Resume PDF

1. Place your PDF file at `public/resume.pdf`.
2. In `src/data/portfolio.js`, set:
   ```js
   resumeEnabled: true,
   resumeUrl: '/resume.pdf',
   ```

## Deploy to Vercel

`vercel.json` is already configured with an SPA rewrite so React Router routes such as `/projects/:id` work on direct reload.

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
