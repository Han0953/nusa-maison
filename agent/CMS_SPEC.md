# Spesifikasi Fungsional CMS: NUSA MAISON

## 1. Mode Desain Admin

Admin CMS (`/admin/*`) menerapkan **Product Mode** (`ENERGY 1 / RHYTHM 1 / MOTION 1`):
- Mengutamakan kecepatan kerja, kepadatan tabel yang mudah dipindai, lencana status yang jelas (teks + ikon, tidak pernah warna saja), serta navigasi yang konsisten.
- Menggunakan token tema Terang (`Kapur`) dan Gelap (`Jelaga`) yang sama dengan storefront, dilengkapi tautan cepat **Lihat Storefront** dan pengaman **Reset Data Demo**.
- Shell navigasi responsif: sidebar yang dapat dilipat di desktop (`>= 1024px`) dengan atribut `aria-expanded`, berubah menjadi bilah atas ringkas + laci navigasi aksesibel (tutup via `Escape`, fokus kembali ke tombol pemicu) di mobile dan tablet.

## 2. Modul dan Kapabilitas CMS

### 2.1 Ringkasan Operasional (`/admin`)
Menampilkan metrik nyata yang dihitung langsung dari state toko aktif (nol angka karangan):
- Jumlah SKU Katalog Aktif & Daftar Varian Stok Menipis (`stock <= 3`).
- Jumlah Pesanan Sesi & Total Nilai Pesanan (mengikuti mata uang aktif `IDR / USD`).
- Jumlah Kode Promo Aktif & Status Konten Beranda.
- Antrean aksi cepat: daftar pesanan terbaru yang perlu pembaruan status pemenuhan (`Menunggu` -> `Dikonfirmasi` -> `Dikemas` -> `Dikirim`).

### 2.2 Manajer Produk dan Varian (`/admin/products`)
CRUD lengkap melalui repositori katalog (`src/lib/repository.ts`, disimpan di `localStorage` pada Fase 1 dan Eloquent pada Fase 2):
- **Tampilan Daftar:** Cari berdasarkan SKU atau nama, saring berdasarkan Kategori atau Status (`Terbit`, `Draf`, `Arsip`), menampilkan gambar mini `.webp`, harga, total stok seluruh ukuran, dan kontrol cepat ubah status.
- **Editor Produk (Laci Samping atau Sub-Tampilan):**
  - Input dwibahasa berdampingan atau bertab (`ID` / `EN`) untuk Nama, Subjudul, Deskripsi, Asal Bahan, Instruksi Perawatan, dan Catatan Model.
  - Input angka harga `IDR` dan `USD` (dengan perhitungan otomatis opsional berdasarkan kurs pengaturan).
  - **Pembuat Varian:** Tambah/hapus varian warna (label ID/EN, kode hex swatch, jalur gambar `.webp` studio/model/detail, serta matriks stok per ukuran).
  - **Pemilih Padu Padan:** Pilih hingga 3 produk terkait (`pairedProductIds`) untuk bagian *"Lengkapi Siluet"*.

### 2.3 Editor Editorial & Beranda (`/admin/content`)
Memungkinkan pemilik toko memperbarui konten etalase tanpa menyentuh kode:
- **Bar Pengumuman:** Toggle aktif/nonaktif, teks dwibahasa (`ID/EN`), dan tautan tujuan.
- **Bab Storytelling Beranda (Bab 1 hingga Bab 5):** Edit label musim, judul, narasi, teks CTA, tautan CTA, dan jalur gambar `.webp` hero maupun editorial dengan validasi dwibahasa langsung.
- **Manajer Lookbook:** Tambah atau ubah pelat Lookbook, kode bab (`LOOK 01`), takarir, serta kelola daftar produk pada fitur **Belanja Tampilan Ini**.

### 2.4 Manajer Pesanan & Pemenuhan (`/admin/orders`)
- Memulai dengan 1 sampel pesanan demo berlabel tegas (`NM-2026-0001 [SAMPEL DEMO]`) agar tabel langsung terbaca saat dievaluasi, dan setiap pesanan baru dari `/checkout` langsung masuk ke bagian teratas.
- Mengklik baris pesanan membuka **Laci Detail Pesanan**: alamat kirim pelanggan, jenis kurir, opsi kemasan kado & kartu ucapan, daftar SKU, serta dropdown pembaruan status (`pending`, `confirmed`, `packed`, `shipped`, `cancelled`).

### 2.5 Pengaturan Toko & Kode Promo (`/admin/settings`)
- **Aturan Mata Uang & Ongkir:** Edit kurs fallback `IDR per USD`, ambang gratis ongkir, tarif kurir standar, tarif kurir ekspres, dan nomor WhatsApp Concierge.
- **Kode Promo:** Aktifkan/nonaktifkan kode bawaan (`ATELIER10` untuk diskon 10%) atau buat kode promo baru dengan persentase diskon dan minimal belanja.
- **Kontrol Sandbox Demo:** Tombol **Reset Semua Data Demo ke Bawaan Awal** yang dilindungi dialog konfirmasi eksplisit sebelum menghapus perubahan `localStorage`.

## 3. Daftar Periksa State UI CMS (Kepatuhan R-27)

Setiap tabel dan formulir CMS menerapkan tiga state wajib:
1. **State Memuat:** Label jelas (`Memuat inventaris katalog...`) disertai baris kerangka yang ukurannya cocok dengan tabel asli.
2. **State Kosong:** Menjelaskan alasan daftar kosong (contoh: `Tidak ada busana cocok dengan kata 'sutra' di kategori Outerwear`) ditambah satu tombol pemulihan langsung (`Hapus pencarian` atau `Tambah produk pertama`).
3. **State Galat:** Validasi inline per kolom yang terikat ke `id` input lewat `aria-describedby`, plus banner pemulihan jika kuota penyimpanan penuh atau sesi login berakhir.
