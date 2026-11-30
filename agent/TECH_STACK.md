# Spesifikasi Tech Stack: NUSA MAISON

## 1. Stack Fase 1 (Demo Statis Vercel + Login Env)

| Lapisan | Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| Framework | **Next.js 15+ (App Router)** | Deploy otomatis ke Vercel tanpa konfigurasi rumit, Server Components untuk katalog statis, serta Route Handler + Edge Middleware untuk autentikasi admin berbasis env. |
| Bahasa | **TypeScript 5 (Strict Mode)** | Kontrak domain terpusat (`src/lib/types.ts`) menjamin keselarasan tipe antara data statis Fase 1 dan props Laravel Inertia Fase 2. Kebijakan nol `any`. |
| Styling | **Tailwind CSS v4 + CSS Custom Properties** | Tema berbasis token (`--bg-canvas`, `--ink-primary`, `--accent`), tipografi fluida (`clamp()`), dan integrasi bersih dengan `color-scheme` serta View Transitions. |
| Animasi UI | **Framer Motion (`motion/react`)** | Mengatur transisi elemen interaktif yang bisa diinterupsi: Cart Drawer, modal Panduan Ukuran, menu sheet mobile, feedback wishlist, dan siklus masuk/keluar `AnimatePresence`. |
| Storytelling Scroll | **GSAP 3 + ScrollTrigger + `@gsap/react`** | Menggerakkan narasi 5 bab beranda yang saling menyambung menggunakan `useGSAP()` dan `gsap.matchMedia()` untuk pembersihan otomatis React, percabangan mobile/desktop, serta dukungan `prefers-reduced-motion`. |
| Sistem Ikon | **Phosphor Icons (`@phosphor-icons/react`)** | Dipilih khusus pada `weight="light"` demi kesan garis tipis arsitektural yang serasi dengan estetika butik mewah, sekaligus menghindari tampilan standar ikon bulat bawaan AI (sesuai R-04). |
| Tipografi | **Cormorant Garamond** + **Plus Jakarta Sans** | Dimuat melalui `next/font/google` dengan `display: 'swap'` untuk mencegah pergeseran tata letak (CLS). Alasan karakter brand dijelaskan di `DESIGN.md`. |
| Validasi | **Zod** | Memvalidasi formulir checkout, editor produk/konten CMS, dan payload login secara konsisten di klien maupun server. |
| Kriptografi Sesi | **Web Crypto API (HMAC-SHA256)** | Penandatanganan cookie sesi tanpa dependensi tambahan dan kompatibel penuh dengan Next.js Edge Runtime di `middleware.ts`. |
| Pipeline Gambar | **Sharp (`sharp` sebagai devDependency)** | Script aset offline yang mengonversi seluruh gambar hasil generate menjadi `.webp` terkompresi dengan dimensi intrinsik terukur. |
| Package Manager | **pnpm** (atau `npm`) | Lockfile deterministik yang cepat dan didukung penuh oleh cache build Vercel. |

## 2. Stack Upgrade Produksi Fase 2 (Jika Dibeli untuk Produksi)

| Lapisan | Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| Backend Framework | **Laravel 11 / 12 (PHP 8.3+)** | Ekosistem e-commerce Indonesia dan global yang matang, dengan antrean (queue), notifikasi, Form Request, dan transaksi Eloquent bawaan. |
| Jembatan Full-Stack | **Inertia.js v2 (`@inertiajs/react`)** | Menghubungkan Controller Laravel langsung ke halaman React + TypeScript yang sudah ada tanpa perlu membangun lapisan autentikasi SPA terpisah. |
| Build Frontend | **Vite + React 19 + TypeScript** | Memakai ulang seluruh `src/components/`, `src/lib/types.ts`, token Tailwind, Framer Motion, dan GSAP tanpa ditulis ulang. |
| Database | **PostgreSQL 16 (atau MySQL 8)** | Menjamin transaksi ACID untuk penguncian stok varian saat terjadi checkout bersamaan. |
| Penyimpanan Media | **Cloudflare R2 / AWS S3** | Menyimpan file unggahan produk dan lookbook `.webp` dengan pengiriman CDN cepat. |
| Pembayaran & Kurir | **Midtrans / Xendit (IDR) + Stripe (USD)** | Mendukung QRIS dan Virtual Account lokal sekaligus kartu internasional, dipadukan dengan RajaOngkir / Biteship atau DHL Express. |

## 3. Aturan Kebersihan Dependensi

- Jangan memasang library UI berat (MUI, Ant Design, Chakra) yang bertabrakan dengan token editorial kustom.
- Batasi plugin GSAP hanya pada `ScrollTrigger` dan muat khusus pada halaman storefront yang membutuhkan storytelling scroll, tidak pernah di `/admin/*`.
- Jangan membundel `sharp` atau script konversi aset ke runtime produksi Next.js; simpan di `devDependencies` dan folder `scripts/`.
- Setiap library sisi klien wajib selaras dengan anggaran performa mobile di `MOTION.md`.
