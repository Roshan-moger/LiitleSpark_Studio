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
1. Put a vertical 9:16 `.mp4` and a `.jpg` poster with the same name into **`public/reels/planners/`**, **`public/reels/mandalas/`** or **`public/reels/kids/`**.
2. Open **`src/data/watchReels.ts`** and add the file name (`slug`) and the `productId` from `products.ts`.
   Price and buy link are picked up from `products.ts` automatically.

## 4. How Your PDF Security Works (Honest Summary)
- **Full paid PDFs are NOT placed in `public/`**, so nobody can find or download your original high-res files from the website!
- Every **Look Inside** preview uses **low-resolution pixel-watermarked sample pages** (`public/previews/`), PLUS a live second watermark overlay, disabled right-click/drag, blocked `Ctrl+S` / `Ctrl+P`, and blocked browser printing (`@media print`).
- Buyers receive the clean high-res printable PDF **only after payment** on SuperProfile / Gumroad / Razorpay / Etsy.

## 5. Free Hosting / Go Live
Run `npm run build` and upload the generated **`dist/`** folder to **Vercel**, **Netlify**, or **Cloudflare Pages** (all have generous free plans!).
