# NUSA MAISON

Template e-commerce luxury fashion dwibahasa (`ID` / `EN`), dua mata uang (`IDR` / `USD`), dan dua tema (`Kapur` / `Jelaga`) beserta Admin CMS yang siap di-deploy ke Vercel tanpa setup database eksternal (Fase 1), dan siap dimigrasikan ke **Laravel 11/12 + Inertia.js + React + TypeScript** (Fase 2).

Seluruh spesifikasi arsitektur, desain, animasi, keamanan, dan migrasi terdokumentasi lengkap di folder [`agent/`](./agent/AGENT.md).

## Menjalankan di Lokal

1. Salin `.env.example` menjadi `.env.local` dan isi `ADMIN_EMAIL`, `ADMIN_PASSWORD`, serta `AUTH_SECRET` acak:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
2. Pasang dependensi dan jalankan server pengembangan:
   ```bash
   npm install
   npm run dev
   ```
3. Buka `http://localhost:3000` untuk storefront atau `http://localhost:3000/admin/login` untuk Admin CMS.

## Verifikasi & Audit

```bash
npm run typecheck
npm run lint
npm run audit:assets
npm run audit:copy
npm run build
npm run test:e2e
```

## Mode Demo Vercel & Reset Data

Pada Fase 1, perubahan produk, konten beranda, lookbook, promo, keranjang belanja, dan pesanan simulasi checkout disimpan di `localStorage` peramban (`nusa_maison_demo_v1`) karena filesystem runtime Vercel bersifat *read-only*. Gunakan tombol **Reset Data Demo** di `/admin/settings` untuk mengembalikan seluruh data ke seed awal.
