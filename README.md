# FutureSoft India (FSIR) Website

Official website for **FutureSoft India (FSIR)** built with React, Vite, Tailwind CSS, build-time SEO pre-rendering, and a Vercel Serverless contact endpoint (`/api/contact`).

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a local `.env` file from [`.env.example`](./.env.example) and set your Gmail SMTP credentials:
   ```env
   GMAIL_USER=your-email@gmail.com
   GMAIL_APP_PASSWORD=xxxx-xxxx-xxxx-xxxx
   MAIL_TO=recipient1@gmail.com,recipient2@gmail.com
   ```
   *(Never commit `.env` to Git; it is listed in `.gitignore`.)*
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` — Start Vite development server (includes local `/api/contact` middleware)
- `npm run build` — Build production bundle and run static route pre-rendering (`scripts/prerender.mjs`)
- `npm run lint` — Run ESLint checks
- `npm run preview` — Preview the production build locally

## Deploying to Vercel

1. Import the `Adarsh-2415/FSIR-Website` repository into Vercel (Framework Preset: **Vite**).
2. Add the environment variables (`GMAIL_USER`, `GMAIL_APP_PASSWORD`, `MAIL_TO`) in **Vercel Project Settings -> Environment Variables**.
3. [`vercel.json`](./vercel.json) handles SPA route rewrites while preserving `/api/*` serverless functions.
