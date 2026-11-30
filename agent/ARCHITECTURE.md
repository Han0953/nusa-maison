# Arsitektur Sistem: NUSA MAISON

## 1. Tujuan Arsitektur

Membangun template e-commerce full-stack yang langsung berjalan di **Vercel tanpa setup database** (Fase 1), sekaligus menjaga batas migrasi yang bersih agar dapat langsung diangkat ke **Laravel 11/12 + Inertia.js + React + TypeScript** ketika ada klien yang membeli versi produksi (Fase 2).

Aturan arsitektur paling penting adalah **UI Terisolasi dari Framework**: komponen tampilan, tipe domain, utilitas format mata uang, dan modul animasi tidak boleh mengimpor API khusus Next.js (`next/navigation`, `next/link`, `next/image`) secara langsung di dalam komponen fitur. Seluruh integrasi framework ditempatkan di lapisan adapter tipis.

## 2. Diagram Sistem Tingkat Tinggi

```mermaid
flowchart TD
    subgraph Client ["Browser Klien (Mobile-First React + TS)"]
        UI["Komponen UI & Fitur (Bebas Framework)"]
        Store["State Klien (Tas Belanja, Wishlist, Bahasa, Kurs, Overlay CMS Demo)"]
        Motion["Lapisan Animasi (Framer Motion UI + GSAP ScrollTrigger)"]
        UI --> Store
        UI --> Motion
    end

    subgraph Phase1 ["Fase 1: Next.js App Router di Vercel"]
        Pages["Halaman Next.js App Router (Adapter Rute Tipis)"]
        AuthAPI["/api/auth/* (Validasi Env + Cookie HttpOnly HMAC)"]
        Middleware["Edge Middleware (Proteksi /admin/*)"]
        Seed["Katalog Seed Statis TypeScript (src/data/*)"]
        Pages --> UI
        Pages --> Seed
        Middleware --> AuthAPI
    end

    subgraph Phase2 ["Fase 2: Target Produksi Laravel + Inertia"]
        Laravel["Laravel 11/12 Controller + FormRequest + Service"]
        Inertia["Halaman React Inertia.js (Adapter Rute Tipis)"]
        DB["PostgreSQL / MySQL + Storage S3/R2"]
        Laravel --> Inertia
        Inertia --> UI
        Laravel --> DB
    end
```

## 3. Struktur Direktori Repositori (Fase 1)

```text
nusa-maison/
├── agent/                          # Dokumentasi PRD, desain, animasi, keamanan, migrasi
├── public/
│   └── images/                     # Seluruh aset gambar terkonversi ke .webp teroptimasi
│       ├── hero/
│       ├── editorial/
│       ├── products/
│       └── lookbook/
├── scripts/
│   └── convert-to-webp.mjs         # Script Sharp konversi .webp & verifikasi dimensi
├── src/
│   ├── app/                        # Next.js App Router (HANYA adapter rute tipis)
│   │   ├── layout.tsx              # Root HTML, font, script anti-FOUC tema, provider
│   │   ├── globals.css             # Token tema, cursor affordance, View Transitions
│   │   ├── (storefront)/           # Layout & rute etalase publik
│   │   │   ├── page.tsx
│   │   │   ├── collections/
│   │   │   ├── products/[slug]/
│   │   │   ├── lookbook/
│   │   │   ├── atelier/
│   │   │   ├── checkout/
│   │   │   ├── orders/[orderNumber]/
│   │   │   └── policies/
│   │   ├── admin/                  # Rute CMS terproteksi
│   │   │   ├── login/page.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── products/page.tsx
│   │   │   ├── content/page.tsx
│   │   │   ├── orders/page.tsx
│   │   │   └── settings/page.tsx
│   │   └── api/
│   │       └── auth/
│   │           ├── login/route.ts
│   │           ├── logout/route.ts
│   │           └── session/route.ts
│   ├── components/
│   │   ├── adapters/               # AppLink, AppImage (ditukar bersih saat pindah Inertia)
│   │   ├── ui/                     # Primitif dasar (Button, Drawer, Modal, Accordion, Input)
│   │   ├── storefront/             # Header, Footer, Hero, StoryActs, ProductCard, CartDrawer, SizeGuide
│   │   └── admin/                  # AdminShell, ProductEditor, ContentEditor, OrderTable
│   ├── data/                       # Data seed statis TypeScript & kamus i18n
│   │   ├── products.ts
│   │   ├── categories.ts
│   │   ├── lookbooks.ts
│   │   ├── cms.ts
│   │   ├── promos.ts
│   │   ├── orders.ts
│   │   └── dictionary.ts           # Kamus UI lengkap ID / EN
│   ├── lib/
│   │   ├── types.ts                # Kontrak domain (dipakai ulang untuk props Inertia)
│   │   ├── repository.ts           # Abstraksi akses data (Seed + overlay localStorage)
│   │   ├── auth.ts                 # Penandatanganan & verifikasi sesi Web Crypto HMAC-SHA256
│   │   ├── currency.ts             # Format IDR / USD dengan angka tabular
│   │   ├── theme.ts                # Sinkronisasi meta color-scheme + wrapper View Transitions
│   │   └── motion.ts               # Kurva easing, konfigurasi spring, helper reduced-motion
│   ├── providers/                  # ThemeProvider, LocaleCurrencyProvider, StoreProvider
│   └── middleware.ts               # Proteksi rute /admin/* via verifikasi cookie HMAC
```

## 4. Arsitektur Manajemen State dan Overlay Demo

Karena fungsi serverless Vercel bersifat *read-only* terhadap filesystem saat runtime, Fase 1 menggunakan pola **Repositori Seed + Overlay Klien**:

1. **Lapisan Dasar (Immutable):** `src/data/*` mengekspor array seed bertipe ketat serta konfigurasi awal beranda CMS.
2. **Lapisan Overlay (`localStorage`):** `StoreProvider` memuat data dari kunci penyimpanan berversi (`nusa_maison_demo_v1`).
   - Aksi storefront (tambah ke tas belanja, wishlist, buat pesanan checkout) memperbarui state React dan menyimpan ke `localStorage`.
   - Perubahan di Admin CMS (tambah/ubah produk, edit teks hero, aktifkan/nonaktifkan kode promo, ubah status pesanan) menulis ke overlay yang sama sehingga hasilnya langsung terlihat di storefront pada sesi peramban yang sama.
3. **Pemulihan Instan:** Tombol **Reset Data Demo** di `/admin/settings` menghapus kunci overlay dan mengembalikan seluruh katalog serta konten ke kondisi seed awal.

## 5. Batas Migrasi ke Laravel + Inertia.js (Fase 2)

Ketika template diangkat menjadi aplikasi produksi Laravel:

1. **Tetap Dipakai Langsung (~85% Kode Frontend):**
   - `src/components/ui/*`, `src/components/storefront/*`, `src/components/admin/*`
   - `src/lib/types.ts`, `src/lib/currency.ts`, `src/lib/motion.ts`, `src/lib/theme.ts`
   - `src/data/dictionary.ts` dan seluruh token desain di `globals.css`
2. **Bagian yang Ditukar (Lapisan Adapter Tipis Saja):**
   - `src/components/adapters/AppLink.tsx`: Ganti `next/link` dengan `Link` dari `@inertiajs/react`.
   - `src/components/adapters/AppImage.tsx`: Render elemen `<img>` responsif menuju URL `.webp` dari storage/CDN Laravel.
   - `src/providers/StoreProvider.tsx`: Ganti mutasi overlay `localStorage` dengan `router.post` / `router.put` / `router.delete` Inertia yang terhubung ke Controller Laravel.
3. **Standar Backend Laravel (`laravel-best-practices`):**
   - Controller ramping yang menyerahkan logika bisnis ke kelas Action/Service (`CreateOrderAction`, `UpdateProductService`).
   - Validasi input terpisah melalui Form Request (`StoreProductRequest`, `CheckoutRequest`).
   - Model Eloquent memakai `$fillable` eksplisit, eager loading (`with(['variants', 'media'])`) untuk mencegah query N+1, dan `DB::transaction()` saat pengurangan stok checkout.
   - Transformer Resource (`ProductResource`, `OrderResource`) yang bentuk JSON-nya persis mengikuti `src/lib/types.ts`.
   - Konfigurasi middleware dan rute terpusat di `bootstrap/app.php` serta `config/*.php` (tidak memanggil `env()` langsung di logika aplikasi).

## 6. Pemisahan Dua Mode Tampilan

- **Brand Mode (Layout `(storefront)`):** Memuat Cormorant Garamond + Plus Jakarta Sans, ritme editorial asimetris, GSAP ScrollTrigger untuk 5 bab cerita beranda, dan laci tas belanja geser.
- **Product Mode (Layout `admin`):** Menggunakan kepadatan tabel yang tenang, navigasi sidebar/laci mobile khusus, nol *scroll-jacking*, dan respons instan. Bundle GSAP ScrollTrigger tidak pernah dimuat di rute `/admin/*`.
