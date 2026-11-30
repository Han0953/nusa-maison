# Panduan Deployment dan Operasional: NUSA MAISON

## 1. Deployment Fase 1: Vercel (Demo Statis + Login Env)

NUSA MAISON Fase 1 dirancang agar bisa langsung di-deploy otomatis ke Vercel dari repositori GitHub tanpa perlu menyediakan database eksternal.

### 1.1 Konfigurasi Environment Variables

Buat file `.env.local` di mesin lokal (jangan di-commit ke Git) dan masukkan kunci yang sama di **Vercel Project Settings -> Environment Variables** untuk environment **Production** maupun **Preview**:

```env
# Kredensial Admin CMS khusus server (JANGAN beri awalan NEXT_PUBLIC_)
ADMIN_EMAIL=admin@nusamaison.com
ADMIN_PASSWORD=ganti-dengan-password-kuat-minimal-16-karakter
AUTH_SECRET=ganti-dengan-secret-hex-64-karakter

# URL dasar publik opsional (untuk OpenGraph / metadata)
NEXT_PUBLIC_SITE_URL=https://nusa-maison.vercel.app
```

Cara membuat `AUTH_SECRET` acak secara aman lewat Node:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

File `.env.example` dengan nilai placeholder kosong wajib selalu ada di root repositori agar pembeli template langsung mengetahui daftar variabel yang dibutuhkan.

### 1.2 Aturan Build & Runtime Vercel

- **Perintah Build:** `pnpm build` (atau `npm run build`).
- **Versi Node:** `20.x` atau `22.x` LTS.
- **Kesadaran Filesystem Read-Only:** Fungsi serverless/edge Vercel tidak dapat menyimpan penulisan file permanen ke disk saat runtime. Jangan pernah memanggil `fs.writeFile` pada API route untuk menyimpan editan CMS atau pesanan; Fase 1 menyimpan mutasi demo di `localStorage` klien dan data dasar di `src/data/*`.
- **Optimasi Gambar:** Seluruh gambar di `public/images/` sudah dikonversi ke `.webp` via `scripts/convert-to-webp.mjs` sebelum commit sehingga konsumsi bandwidth dan kuota optimasi gambar Vercel tetap hemat.

### 1.3 Gerbang Verifikasi Pra-Deploy

Sebelum mendorong rilis ke Vercel Production, jalankan dan catat bukti seluruh pemeriksaan berikut:

1. **Cek Tipe & Lint:** `pnpm tsc --noEmit` dan `pnpm lint` lulus dengan 0 galat.
2. **Build Produksi:** `pnpm build` selesai bersih tanpa peringatan rute rusak.
3. **Audit Media:** Pastikan folder `public/images/` hanya berisi file `.webp` (nol sisa `.png`/`.jpg`) dan tidak ada gambar `404`.
4. **Uji Batas Autentikasi:** Membuka `/admin` saat belum login otomatis redirect ke `/admin/login`; kredensial salah mengembalikan HTTP `401`; kredensial env valid menyetel cookie `HttpOnly` dan membuka `/admin`.
5. **Uji Dua Tema & Dwibahasa:** Periksa tema Terang (`Kapur`) dan Gelap (`Jelaga`), bahasa `ID` dan `EN`, serta mata uang `IDR` dan `USD` di viewport mobile (`390x844`) dan desktop (`1440x900`) tanpa galat konsol atau hidrasi.
6. **Klik Menyeluruh (Click-Through):** Pastikan setiap tautan navigasi, filter, pemilih varian PDP, modal Panduan Ukuran, Cart Drawer, checkout sampai tanda terima butik, serta edit CMS + Reset Data Demo berfungsi utuh.

## 2. Deployment Fase 2: Blueprint Produksi Laravel + Inertia

Ketika pembeli meng-upgrade NUSA MAISON menjadi toko online produksi berbasis database:

### Infrastruktur Target

- **Host Aplikasi:** VPS terkelola (Laravel Forge / Ploi) atau PaaS kontainer (Railway / Fly.io) dengan PHP 8.3+, Nginx, dan Supervisor untuk queue worker.
- **Database & Cache:** PostgreSQL 16 (atau MySQL 8) + Redis untuk sesi, rate limiting, dan cache.
- **Penyimpanan Media:** Bucket Cloudflare R2 atau AWS S3 di balik CDN kustom untuk unggahan foto produk `.webp`.

### Daftar Perintah Rilis Produksi (Fase 2)

```bash
composer install --no-dev --optimize-autoloader
pnpm install --frozen-lockfile && pnpm build
php artisan migrate --force
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan queue:restart
```

- Setel `APP_ENV=production`, `APP_DEBUG=false`, `SESSION_SECURE_COOKIE=true`.
- Jadwalkan backup database harian otomatis dan verifikasi sertifikat SSL webhook payment gateway sebelum mengaktifkan transaksi nyata.
