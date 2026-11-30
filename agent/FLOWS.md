# Alur Pengguna, Alur Kerja CMS, dan State UI: NUSA MAISON

## 1. Alur Belanja Storefront

### Alur A: Storytelling Beranda Menuju Penemuan Busana

1. Pengunjung membuka `/` dan langsung melihat Bab 1 (Kampanye Hero) dengan foto LCP tajam serta satu CTA tegas (`Lihat Koleksi Musim Ini` / `View Autumn/Winter Collection`).
2. Aktivitas scroll mengalirkan pengunjung melewati Bab 2 (Asal-Usul Tekstil Atelier), Bab 3 (Kurasi Busana Utama galeri horizontal di desktop / carousel sentuh di mobile), Bab 4 (Pelat Editorial Shop the Look), dan Bab 5 (Penutup Rumah Mode).
3. Mengklik kartu produk di Bab 3 mengarah ke `/products/[slug]`; mengklik pin lookbook atau tombol lookbook mobile di Bab 4 membuka laci **Lihat Busana pada Tampilan Ini** yang menampilkan setiap busana di foto tersebut lengkap dengan tautan langsung ke varian.

### Alur B: Penyaringan dan Pengurutan Katalog (`/collections`)

1. Pengunjung membuka `/collections` atau `/collections/[category]`.
2. Memilih saringan melalui bar utilitas horizontal (desktop) atau laci **Saring & Urutkan** (mobile):
   - Kategori (`Semua`, `Outerwear`, `Tailoring & Atasan`, `Celana`, `Kulit & Objek`)
   - Ukuran (`XS`, `S`, `M`, `L`, `XL`, `OS`)
   - Warna (`Obsidian`, `Soga Earth`, `Raw Ecru`, `Deep Indigo`)
   - Urutkan (`Unggulan`, `Terbaru`, `Harga: Terendah`, `Harga: Tertinggi`)
3. Saringan aktif tersinkron ke parameter query URL agar tautan bisa dibagikan dan tombol kembali browser bekerja alami.
4. Tombol **Hapus Semua Saringan** mengembalikan katalog penuh.

### Alur C: Kamar Pas Digital dan Tambah ke Tas Belanja (`/products/[slug]`)

1. Pengunjung melihat galeri foto beresolusi tinggi (tumpukan editorial vertikal di desktop; galeri geser dengan titik indikator di mobile) dan dapat membuka tampilan zoom layar penuh.
2. Mengganti swatch warna: memperbarui label warna aktif, ketersediaan stok per ukuran, dan urutan foto galeri.
3. Membaca catatan tinggi model (`Model tinggi 179 cm mengenakan ukuran M`) dan membuka modal **Panduan Ukuran** dengan toggle satuan `cm` / `in`.
4. Memilih ukuran yang tersedia (`XS` sampai `XL`, atau `OS`). Ukuran yang habis tampil jelas dengan garis coret/warna redup dan atribut `disabled` (`cursor: not-allowed`) beserta teks status aksesibel.
5. Mengklik **Tambah ke Tas Belanja**:
   - Jika ukuran belum dipilih, muncul pesan pengingat non-warna-saja tepat di sebelah pemilih ukuran (`Silakan pilih ukuran terlebih dahulu`).
   - Jika valid, jumlah tas belanja bertambah, angka di header memberi feedback pegas ringan, dan **Laci Tas Belanja** meluncur masuk dari sisi kanan.

### Alur D: Laci Tas Belanja Geser Menuju Checkout Butik

1. Di dalam **Laci Tas Belanja**:
   - Ubah jumlah (`-` / `+`) dibatasi oleh stok varian nyata, atau hapus item.
   - Lihat indikator progres **Gratis Ongkir Berasuransi** (ambang batas bisa diatur di Pengaturan CMS, bawaan `Rp 4.500.000` / `$290`).
   - Rekomendasi padu padan ringkas (`Lengkapi Siluet`) menampilkan satu produk pelengkap yang belum ada di tas.
2. Klik **Lanjut ke Pembayaran** -> `/checkout`.
3. **Checkout Fokus (`/checkout`):**
   - Header disederhanakan tanpa distraksi (wordmark NUSA MAISON + tautan `Kembali ke Tas` + penanda bahasa/mata uang).
   - **Langkah 1 (Kontak Tamu & Alamat Pengiriman):** Nama lengkap, email, nomor HP/WhatsApp, alamat lengkap, kota, kode pos, negara. Validasi Zod langsung saat blur/submit.
   - **Langkah 2 (Kurir & Kemasan Atelier):**
     - Kurir Standar Berasuransi (Gratis di atas ambang belanja, selain itu tarif datar) vs Kurir Ekspres White-Glove.
     - Opsi centang **Kemasan Kado Linen Gratis** + kolom kartu ucapan cetak (maksimal 160 karakter).
   - **Langkah 3 (Kode Promo & Simulasi Pembayaran):**
     - Kolom kode promo yang dapat dibuka (contoh: `ATELIER10` untuk diskon 10%), langsung memotong total atau menampilkan pesan galat spesifik (`Kode tidak dikenal atau tidak aktif`).
     - Pilihan metode bayar simulasi: Simulasi Kartu, Simulasi QRIS / Virtual Account, atau Concierge Atelier (ringkasan WhatsApp).
     - Catatan jujur mode demo yang menjelaskan tidak ada penagihan uang nyata pada Fase 1.
4. Klik **Buat Pesanan Simulasi** menyimpan pesanan ke penyimpanan lokal, mengosongkan tas belanja, dan mengarahkan ke `/orders/[orderNumber]`.
5. **Tanda Terima Butik (`/orders/[orderNumber]`):** Menampilkan nomor referensi (`NM-2026-XXXX`), rincian busana, alamat kirim, pratinjau kartu ucapan, tombol cetak (`window.print()`), dan tautan kembali ke `/collections`.

## 2. Alur Utilitas Global

- **Overlay Pencarian:** Dibuka lewat tombol Cari di header. Menyaring langsung berdasarkan nama produk ID/EN, subjudul, kategori, dan material lengkap dengan state kosong dan penutupan via `Escape`.
- **Laci Wishlist:** Menyimpan slug busana pilihan di `localStorage` agar pengunjung dapat membandingkan dan memindahkannya ke halaman produk atau tas belanja.
- **Toggle Dwibahasa (`ID` / `EN`):** Tersimpan di `localStorage`, memperbarui atribut `<html lang="id">` atau `<html lang="en">`, dan mengganti seluruh teks storefront maupun CMS tanpa memuat ulang halaman.
- **Toggle Mata Uang (`IDR` / `USD`):** Tersimpan di `localStorage`, menghitung ulang tampilan harga, total keranjang, ambang gratis ongkir, dan ringkasan checkout dengan angka `tabular-nums`.
- **Toggle Tema (`Kapur` Terang / `Jelaga` Gelap):** Memperbarui `<meta name="color-scheme">` dan `localStorage`, dibungkus `document.startViewTransition()` jika didukung dan diizinkan oleh `prefers-reduced-motion`.

## 3. Alur Kerja Admin CMS (`/admin/*`)

1. **Autentikasi (`/admin/login`):**
   - Admin mengirim email dan kata sandi -> `POST /api/auth/login` memvalidasi terhadap env Vercel -> menyetel cookie `HttpOnly` -> redirect ke `/admin`.
   - Kredensial salah memunculkan banner galat aksesibel tanpa membocorkan kolom mana yang keliru.
2. **Ringkasan Operasional (`/admin`):**
   - Menampilkan angka nyata yang dihitung dari katalog dan pesanan saat ini: jumlah produk terbit, daftar varian stok menipis (dapat diklik langsung ke editor produk), jumlah pesanan demo menunggu, dan kode promo aktif.
3. **Manajer Produk & Varian (`/admin/products`):**
   - Cari dan saring busana berdasarkan kategori/status.
   - Panel editor untuk membuat atau mengubah produk (nama/deskripsi ID & EN, harga IDR & USD, status `published`/`draft`/`archived`, penanda unggulan, matriks stok per warna dan ukuran).
   - Tersimpan langsung ke overlay demo sehingga membuka `/collections` langsung menampilkan perubahan.
4. **Editor Beranda & Lookbook (`/admin/content`):**
   - Edit toggle dan teks dwibahasa bar pengumuman.
   - Edit label musim, judul, subjudul, tombol CTA hero, serta narasi Bab Asal-Usul.
   - Kelola pelat Lookbook dan pilih produk yang ditautkan.
5. **Manajer Pesanan (`/admin/orders`):**
   - Menampilkan sampel pesanan demo (berlabel `[Sampel Demo]`) bersama pesanan baru dari `/checkout`.
   - Klik baris pesanan untuk membuka laci detail (alamat kirim, catatan kado, daftar item) dan ubah status (`Menunggu` -> `Dikonfirmasi` -> `Dikemas` -> `Dikirim` -> `Dibatalkan`).
6. **Pengaturan Toko & Pemulihan (`/admin/settings`):**
   - Kelola kode promo (aktifkan/nonaktifkan, tambah kode baru).
   - Atur kurs fallback IDR/USD dan ambang gratis ongkir.
   - Pemilih tema 3 opsi (`Sistem`, `Terang`, `Gelap`).
   - Tombol **Reset Data Demo** (dengan dialog konfirmasi eksplisit) untuk memulihkan katalog, konten CMS, promo, dan pesanan sampel ke kondisi awal.

## 4. Matriks Wajib State UI (Kepatuhan R-27)

Setiap tampilan berbasis data wajib memiliki ketiga state berikut:

| Tampilan | State Kosong (Empty) | State Memuat (Loading) | State Galat (Error) |
| :--- | :--- | :--- | :--- |
| Katalog PLP | Menjelaskan tidak ada busana cocok dengan saringan + tombol **Hapus Semua Saringan**. | Kartu shimmer netral berasio `3:4` persis (nol CLS). | Menjelaskan katalog gagal dimuat + tombol **Muat Ulang Katalog**. |
| Overlay Pencarian | Tampilan awal menyarankan 4 kategori nyata; hasil nihil menyebut kata kunci + tombol **Hapus Pencarian**. | Teks status halus (`Mencari di arsip...`). | Pesan pemulihan jelas disertai tombol coba lagi. |
| Tas Belanja | Menjelaskan tas masih kosong + tautan **Lihat Koleksi Musim Ini**. | Placeholder layout laci saat hidrasi data. | Pemberitahuan inline jika jumlah melebihi stok varian tersedia. |
| Form Checkout | Formulir bersih dengan placeholder jujur (`Nama lengkap Anda`, `nama@domain.com`). | Tombol nonaktif bertuliskan `Memproses pesanan simulasi...` untuk mencegah kirim ganda. | Pesan validasi per kolom (`aria-describedby`, `role="alert"`) + ringkasan galat. |
| Tabel Admin | Menjelaskan penyebab daftar kosong + satu tombol aksi utama (**Tambah Produk** atau **Pulihkan Data Demo**). | Baris kerangka (skeleton) sesuai lebar kolom asli. | Banner galat menyebut penyebab (contoh: sesi berakhir -> tombol **Masuk Kembali**). |
