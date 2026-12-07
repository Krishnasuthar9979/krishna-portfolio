# Krishna Suthar — Developer Portfolio

A responsive single-page developer portfolio built with **Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4** and Framer Motion. It is designed for Vercel deployment.

## Included sections
- Hero / introduction and CV download
- About
- Technical skills
- Work experience (Airwix Technologies and Elightwalk Technologies)
- Featured projects (Eyewear Management and Real-Time Chat System)
- AI and continuous learning (clearly labelled as learning, not professional experience)
- Education
- Contact details

## Run locally

Use Node.js 20.9+ (Node.js 22 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To check a production build:

```bash
npm run build
npm start
```

## Before publishing — personalize these details
1. In `app/page.tsx`, replace the generic LinkedIn and GitHub URLs with your real profile URLs (or remove those icons if you do not want to share them).
2. Add live demo / GitHub links for the two projects only if you have working public URLs.
3. Confirm the employment date range and contact details are still correct.
4. Replace the resume PDF in `public/Krishna-Suthar-Resume.pdf` whenever your CV changes.

## Deploy free with Vercel

1. Create a GitHub repository and push this project to it.
2. Sign in to https://vercel.com using GitHub.
3. Select **Add New → Project**, import the portfolio repository.
4. Keep the detected framework as **Next.js** and the default build settings.
5. Select **Deploy**. Vercel will provide a public `*.vercel.app` URL.
6. Every push to the connected production branch will trigger a new deployment.

You can also deploy from the project folder using the Vercel CLI (`npm i -g vercel`, then `vercel`). A Vercel account and authorization are required; this project package does not itself create or publish an account deployment.
