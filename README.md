# AlgoScope 🔭

Visual, step-by-step DSA learning platform.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

The `dist/` folder is ready to deploy to Vercel, Netlify, or any static host.

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

## Deploy to Netlify

Drag and drop the `dist/` folder at netlify.com/drop

## Project Structure

```
src/
  components/     # TopNav, Sidebar, Visualizer, ApproachPanel
  pages/          # Landing, QuestionPage, LearnRedirect
  data/           # questions.ts — all question data
  hooks/          # useViz.ts — visualizer state engine
  types/          # TypeScript types
```

## Add a New Question

Edit `src/data/questions.ts` and add a new entry to the `QUESTIONS` array following the existing pattern.
