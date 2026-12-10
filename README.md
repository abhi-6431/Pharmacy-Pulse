# Pharmacy Pulse — Smart Campus Pharmacy Availability & Inventory Management System

A responsive React + Vite + Tailwind CSS + Framer Motion + Recharts prototype for campus dispensary availability lookup, student pickup reservations, restock requests, and staff inventory management.

## Run on Another Laptop

1. Install **Node.js** (v18+ or v20+) from https://nodejs.org
2. Open a terminal inside the project folder and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

## Build & Deploy

### Option A: Vercel
```bash
npm run build
npx vercel --prod
```
(`vercel.json` is already included for SPA route rewrites like `/student` and `/staff`.)

### Option B: Netlify
```bash
npm run build
npx netlify-cli deploy --prod --dir=dist
```
(`public/_redirects` is already included for SPA routing.)

## Prototype Notice
Availability information is illustrative and must be verified by pharmacy staff. Pharmacy Pulse does not provide medical advice, diagnosis, dosage guidance, or medicine recommendations.
