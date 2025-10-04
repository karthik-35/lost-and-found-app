# TruClaim — Lost & Found (React + Vite + TypeScript + Tailwind)

A lightweight Lost & Found web app. Users can browse items, search, and file a claim for a specific item.  
Built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, and **React Router**.

> ⚠️ The app uses `HashRouter` so deep links work everywhere (no server 404s on refresh).

---

## Features

- Items grid with images and titles
- Live search (client-side)
- Item detail page (image on the left, claim form on the right)
- “File A Claim” button
- Mobile-friendly layout
- Safe routing via `HashRouter`

---

## Tech Stack

- **Vite** (bundler & dev server)
- **React 18** with **TypeScript**
- **Tailwind CSS**
- **React Router 6**

---

## Getting Started

1) Install dependencies

```bash
npm install

2) Start the dev server
npm run dev


The dev server URL will be printed in your terminal (usually http://localhost:5173/
).

3) Build for production
npm run build


The optimized build is written to the dist/ folder.

4) Preview the production build (optional)
npm run preview

Project Structure
.
├─ public/
│  └─ campus/
│     ├─ airpods.jpg
│     ├─ water-bottle.jpg
│     └─ eyewear.jpg
├─ src/
│  ├─ components/
│  │  └─ ItemCard.tsx
│  ├─ pages/
│  │  ├─ ItemsList.tsx
│  │  └─ ItemDetail.tsx
│  ├─ store/
│  │  └─ items.ts              # source of truth for items data
│  ├─ App.tsx
│  ├─ main.tsx                 # HashRouter + routes
│  └─ index.css                # Tailwind + custom styles
├─ index.html
├─ package.json
├─ tailwind.config.js
└─ vite.config.ts