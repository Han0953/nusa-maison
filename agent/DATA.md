# Spesifikasi Model Data dan Seed Statis: NUSA MAISON

## 1. Strategi Data: Statis Dulu, Siap Relasional

Fase 1 berjalan tanpa database dengan menyimpan dataset seed TypeScript terstruktur di `src/data/` dan menimpa mutasi demo interaktif di `localStorage` peramban melalui antarmuka repositori. Setiap kontrak TypeScript dirancang sejajar dengan skema **Laravel Eloquent / PostgreSQL** pada Fase 2 agar migrasi tidak mengubah komponen UI.

### Lapisan Penyimpanan Fase 1

| Domain | Sumber Awal | Persistensi Interaktif (Demo) | Tabel Laravel Fase 2 |
| :--- | :--- | :--- | :--- |
| Kategori | `src/data/categories.ts` | Statis + overlay CMS (`localStorage`) | `categories` |
| Produk & Varian | `src/data/products.ts` | Statis + overlay CRUD CMS (`localStorage`) | `products`, `product_variants`, `product_media` |
| Bab Lookbook | `src/data/lookbooks.ts` | Statis + overlay CMS (`localStorage`) | `lookbooks`, `lookbook_items` |
| Konten Beranda CMS | `src/data/cms.ts` | Statis + overlay CMS (`localStorage`) | `cms_sections` |
| Kode Promo | `src/data/promos.ts` | Statis + overlay CRUD CMS (`localStorage`) | `promo_codes` |
| Tas Belanja & Wishlist | Kosong saat pertama buka | State klien (`localStorage`) | `carts`, `cart_items`, `wishlists` |
| Pesanan | `src/data/orders.ts` (sampel berlabel jelas) | Pesanan checkout baru + ubah status (`localStorage`) | `orders`, `order_items` |
| Sesi Admin | `process.env` Vercel | Cookie `HttpOnly` bertanda tangan HMAC | Laravel Sanctum / Session Guard |

## 2. Kontrak Domain TypeScript Inti

### 2.1 Tipe Teks Dwibahasa dan Mata Uang

```ts
export type Locale = 'id' | 'en';
export type Currency = 'IDR' | 'USD';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface MoneyAmount {
  idr: number; // Rupiah bulat, contoh: 4850000
  usd: number; // Dolar AS bulat, contoh: 310
}
```

Menyimpan harga `idr` dan `usd` secara eksplisit menghasilkan harga butik yang rapi (`Rp 4.850.000` dan `$310`, bukan angka janggal seperti `$304.83`), sambil tetap menyediakan kurs fallback yang dapat diatur di menu Pengaturan CMS untuk produk yang baru ditambahkan.

### 2.2 Skema Produk, Varian, dan Media

```ts
export type ProductCategorySlug =
  | 'outerwear'
  | 'tailoring-tops'
  | 'trousers'
  | 'leather-objects';

export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'OS';

export interface ProductMedia {
  id: string;
  src: string;          // Jalur relatif ke file .webp di /images/
  alt: LocalizedText;
  role: 'primary' | 'hover' | 'detail' | 'lookbook';
  width: number;
  height: number;
}

export interface ProductColorway {
  code: string;         // contoh: 'obsidian', 'soga-earth', 'raw-ecru', 'deep-indigo'
  label: LocalizedText;
  hex: string;          // Warna swatch
  mediaIds: string[];   // Urutan gambar galeri untuk warna ini
}

export interface ProductVariant {
  sku: string;          // contoh: 'NM-OUT-01-OBS-M'
  colorCode: string;
  size: GarmentSize;
  stock: number;        // 0 tampil sebagai habis / tidak tersedia
}

export interface Product {
  id: string;
  slug: string;
  skuPrefix: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  category: ProductCategorySlug;
  collectionTag: string; // contoh: 'ARSIP AW26'
  price: MoneyAmount;
  status: 'published' | 'draft' | 'archived';
  featured: boolean;
  description: LocalizedText;
  composition: LocalizedText;
  careInstructions: LocalizedText;
  originNote: LocalizedText;
  modelFitNote: LocalizedText; // contoh: 'Model tinggi 179 cm mengenakan ukuran M'
  measurementsCm: Record<string, Record<string, number>>; // Tabel ukuran dalam cm
  colorways: ProductColorway[];
  variants: ProductVariant[];
  media: ProductMedia[];
  pairedProductIds: string[]; // Referensi 'Lengkapi Siluet'
  createdAt: string;
}
```

### 2.3 Skema Lookbook Editorial dan Konfigurasi Beranda CMS

```ts
export interface LookbookPin {
  productId: string;
  xPercent: number; // Koordinat hotspot (0-100) untuk tampilan desktop
  yPercent: number;
}

export interface LookbookPlate {
  id: string;
  slug: string;
  chapterCode: string;
  title: LocalizedText;
  caption: LocalizedText;
  imageSrc: string;
  imageAlt: LocalizedText;
  width: number;
  height: number;
  pins: LookbookPin[];
}

export interface CmsHomepageConfig {
  announcementBar: {
    enabled: boolean;
    text: LocalizedText;
  };
  hero: {
    seasonLabel: LocalizedText;
    headline: LocalizedText;
    subheadline: LocalizedText;
    ctaLabel: LocalizedText;
    ctaHref: string;
    desktopImageSrc: string;
    mobileImageSrc: string;
  };
  provenanceAct: {
    title: LocalizedText;
    body: LocalizedText;
    materialCaption: LocalizedText;
    imageSrc: string;
  };
  atelierClose: {
    title: LocalizedText;
    body: LocalizedText;
    ctaLabel: LocalizedText;
    ctaHref: string;
    imageSrc: string;
  };
}
```

### 2.4 Skema Pesanan dan Kode Promo

```ts
export type OrderStatus = 'pending' | 'confirmed' | 'packed' | 'shipped' | 'cancelled';
export type DeliveryTier = 'standard_insured' | 'express_white_glove';
export type PaymentMethod = 'card_simulation' | 'qris_va_simulation' | 'concierge_whatsapp';

export interface OrderItem {
  productId: string;
  sku: string;
  name: LocalizedText;
  colorLabel: LocalizedText;
  size: GarmentSize;
  quantity: number;
  unitPrice: MoneyAmount;
  thumbnailSrc: string;
}

export interface Order {
  id: string;
  orderNumber: string; // contoh: 'NM-2026-0104'
  isDemoSample: boolean;
  status: OrderStatus;
  currency: Currency;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    addressLine: string;
    city: string;
    postalCode: string;
    country: string;
  };
  deliveryTier: DeliveryTier;
  giftPackaging: boolean;
  giftNote?: string;
  paymentMethod: PaymentMethod;
  promoCode?: string;
  subtotal: MoneyAmount;
  discount: MoneyAmount;
  shippingCost: MoneyAmount;
  total: MoneyAmount;
  items: OrderItem[];
  createdAt: string;
}

export interface PromoCode {
  code: string;          // contoh: 'ATELIER10'
  type: 'percentage' | 'fixed';
  value: number;         // 10 untuk 10%, atau nominal IDR
  minSubtotalIdr: number;
  active: boolean;
  description: LocalizedText;
}
```

## 3. Katalog Seed Kurasi Awal (10 Busana Utama)

Agar template terasa penuh, meyakinkan, dan ringan dimuat sambil menampilkan seluruh pola e-commerce fashion, Fase 1 memuat **10 produk terkurasi dalam 4 kategori**:

| No | Slug | Nama Produk (ID / EN) | Kategori | Bahan Utama | Harga (IDR / USD) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `soga-beskap-structured-coat` | Mantel Beskap Soga / Soga Structured Beskap Coat | `outerwear` | Tenun lurik katun ATBM padat, pewarna alami soga | Rp 6.850.000 / $440 |
| 2 | `jelaga-raw-silk-trench` | Mantel Sutra Jelaga / Jelaga Raw Silk Coat | `outerwear` | Sutra alam Garut tanpa pemutih, hasil akhir matte | Rp 7.400.000 / $475 |
| 3 | `kapur-double-breasted-jacket` | Jaket Tailoring Kapur / Kapur Tailored Jacket | `outerwear` | Campuran linen-wol terstruktur, kancing tanduk | Rp 5.200.000 / $335 |
| 4 | `lurik-atelier-overshirt` | Kemeja Luar Lurik Klaten / Klaten Lurik Overshirt | `tailoring-tops` | Tenun lurik garis vertikal ATBM Klaten | Rp 3.150.000 / $205 |
| 5 | `tarum-indigo-poplin-shirt` | Kemeja Poplin Tarum / Tarum Indigo Poplin Shirt | `tailoring-tops` | Katun poplin pilin padat celupan nila alami | Rp 2.650.000 / $170 |
| 6 | `sutra-draped-tunic` | Tunik Sutra Alam / Sutra Alam Draped Tunic | `tailoring-tops` | Sutra alam bobot sedang, plaket kancing tersembunyi | Rp 3.450.000 / $225 |
| 7 | `arsitektur-pleated-trouser` | Celana Lipit Lebar / Architectural Wide Trouser | `trousers` | Twill wol-katun tropis, lipit depan ganda | Rp 3.250.000 / $210 |
| 8 | `tenun-straight-column-pant` | Celana Lurus Tenun / Tenun Column Trouser | `trousers` | Twill katun tenun rapat, jatuhan lurus di mata kaki | Rp 2.950.000 / $190 |
| 9 | `kulit-atelier-tote` | Tas Tote Kulit Nabati / Vegetable-Tanned Atelier Tote | `leather-objects` | Kulit anak sapi samak nabati full-grain Jawa | Rp 5.900.000 / $380 |
| 10 | `soga-structured-cardholder` | Dompet Kartu Lipat Soga / Soga Folded Card Case | `leather-objects` | Kulit samak nabati jahit tangan benang linen | Rp 1.450.000 / $95 |

### Aturan Kejujuran Data Demo (Kepatuhan R-17, R-18, R-38)

- Tidak ada testimoni pelanggan fiktif atau rating bintang buatan.
- Tidak ada angka penjualan rekayasa ("10.000+ terjual") atau pancingan urgensi palsu ("Sisa 2 buah!").
- Setiap sampel pesanan bawaan di `/admin/orders` ditandai `isDemoSample: true` dan menampilkan label eksplisit `[Sampel Demo]` di Admin CMS.
- Kolom formulir kosong di checkout dan admin memakai placeholder deskriptif (`Nama lengkap Anda`, `nama@domain.com`), bukan nama orang palsu (`John Doe`).
