# Spesifikasi Aset Visual dan Pipeline Media WebP: NUSA MAISON

## 1. Arah Seni Fotografi dan Preamble Gaya Terpadu

Agar seluruh gambar hasil generate terlihat seperti **satu pemotretan kampanye butik yang utuh** (bukan kumpulan gambar AI acak), setiap prompt pembuatan gambar wajib diawali oleh satu preamble gaya fotografi yang sama persis. Seluruh visual bersifat fotografis (bukan ilustrasi 3D clay, bukan render plastik mengilap, bukan neon).

### Preamble Gaya Fotografi Utama (Dipakai Sama Persis di Setiap Prompt)

*(Disimpan dalam Bahasa Inggris agar model generator gambar menghasilkan konsistensi film dan pencahayaan paling akurat):*

> Editorial luxury fashion photography shot on medium-format 120mm film (Kodak Portra 400 grain, subtle natural highlight roll-off), soft directional overcast daylight inside a minimalist architectural limestone and raw teak atelier in Jakarta. Muted archival palette of warm limestone off-white, deep volcanic charcoal, natural soga terracotta, and raw unbleached ecru. Authentic natural fabric texture showing fine handwoven ATBM cotton lurik slubs, matte raw silk drape, and vegetable-tanned leather grain. Quiet, poised editorial posture, uncluttered architectural backdrop, zero text, zero watermarks, zero logos, zero studio neon glows.

### Aturan Kualitas Visual (Gerbang Media Anti-Slop)

- **Nol Teks di Dalam Gambar:** Jangan pernah membakar judul, harga, atau nama brand ke dalam gambar; seluruh tipografi dirender dalam HTML semantik.
- **Inspeksi Visual Wajib:** Periksa setiap gambar PNG hasil generate sebelum dikonversi ke `.webp`. Ulangi generate jika ditemukan artefak AI (jari aneh, kancing meleleh, tekstur kain plastik, atau warna latar yang keluar dari palet kapur/batu).
- **Latar Ramah Dua Tema:** Foto studio produk menggunakan latar batu kapur hangat netral (kisaran `#EAE6DE`) sehingga menyatu elegan di tema Terang (*Kapur*) maupun Gelap (*Jelaga*) tanpa kotak putih menyilaukan `#FFFFFF` di mode gelap.

## 2. Pipeline Konversi Wajib ke `.webp`

Gambar mentah hasil generate (`.png` / `.jpg`) **tidak boleh** dimasukkan langsung ke `public/images/` atau dikirim ke produksi. Seluruh file wajib diproses melalui `scripts/convert-to-webp.mjs` berbasis `sharp`:

### Target Dimensi dan Anggaran Ukuran File

| Kategori Aset | Rasio Aspek | Lebar Output (px) | Tinggi Output (px) | Kualitas WebP | Target Ukuran File |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Pelat Hero Desktop | `16:10` | `1920` | `1200` | `82` | `<= 220 KB` |
| Pelat Hero Mobile | `3:4` | `900` | `1200` | `82` | `<= 130 KB` |
| Pelat Editorial / Asal Tekstil | `4:3` | `1440` | `1080` | `82` | `<= 160 KB` |
| Foto Produk Studio & On-Model | `3:4` | `960` | `1280` | `82` | `<= 110 KB` |
| Pelat Lookbook Penuh | `4:5` | `1280` | `1600` | `82` | `<= 170 KB` |

### Kontrak Script Konversi (`scripts/convert-to-webp.mjs`)

1. Membaca file PNG/JPG mentah dari folder staging lokal (`.asset-staging/`, masuk `.gitignore`).
2. Mengubah ukuran secara proporsional memakai `sharp.resize(width, height, { fit: 'cover', position: 'attention' })` tanpa merusak rasio aspek.
3. Menghapus metadata/EXIF (`rotate()` dulu untuk menjaga orientasi, lalu strip metadata bawaan).
4. Menghasilkan `.webp` dengan opsi `{ quality: 82, effort: 6, smartSubsample: true }` ke direktori `public/images/...`.
5. Mencetak ukuran file akhir (KB) dan memastikan nol file `.png`/`.jpg` tersisa di `public/images/`.

## 3. Daftar Manifest Aset Lengkap (Cakupan Fase 1)

Untuk menyajikan tampilan yang kaya namun tetap ringan di jaringan mobile, Fase 1 menghasilkan **27 foto `.webp` yang saling serasi**:

### 3.1 Pelat Kampanye & Storytelling (`public/images/hero/` & `public/images/editorial/`)

1. `hero-aw26-desktop.webp` (`16:10`): Potret kampanye arsitektural menampilkan Mantel Beskap Soga & celana lipit lebar di halaman batu kapur bercahaya lembut (subjek sedikit di kanan agar ruang kosong kiri menampung judul H1 dengan bersih).
2. `hero-aw26-mobile.webp` (`3:4`): Komposisi vertikal siluet kampanye yang sama, dirancang khusus untuk layar ponsel dengan ruang lega di bawah bagi scrim judul.
3. `provenance-lurik-macro.webp` (`4:3`): Foto makro jarak dekat helai benang tenun lurik ATBM dan kain celupan soga alami di atas permukaan kayu jati mentah.
4. `atelier-close.webp` (`16:10`): Ruang ganti atelier minimalis dengan busana tergantung rapi pada rel besi hitam matte di depan dinding plester kapur bertekstur.

### 3.2 Pelat Lookbook (`public/images/lookbook/`)

5. `lookbook-01-beskap.webp` (`4:5`): Tampilan penuh memadukan Mantel Beskap Soga + Celana Lipit Lebar + Tas Tote Kulit Nabati.
6. `lookbook-02-jelaga.webp` (`4:5`): Siluet monokrom gelap memadukan Mantel Sutra Jelaga + Kemeja Luar Lurik Klaten + Celana Lurus Tenun.
7. `lookbook-03-kapur.webp` (`4:5`): Siluet siang hari halaman atelier memadukan Jaket Tailoring Kapur + Tunik Sutra Alam + Dompet Kartu Lipat Soga.

### 3.3 Foto Katalog Produk (`public/images/products/`)

Masing-masing dari 10 busana utama memiliki minimal **2 file `.webp`** (Foto studio utama bersih + foto on-model / detail sekunder untuk hover swap & galeri PDP, total 20 gambar):
- `soga-beskap-coat-01.webp`, `soga-beskap-coat-02.webp`
- `jelaga-silk-coat-01.webp`, `jelaga-silk-coat-02.webp`
- `kapur-tailored-jacket-01.webp`, `kapur-tailored-jacket-02.webp`
- `lurik-overshirt-01.webp`, `lurik-overshirt-02.webp`
- `tarum-poplin-shirt-01.webp`, `tarum-poplin-shirt-02.webp`
- `sutra-draped-tunic-01.webp`, `sutra-draped-tunic-02.webp`
- `pleated-wide-trouser-01.webp`, `pleated-wide-trouser-02.webp`
- `tenun-column-trouser-01.webp`, `tenun-column-trouser-02.webp`
- `atelier-leather-tote-01.webp`, `atelier-leather-tote-02.webp`
- `soga-card-case-01.webp`, `soga-card-case-02.webp`

## 4. Aturan Prioritas Muat Gambar & Core Web Vitals (R-40 & `optimize-image-priority`)

- **Dimensi Intrinsik Wajib:** Setiap `<img>` menyertakan atribut `width`, `height`, serta CSS `aspect-ratio` yang cocok untuk mencegah pergeseran layout (CLS = 0).
- **Gambar LCP Hero:** Dirender langsung sebagai `<img>` HTML (atau `<picture>` pemilih sumber desktop/mobile `.webp`) dengan `fetchpriority="high"` dan `decoding="async"`. **Jangan pernah** memasang `loading="lazy"` pada gambar hero. Batasi `fetchpriority="high"` maksimal 1 gambar per halaman (Hero di `/`, foto galeri pertama di `/products/[slug]`).
- **Gambar di Bawah Lipatan (Below the Fold):** Gunakan `loading="lazy"` saja (jangan digabung `fetchpriority="low"` agar browser memuatnya pada prioritas normal saat didekati scroll).
- **Gambar Tersembunyi di Atas Lipatan:** Foto hover sekunder dan slide carousel non-aktif memakai `fetchpriority="low"` dan `loading="lazy"` agar tidak merebut bandwidth gambar LCP utama.
