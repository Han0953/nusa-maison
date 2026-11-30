# Dokumen Kebutuhan Produk (PRD): NUSA MAISON

## 1. Identitas dan Tujuan Produk

**NUSA MAISON** adalah template e-commerce luxury fashion beserta CMS yang dapat dijual dan digunakan kembali (*reusable*), dirancang dengan karakter tailoring arsitektural kontemporer khas Nusantara.

Brand demo ini merepresentasikan rumah mode kontemporer Indonesia yang berakar pada kriya tekstil nyata: tenun lurik ATBM (Alat Tenun Bukan Mesin), sutra alam Garut, katun pewarna alami nila (indigo), kulit samak nabati Jawa, serta tailoring linen terstruktur. Setiap busana, catatan material, dan bab lookbook disusun sebagai koleksi yang koheren sehingga calon pembeli template dapat langsung melihat kualitas akhir sekaligus mudah melakukan *rebrand* untuk label fashion mereka sendiri.

### Model Komersial dan Pengiriman Bertahap

- **Fase 1 (Demo Interaktif di Vercel):** Berjalan menggunakan data seed TypeScript statis tanpa perlu setup database eksternal. Autentikasi admin divalidasi langsung terhadap environment variable Vercel. Keranjang belanja, wishlist, simulasi pesanan checkout, dan perubahan konten CMS tersimpan di peramban (`localStorage`) lengkap dengan tombol **Reset Data Demo** agar calon pembeli template bisa menguji seluruh alur secara langsung.
- **Fase 2 (Upgrade Produksi Klien):** Seluruh komponen UI React + TypeScript, token desain, dan kontrak data dirancang terisolasi dari framework sehingga dapat dipindahkan dengan mulus ke stack produksi **Laravel 11/12 + Inertia.js + React + TypeScript** berbasis PostgreSQL/MySQL, payment gateway (Midtrans/Xendit/Stripe), dan kalkulator ongkir.

## 2. Target Pengguna

1. **Pembeli Template dan Agency:** Menilai kualitas visual, responsivitas mobile, kehalusan animasi, dukungan dwibahasa/dua mata uang, serta kemudahan CMS pada demo live Vercel sebelum membeli atau memesan versi produksi Laravel.
2. **Pembeli Luxury Fashion (Persona Storefront):** Menjelajahi kampanye editorial, memeriksa asal bahan dan potongan busana, membandingkan warna dan ukuran tanpa gangguan visual, lalu menyelesaikan checkout dengan tenang di ponsel maupun desktop.
3. **Tim Operasional Butik dan Merchandiser (Persona CMS):** Mengelola katalog busana, stok per varian, bab lookbook musiman, konten hero beranda, kurs mata uang, kode promo, dan status pesanan melalui antarmuka admin yang bersih dan cepat.

## 3. Kapabilitas Utama

### 3.1 Storefront (Tampilan Publik)

- **Storytelling Scroll Beranda yang Menyambung:** Lima bab naratif di halaman beranda (`/`) yang mengalir berkesinambungan mulai dari kampanye pembuka, asal-usul tekstil, kurasi busana utama, tampilan editorial "Shop the Look", hingga penutup atelier.
- **Halaman Katalog / Product Listing Page (PLP):** Grid editorial asimetris dengan saringan kategori (`Outerwear`, `Tailoring & Atasan`, `Celana`, `Kulit & Objek`), saringan ukuran/warna/bahan, pengurutan tersinkron URL, serta pergantian foto sekunder saat hover di desktop dan tap/geser di mobile.
- **Halaman Detail Produk / Product Detail Page (PDP):** Galeri resolusi tinggi dengan fitur zoom, pemilih warna (swatch), pemilih ukuran berbasis stok nyata, catatan tinggi badan model, modal Panduan Ukuran (toggle `cm` / `in`), akordeon detail (`Komposisi & Perawatan`, `Potongan & Proporsi`, `Pengiriman & Retur`), tombol wishlist, serta rekomendasi padu padan ("Lengkapi Siluet").
- **Lookbook / Jurnal:** Foto kampanye musiman layar penuh dengan pin busana interaktif ("Belanja Tampilan Ini") yang terhubung langsung ke varian produk.
- **Halaman Atelier / Asal Material:** Cerita editorial mengenai pengerjaan kain (penenun lurik ATBM, sutra alam, pewarnaan soga/tarum) beserta penjelasan jujur untuk data demo template.
- **Tas Belanja Geser (Slide-Over Cart Drawer):** Dapat dibuka dari halaman mana pun tanpa memutus aktivitas browsing. Mendukung ubah jumlah barang, hapus item, indikator progres gratis ongkir berasuransi, opsi kemasan kado, dan tombol lanjut ke checkout.
- **Checkout Fokus dan Tanda Terima Butik:** Guest checkout bebas distraksi (kontak, alamat pengiriman, pilihan kurir, kemasan kado linen gratis beserta catatan ucapan, kode promo, simulasi metode pembayaran) yang berakhir di halaman tanda terima butik yang siap dicetak.
- **Preferensi Global:**
  - **Dwibahasa (`ID` / `EN`):** Menerjemahkan seluruh label UI, deskripsi busana, panduan perawatan, dan konten CMS demo secara instan.
  - **Dua Mata Uang (`IDR` / `USD`):** Menampilkan format Rupiah (`Rp`) dan Dolar AS (`$`) secara rapi menggunakan angka tabular (`tabular-nums`).
  - **Dua Tema (`Kapur` Terang / `Jelaga` Gelap):** Transisi tema mulus menggunakan View Transitions API dan variabel CSS, sekaligus menghormati preferensi sistem perangkat pengguna.

### 3.2 Admin CMS (Login via Environment Variable Vercel)

- **Autentikasi Berbasis Env (`/admin/login`):** Memvalidasi kredensial di sisi server terhadap `ADMIN_EMAIL` dan `ADMIN_PASSWORD` di Vercel, lalu menerbitkan cookie sesi `HttpOnly` bertanda tangan HMAC-SHA256.
- **Ringkasan Operasional (`/admin`):** Menampilkan angka nyata yang dihitung langsung dari data katalog dan pesanan aktif (jumlah produk terbit, varian stok menipis, pesanan demo masuk, kode promo aktif). Tanpa metrik rekayasa atau grafik hiasan.
- **Manajer Produk dan Varian (`/admin/products`):** Tambah, ubah, arsipkan, dan duplikasi produk; kelola judul/deskripsi dwibahasa, harga IDR/USD, swatch warna, stok per ukuran, serta jalur media `.webp`.
- **Editor Beranda dan Lookbook (`/admin/content`):** Ubah teks bar pengumuman, judul/subjudul/CTA/gambar hero, narasi bab editorial, dan tautan produk pada lookbook dengan pratinjau langsung di storefront.
- **Manajer Pesanan (`/admin/orders`):** Pantau pesanan yang dibuat dari checkout storefront (beserta sampel demo berlabel jelas), saring berdasarkan status (`Menunggu`, `Dikonfirmasi`, `Dikemas`, `Dikirim`, `Dibatalkan`), dan perbarui status pemenuhan.
- **Pengaturan Toko dan Kode Promo (`/admin/settings`):** Atur mata uang bawaan, kurs fallback IDR/USD, ambang gratis ongkir, daftar kode promo, pilihan tema, dan tombol **Reset Data Demo**.

## 4. Peta Situs dan Daftar Halaman

| Rute | Mode Desain | Fungsi Utama |
| :--- | :--- | :--- |
| `/` | Brand (Storefront) | Beranda storytelling editorial 5 bab yang saling menyambung |
| `/collections` | Brand (Storefront) | Katalog penuh dengan filter kategori, ukuran, warna, dan pengurutan |
| `/collections/[category]` | Brand (Storefront) | Katalog editorial khusus satu kategori |
| `/products/[slug]` | Brand (Storefront) | Halaman detail busana dengan galeri, panduan ukuran, dan varian |
| `/lookbook` | Brand (Storefront) | Tampilan kampanye musiman dengan laci "Belanja Tampilan Ini" |
| `/atelier` | Brand (Storefront) | Asal-usul material, catatan tailoring, dan filosofi perawatan |
| `/checkout` | Brand (Storefront) | Guest checkout fokus dengan kemasan kado dan simulasi bayar |
| `/orders/[orderNumber]` | Brand (Storefront) | Konfirmasi pesanan dan tanda terima butik yang bisa dicetak |
| `/policies` | Brand (Storefront) | Ketentuan pengiriman, retur gratis, privasi, dan syarat layanan |
| `/admin/login` | Product (CMS) | Halaman masuk admin tervalidasi environment server |
| `/admin` | Product (CMS) | Ringkasan operasional berbasis data nyata toko |
| `/admin/products` | Product (CMS) | Manajemen CRUD busana dan stok varian |
| `/admin/content` | Product (CMS) | Editor bab storytelling beranda dan lookbook |
| `/admin/orders` | Product (CMS) | Pelacakan pemenuhan pesanan demo |
| `/admin/settings` | Product (CMS) | Pengaturan toko, kode promo, dan reset data demo |

## 5. Kebutuhan Non-Fungsional dan Gerbang Kualitas

- **Mobile-First:** Setiap halaman dirancang lebih dulu untuk layar sempit (`360px` sampai `430px`) dengan navigasi mobile khusus, nol horizontal overflow, area sentuh minimal `44x44px`, dan breakpoint menengah khusus tablet (`640px` sampai `1023px`).
- **Bebas AI Slop:** Tanpa em dash di teks, tanpa statistik atau testimoni palsu, tanpa gradien ungu/biru bawaan, tanpa kartu 3 kolom seragam, tanpa tombol mati atau tautan navigasi kosong, serta menyediakan state Kosong, Memuat, dan Galat pada setiap tampilan data.
- **Performa dan Media:** Seluruh gambar hasil generate wajib dikonversi ke format `.webp` teroptimasi dengan dimensi intrinsik eksplisit (`width`/`height` dan `aspect-ratio`). Gambar LCP hero dirender sebagai `<img>` HTML standar dengan `fetchpriority="high"` dan tidak pernah memakai `loading="lazy"`.
- **Aksesibilitas:** Rasio kontras WCAG 2.2 AA terverifikasi secara numerik pada tema Terang dan Gelap, navigasi penuh via keyboard (`Tab`, `Enter`, `Space`, `Escape`), fokus terlihat jelas, kontrol HTML semantik, dan dukungan `prefers-reduced-motion` pada seluruh animasi GSAP maupun Framer Motion.

## 6. Di Luar Ruang Lingkup Fase 1

- Penagihan pembayaran nyata ke payment gateway (diganti dengan simulasi checkout transparan).
- Penyediaan database relasional eksternal atau unggah media ke object storage cloud (dikerjakan pada Fase 2 Laravel).
- Hierarki multi-role admin di luar kredensial admin utama pada environment variable Vercel.
