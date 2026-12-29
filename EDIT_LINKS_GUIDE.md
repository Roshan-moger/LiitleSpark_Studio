# LittleSpark Studio Website — Quick Edit Guide

Built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion**.

## 1. Run Locally
```powershell
cd "D:\Digital Product\LittleSpark_Studio_Website"
npm run dev
```
Open the localhost URL shown in your terminal.

## 2. How to Add Your Real Buy Links (2 Minutes!)
Open **`src/data/products.ts`** and find each product's `buyUrl: ''` line:
```ts
buyUrl: 'https://superprofile.bio/vp/your-product-link',
```
Every card, detail popup, AND the "Look Inside" Book Preview modal automatically updates!

## 3. How to Add Real Reel Videos (`.mp4`)
1. Drop your vertical 9:16 `.mp4` videos into **`public/reels/`** (example: `public/reels/mandala-flip.mp4`).
2. Open **`src/data/reels.ts`** and set:
   ```ts
   videoUrl: '/reels/mandala-flip.mp4',
   externalUrl: 'https://www.instagram.com/reel/...',
   ```

## 4. How Your PDF Security Works (Honest Summary)
- **Full paid PDFs are NOT placed in `public/`**, so nobody can find or download your original high-res files from the website!
- Every **Look Inside** preview uses **low-resolution pixel-watermarked sample pages** (`public/previews/`), PLUS a live second watermark overlay, disabled right-click/drag, blocked `Ctrl+S` / `Ctrl+P`, and blocked browser printing (`@media print`).
- Buyers receive the clean high-res printable PDF **only after payment** on SuperProfile / Gumroad / Razorpay / Etsy.

## 5. Free Hosting / Go Live
Run `npm run build` and upload the generated **`dist/`** folder to **Vercel**, **Netlify**, or **Cloudflare Pages** (all have generous free plans!).
