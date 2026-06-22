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

## Why Tailwind is pinned

This project intentionally pins `tailwindcss` to `3.4.17` because the app uses the Tailwind v3 PostCSS plugin format in `postcss.config.mjs`. Tailwind v4 moved the PostCSS plugin to `@tailwindcss/postcss`, which causes the build error shown when using unpinned `latest` dependencies.
