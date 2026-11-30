# Blueprint Migrasi Laravel + Inertia.js (Fase 2): NUSA MAISON

## 1. Tujuan

Dokumen ini menjadi panduan teknis untuk mengangkat **NUSA MAISON** dari demo data statis Vercel (Fase 1) menjadi aplikasi produksi full-stack **Laravel 11/12 + Inertia.js + React + TypeScript** ketika dibeli atau dipesan oleh klien.

Karena Fase 1 menerapkan isolasi lapisan framework yang ketat, **komponen UI, token Tailwind, tipe TypeScript, laci Framer Motion, dan modul storytelling GSAP tidak perlu ditulis ulang**.

## 2. Matriks Pemakaian Ulang Kode

| Modul Fase 1 (`Next.js`) | Target Fase 2 (`Laravel + Inertia`) | Tindakan yang Diperlukan |
| :--- | :--- | :--- |
| `src/components/ui/*` | `resources/js/Components/ui/*` | Salin langsung (0 perubahan) |
| `src/components/storefront/*` | `resources/js/Components/storefront/*` | Salin langsung (sudah memakai adapter `AppLink` & `AppImage`) |
| `src/components/admin/*` | `resources/js/Components/admin/*` | Salin langsung (0 perubahan) |
| `src/lib/types.ts` | `resources/js/lib/types.ts` | Salin langsung (cocok dengan Laravel Resource) |
| `src/data/dictionary.ts` & `src/lib/currency.ts` | `resources/js/data/dictionary.ts`, `resources/js/lib/currency.ts` | Salin langsung |
| `src/components/adapters/*` | `resources/js/Components/adapters/*` | Tukar `next/link` -> `Link` `@inertiajs/react`; tukar navigasi -> `router` Inertia |
| `src/lib/repository.ts` & `src/providers/*` | Controller Laravel + Inertia `useForm` / `router` | Ganti overlay `localStorage` dengan Form Request Laravel & transaksi DB |
| `src/app/api/auth/*` + `middleware.ts` | Laravel Breeze / Fortify + Route Middleware | Ganti autentikasi env cookie dengan autentikasi database + RBAC |

## 3. Skema Database Target Laravel (PostgreSQL / MySQL)

1. **`categories`**: `id`, `slug` (unik), `name_json` (`{id, en}`), `description_json`, `sort_order`, `timestamps`.
2. **`products`**: `id`, `slug` (unik), `sku_prefix`, `category_id` (FK), `collection_tag`, `name_json`, `subtitle_json`, `description_json`, `composition_json`, `care_json`, `origin_json`, `model_fit_json`, `price_idr` (unsignedBigInteger), `price_usd` (unsignedInteger), `featured`, `status` (enum), `measurements_json`, `timestamps`.
3. **`product_colorways`**: `id`, `product_id` (FK), `code`, `label_json`, `hex`, `sort_order`, `timestamps`.
4. **`product_variants`**: `id`, `product_id` (FK), `colorway_id` (FK), `size`, `sku` (unik), `stock` (unsignedInteger), `timestamps`.
5. **`product_media`**: `id`, `product_id` (FK), `colorway_id` (nullable FK), `src`, `alt_json`, `role`, `width`, `height`, `sort_order`, `timestamps`.
6. **`lookbooks`** & **`lookbook_pins`**: Pelat kampanye editorial yang terhubung ke `product_id` dan koordinat pin.
7. **`cms_sections`**: `id`, `key` (unik), `payload_json` (konten bab dwibahasa & jalur media), `updated_by`, `timestamps`.
8. **`promo_codes`**: `id`, `code` (unik), `type`, `value`, `min_subtotal_idr`, `active`, `description_json`, `expires_at`, `timestamps`.
9. **`orders`** & **`order_items`**: Snapshot permanen data pelanggan, jenis kurir, kemasan kado/catatan ucapan, mata uang transaksi, status pembayaran (`unpaid`, `paid`, `failed`), status pemenuhan, dan item pesanan.

## 4. Standar Arsitektur Backend Laravel

Mengikuti praktik terbaik Laravel 11/12:
- **Konfigurasi Bootstrap:** Daftarkan middleware kustom (`AdminRoleMiddleware`, `HandleInertiaRequests`) dan penanganan galat terpusat di `bootstrap/app.php`.
- **Disiplin Konfigurasi:** Baca seluruh kunci payment gateway dan kurir lewat `config('services.*')` (panggil `env()` hanya di dalam `config/*.php`).
- **Controller Ramping & Action Class:**
  - `Storefront/HomeController` -> mengembalikan `Inertia::render('Storefront/Home', [...])`.
  - `Storefront/CheckoutController@store` -> validasi via `CheckoutRequest`, memanggil `CreateOrderAction` di dalam `DB::transaction()` dengan `ProductVariant::lockForUpdate()` agar stok tidak pernah minus akibat checkout bersamaan.
  - `Admin/ProductController` -> validasi via `StoreProductRequest` / `UpdateProductRequest` dan ubah output memakai `ProductResource` (`JsonResource`) agar sesuai 1:1 dengan kontrak `Product` di TypeScript.
- **Pencegahan Query N+1:** Selalu gunakan eager loading `Product::with(['category', 'colorways', 'variants', 'media'])` pada rute katalog dan detail produk.
- **Integrasi Pembayaran:** Pasang pembuatan token Midtrans Snap / Xendit Invoice / Stripe PaymentIntent di dalam `CreateOrderAction`, dan ubah `orders.payment_status` hanya melalui webhook yang sudah lolos verifikasi tanda tangan HMAC (`VerifyPaymentWebhookMiddleware`).
