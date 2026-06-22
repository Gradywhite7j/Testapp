# Brain Sync AI Learning Platform

A Next.js prototype for a hyper-personalized, AI-native educational app with a cinematic onboarding quiz, adaptive bento dashboard, and PDF course-ingestion API.

## Local preview

Use the real Next.js app for debugging and iteration:

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

If port `3000` is busy, Next.js will print the fallback localhost URL in the terminal.

## Tailwind/PostCSS fix

This project uses Tailwind CSS v4 with the required `@tailwindcss/postcss` package in `postcss.config.mjs`. Tailwind v4 no longer supports using `tailwindcss` directly as the PostCSS plugin, which is what caused the blank page/build error in local dev.

If your local `node_modules` was installed before this fix, run:

```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```
