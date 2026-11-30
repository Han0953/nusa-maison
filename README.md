# NUSA MAISON

Platform digital flagship dan etalase resmi untuk **NUSA MAISON**, rumah mode atelier kontemporer Indonesia. Aplikasi ini menggabungkan pengalaman editorial berbasis scroll, peta interaktif 3D Atelier Kemang, lookbook dengan titik sorot produk, katalog dan detail busana, alur checkout butik, serta Admin CMS terintegrasi.

## Fitur Utama

- **Storefront Editorial & Penceritaan Visual**: Halaman utama dengan koreografi scroll berbasis GSAP, Motion, dan Lenis smooth scrolling.
- **Peta Atelier 3D**: Visualisasi interaktif 3D untuk lokasi Atelier Kemang menggunakan Three.js.
- **Lookbook Interaktif**: Eksplorasi koleksi dengan pin produk interaktif yang terhubung langsung ke detail busana.
- **Katalog, Detail Produk & Checkout**: Penyaringan kategori koleksi, pemilihan varian ukuran, panduan ukuran, laci tas belanja, checkout butik, hingga tanda terima pesanan (`/orders/[orderNumber]`).
- **Dwibahasa & Multi-Mata Uang**: Dukungan bahasa Indonesia (`ID`) dan Inggris (`EN`), serta konversi mata uang `IDR` dan `USD`.
- **Tema Ganda**: Mode terang (`Kapur`) dan mode gelap (`Jelaga`) dengan transisi tema yang halus.
- **Admin CMS**: Panel pengelolaan produk, konten halaman, pesanan, dan pengaturan toko pada `/admin` dengan autentikasi sesi berbasis server.

## Teknologi yang Digunakan

- **Framework**: Next.js 16 (App Router), React 19, TypeScript 5
- **Styling & UI**: Tailwind CSS v4, `@phosphor-icons/react`
- **Animasi & 3D**: GSAP (`@gsap/react`), Motion, Lenis, Three.js
- **Validasi**: Zod
- **Pengujian**: Playwright (`test:e2e`)

## Struktur Rute

- `/` : Beranda editorial NUSA MAISON
- `/collections` & `/collections/[category]` : Katalog koleksi busana
- `/products/[slug]` : Halaman detail produk & varian
- `/lookbook` : Lookbook editorial interaktif
- `/atelier` : Profil atelier & informasi kunjungan
- `/policies` : Kebijakan layanan, pengiriman, dan perawatan busana
- `/checkout` : Halaman checkout pesanan
- `/orders/[orderNumber]` : Tanda terima pesanan butik
- `/admin` : Dashboard Admin CMS (`/admin/products`, `/admin/orders`, `/admin/content`, `/admin/settings`, `/admin/login`)

## Menjalankan Proyek Secara Lokal

### 1. Prasyarat

- Node.js `>= 20`
- Package manager (`pnpm` atau `npm`)

### 2. Instalasi Dependensi

```bash
pnpm install
```

### 3. Konfigurasi Environment

Salin file `.env.example` menjadi `.env.local`, lalu isi variabel yang dibutuhkan untuk akses Admin CMS:

```env
ADMIN_EMAIL=
ADMIN_PASSWORD=
AUTH_SECRET=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> Variabel `ADMIN_EMAIL`, `ADMIN_PASSWORD`, dan `AUTH_SECRET` hanya berjalan di sisi server dan tidak boleh diberi awalan `NEXT_PUBLIC_`.

### 4. Jalankan Server Pengembangan

```bash
pnpm dev
```

Buka `http://localhost:3000` di browser.

## Daftar Perintah

| Perintah | Deskripsi |
| --- | --- |
| `pnpm dev` | Menjalankan server development Next.js |
| `pnpm build` | Membangun aplikasi untuk produksi |
| `pnpm start` | Menjalankan hasil build produksi |
| `pnpm typecheck` | Memeriksa tipe TypeScript (`tsc --noEmit`) |
| `pnpm lint` | Menjalankan pemeriksaan ESLint |
| `pnpm convert:webp` | Mengonversi aset gambar ke format `.webp` |
| `pnpm audit:assets` | Memeriksa kelengkapan dan format aset gambar |
| `pnpm audit:copy` | Memeriksa konsistensi copywriting |
| `pnpm test:e2e` | Menjalankan pengujian end-to-end dengan Playwright |
