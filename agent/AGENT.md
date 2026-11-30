# Panduan Rekayasa Agent: NUSA MAISON

Dokumen ini menjadi pedoman wajib bagi setiap AI coding agent maupun developer yang bekerja di `D:\Project Website\nusa-maison`. Baca panduan ini terlebih dahulu sebelum menulis kode, membuat aset gambar, atau mengubah antarmuka.

## 1. Urutan Membaca Dokumen

Sebelum memulai pekerjaan, baca dokumen spesifikasi yang relevan dengan tugas Anda:

1. **`agent/DESIGN.md`** (Arah & Karakter): Identitas brand, dial (`ENERGY / RHYTHM / MOTION`), palet warna WCAG AA terverifikasi, tipografi, breakpoint mobile-first, dan mekanisme transisi tema.
2. **`agent/MOTION.md`** (Koreografi & Performa): Storytelling scroll 5 bab beranda, pembagian Framer Motion vs GSAP, kurva easing, anggaran frame, dan aturan `prefers-reduced-motion`.
3. **`agent/COPYWRITING.md`** (Suara & Kejujuran): Panduan bahasa editorial dwibahasa ID/EN, daftar kata klise terlarang, aturan nol em dash, dan kamus CTA resmi.
4. **`agent/ARCHITECTURE.md`** & **`agent/TECH_STACK.md`**: Struktur folder, isolasi komponen dari framework, dan batas portabilitas menuju Laravel + Inertia.
5. **`agent/DATA.md`**, **`agent/FLOWS.md`**, & **`agent/CMS_SPEC.md`**: Kontrak TypeScript, 10 busana seed awal, alur belanja/checkout, modul Admin CMS, serta matriks state Kosong/Memuat/Galat.
6. **`agent/ASSETS_AND_MEDIA.md`**: Preamble gaya fotografi, manifest gambar, script konversi wajib `.webp`, dan aturan `fetchpriority`.
7. **`agent/SECURITY.md`**, **`agent/DEPLOYMENT.md`**, & **`agent/LARAVEL_MIGRATION.md`**: Autentikasi env Vercel, middleware cookie HMAC, header keamanan HTTP, verifikasi pra-deploy Vercel, dan blueprint migrasi Laravel Fase 2.

Perlakukan `DESIGN.md` sebagai data arah desain (palet, tipografi, ritme layout, dial). Jangan pernah melanggar aturan keras aksesibilitas, keamanan, atau kejujuran konten.

## 2. Aturan Keras (Tidak Boleh Dilanggar)

### 2.1 Gerbang Anti-Slop

- **R-02 (Nol Em Dash):** Jangan pernah menulis karakter em dash pada teks UI, deskripsi produk, konten CMS, maupun pesan galat. Gunakan koma, titik, titik dua, atau tanda kurung.
- **R-03 (Mobile-First):** Rancang untuk lebar `375px–430px` terlebih dahulu, definisikan state menengah (`640px–1023px`) dan desktop (`>=1024px`), pastikan nol horizontal overflow, serta area sentuh minimal `44x44px`.
- **R-04 (Ikon Berkarakter):** Gunakan `@phosphor-icons/react` (`weight="light"`), bukan gaya bulat bawaan Lucide, tanpa emoji dekoratif, dan tanpa ikon generik seperti sparkle/magic.
- **R-15 & R-16 (Copy Editorial Jujur):** Nol CTA generik (`Explore`, `Discover`, `Get Started`, `Learn More`, `Jelajahi`) dan nol kata klise AI (`elevate`, `seamless`, `revolutionary`, `cutting-edge`, `effortless`, `revolusioner`).
- **R-17, R-18, R-36, R-38 (Bukti di Atas Rekayasa):** Nol testimoni palsu, nol statistik buatan, nol timer urgensi palsu, dan nol placeholder form menyamar sebagai data nyata (`John Doe`).
- **R-24 & R-26 (Nol Kontrol Mati):** Setiap tautan navbar, footer, tombol, filter, drawer, dan form wajib bekerja nyata atau dihapus.
- **R-25, R-32, R-34, R-39 (Aksesibilitas di Kedua Tema):** Seluruh pasangan teks/latar wajib menjaga rasio WCAG AA terverifikasi di tema Terang (`Kapur`) dan Gelap (`Jelaga`). Setiap kontrol aktif wajib memiliki `cursor: pointer`, elemen HTML semantik (`<button>`, `<a href>`), indikator `:focus-visible` jelas, dukungan keyboard (`Tab`, `Enter`, `Space`, `Escape`), dan dukungan `prefers-reduced-motion`.
- **R-33 (Tanpa Script Patch CSS):** Jangan pernah memakai script eksternal untuk melakukan *string-replace* pada CSS/kode sumber demi menempelkan fitur tema; tulis fitur langsung di kode sumber.
- **R-40 (Media & Core Web Vitals):** Setiap `<img>` wajib menyertakan `width`, `height`, dan `aspect-ratio`. Hanya gambar LCP Hero/PDP yang memakai `fetchpriority="high"` (jangan pernah digabung dengan `loading="lazy"`). Jangan pernah melaporkan angka Lighthouse atau Web Vitals yang tidak benar-benar diukur.

### 2.2 Aturan Arsitektur & Portabilitas Laravel

- **Isolasi Adapter:** Jangan mengimpor `next/link` atau `next/image` di dalam `src/components/ui/*`, `src/components/storefront/*`, atau `src/components/admin/*`. Selalu impor `AppLink` dan `AppImage` dari `src/components/adapters/*` agar migrasi Fase 2 ke **Laravel + Inertia.js + React + TypeScript** cukup menukar lapisan adapter.
- **TypeScript Ketat:** Nol penggunaan `any` pada model domain atau props komponen. Seluruh state dan seed tunduk pada `src/lib/types.ts`.
- **Media Publik Hanya `.webp`:** Setiap gambar hasil generate wajib melewati `scripts/convert-to-webp.mjs` sebelum masuk ke `public/images/`. Nol file `.png` atau `.jpg` di `public/images/`.
- **Disiplin Keamanan:** Jangan commit `.env` atau `.env.local`, jangan beri awalan `NEXT_PUBLIC_` pada kredensial admin atau `AUTH_SECRET`, dan jangan gunakan `dangerouslySetInnerHTML` untuk data pengguna/CMS.

## 3. Kebijakan Dukungan Browser (`modern-web-guidance`)

- **Target Dasar:** Fitur *Baseline Widely Available* digunakan langsung tanpa polyfill.
- **Fitur Newly Available Diizinkan dengan Progressive Enhancement:**
  - `document.startViewTransition()` (transisi tema mulus dan transisi opsional katalog-ke-detail): lakukan deteksi fitur terlebih dahulu, sediakan fallback transisi CSS/DOM instan, dan matikan otomatis pada `prefers-reduced-motion: reduce`.
  - `<img fetchpriority="high|low">`: atribut *progressive enhancement* yang diabaikan dengan aman oleh browser lama.
  - `color-scheme: light dark` dengan `:root:has(> head > meta[name="color-scheme"])` ditambah fallback `[data-theme]` agar browser modern maupun lama menerapkan tema tanpa FOUC.

## 4. Gerbang Verifikasi Wajib Sebelum Serah Terima

Sebelum menyatakan tahap implementasi selesai, setiap agent WAJIB menjalankan dan melaporkan bukti PASS/FAIL nyata untuk:

1. **Verifikasi Build & Tipe:** `pnpm tsc --noEmit`, `pnpm lint`, dan `pnpm build` keluar dengan kode `0`.
2. **Audit Aset:** Pastikan setiap file di `public/images/` berformat `.webp` dan seluruh jalur gambar yang dirujuk benar-benar ada (nol `404`).
3. **Bukti Klik Menyeluruh (R-35):** Jalankan aplikasi dan uji seluruh rute serta kontrol pada:
   - Desktop (`1440x900`) dan Mobile (`390x844`) dengan nol horizontal overflow serta nol galat konsol/hidrasi.
   - Tema Terang (`Kapur`) dan Gelap (`Jelaga`) dengan transisi tema yang mulus.
   - Bahasa `ID` dan `EN`, serta mata uang `IDR` dan `USD`.
   - Alur Storefront: scroll 5 bab beranda -> saringan Katalog -> varian PDP + Panduan Ukuran -> Tambah ke Tas -> Cart Drawer -> Checkout -> Tanda Terima Butik.
   - Alur Admin CMS: redirect `/admin` saat belum login -> login via env -> edit produk & konten beranda langsung terlihat di storefront -> ubah status pesanan -> Reset Data Demo -> Logout.
4. **Audit Anti-Slop:** Pastikan nol em dash di teks terender, nol tombol/tautan mati, state Kosong/Memuat/Galat lengkap, navigasi keyboard `Tab`/`Escape` berjalan, dan `prefers-reduced-motion` dihormati.
