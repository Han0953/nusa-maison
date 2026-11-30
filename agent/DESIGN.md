# Spesifikasi Sistem Desain: NUSA MAISON

## 1. Design Read dan Dial Karakter Visual

- **Storefront (Brand Mode):** Dibaca sebagai etalase luxury fashion kontemporer Nusantara untuk pembeli mobile dan desktop yang teliti, dengan bahasa visual editorial arsitektural, dial **ENERGY 2 / RHYTHM 3 / MOTION 3**.
- **Admin CMS (Product Mode):** Dibaca sebagai ruang kerja operasional internal bagi merchandiser dan pemilik butik, dengan gaya utilitarian berbasis tabel yang tenang, dial **ENERGY 1 / RHYTHM 1 / MOTION 1**.

### Motif Identitas dan Prinsip Penggerak

- **Disiplin Satu Titik Fokus:** Setiap layar memiliki satu objek utama yang jelas (satu foto kampanye hero, satu detail tenunan, satu panel editor aktif). Kontrol sekunder mundur ke warna batu netral.
- **Whitespace sebagai Struktur:** Ruang kosong yang lega dipakai untuk memisahkan bab narasi dan membingkai siluet busana, bukan sekadar sisa ruang.
- **Satu Aksen Terukur:** **Soga Terracotta** (`#8C4A27` di Terang, `#D4895C` di Gelap), terinspirasi dari pewarna alami kulit kayu soga Jawa, hanya muncul pada momen penting: indikator aktif, tautan editorial utama, dan penanda konfirmasi. Tidak disebar ke semua border atau ikon.
- **Motif Identitas:** Garis arsitektural tipis `1px` ala pola jahit dipadukan sudut tajam `0px` sampai `2px` (merujuk pada label kain tenun dan lembar pola busana) serta benang vertikal halus yang menyambungkan 5 bab beranda.

## 2. Palet Warna dan Kontras WCAG 2.2 AA Terverifikasi

Palet inti dibatasi maksimal 2 keluarga warna netral (Kapur / Jelaga) ditambah 1 warna aksen budaya (Soga Terracotta), sesuai aturan R-29. Seluruh pasangan teks dan batas kontrol di bawah ini sudah dihitung secara numerik menggunakan rumus luminansi relatif WCAG 2.x (bukan perkiraan mata).

### 2.1 Tema Terang: Kapur (Archival Limestone)

| Token | Hex | Peran | Pasangan & Rasio Terverifikasi | Status WCAG |
| :--- | :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F6F4EF` | Latar utama halaman (nuansa katun ATBM alami) | Latar dasar | N/A |
| `--bg-surface` | `#ECE9E1` | Permukaan kartu, bar saringan, panel sekunder | Permukaan dasar | N/A |
| `--bg-elevated` | `#FDFCFA` | Laci tas belanja, modal Panduan Ukuran, popover | Permukaan terangkat | N/A |
| `--ink-primary` | `#161513` | Judul, nama busana, harga, tombol utama | di atas `#F6F4EF`: **16.60:1** | AA Normal PASS |
| `--ink-secondary` | `#545049` | Takarir, metadata, instruksi perawatan, label sekunder | di atas `#F6F4EF`: **7.29:1** / di atas `#ECE9E1`: **6.61:1** | AA Normal PASS |
| `--border-subtle` | `#D6D1C6` | Garis pemisah editorial tipis (non-interaktif) | Garis dekoratif | N/A |
| `--border-control` | `#736E65` | Garis input, kotak ukuran, cincin fokus keyboard | di atas `#F6F4EF`: **4.61:1** | AA UI (>=3:1) PASS |
| `--accent` | `#8C4A27` | Soga Terracotta (aksen terpilih, state aktif) | di atas `#F6F4EF`: **6.12:1** / di atas `#ECE9E1`: **5.54:1** | AA Normal PASS |
| `--accent-ink` | `#FDFCFA` | Teks di atas permukaan `--accent` solid | di atas `#8C4A27`: **6.56:1** | AA Normal PASS |
| `--status-error` | `#A62626` | Galat validasi, penanda stok habis (wajib dengan teks) | di atas `#F6F4EF`: **6.53:1** | AA Normal PASS |
| `--status-success` | `#245C3E` | Pesanan terkonfirmasi, gratis ongkir aktif (dengan teks) | di atas `#F6F4EF`: **7.14:1** | AA Normal PASS |

### 2.2 Tema Gelap: Jelaga (Volcanic Obsidian)

| Token | Hex | Peran | Pasangan & Rasio Terverifikasi | Status WCAG |
| :--- | :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#0E0D0C` | Latar gelap utama (nuansa kayu jati bakar / obsidian) | Latar dasar | N/A |
| `--bg-surface` | `#181614` | Panel sekunder, bingkai foto produk, baris tabel | Permukaan dasar | N/A |
| `--bg-elevated` | `#221F1C` | Laci, modal, menu mengambang | Permukaan terangkat | N/A |
| `--ink-primary` | `#F3EFE6` | Judul, nama produk, harga (gading sutra alam) | di atas `#0E0D0C`: **16.92:1** | AA Normal PASS |
| `--ink-secondary` | `#B5AFA4` | Takarir, metadata, panduan perawatan | di atas `#0E0D0C`: **8.91:1** / di atas `#181614`: **8.28:1** | AA Normal PASS |
| `--border-subtle` | `#2E2A26` | Garis pemisah editorial tipis (non-interaktif) | Garis dekoratif | N/A |
| `--border-control` | `#7A746B` | Garis input, pemilih ukuran, cincin fokus | di atas `#0E0D0C`: **4.20:1** | AA UI (>=3:1) PASS |
| `--accent` | `#D4895C` | Warm Soga Amber (aksen terkalibrasi mode gelap) | di atas `#0E0D0C`: **6.96:1** / di atas `#181614`: **6.47:1** | AA Normal PASS |
| `--accent-ink` | `#0E0D0C` | Teks di atas permukaan `--accent` solid | di atas `#D4895C`: **6.96:1** | AA Normal PASS |
| `--status-error` | `#F07575` | Galat validasi (selalu disertai teks/ikon) | di atas `#0E0D0C`: **6.94:1** | AA Normal PASS |
| `--status-success` | `#6DC493` | Status terkonfirmasi (selalu disertai teks/ikon) | di atas `#0E0D0C`: **9.22:1** | AA Normal PASS |

### 2.3 Aturan Teks di Atas Fotografi (R-25)

Jangan pernah menempatkan teks terang langsung di atas foto editorial tanpa *gradient scrim* terlokalisasi tepat di belakang area teks (jangan memakai lapisan gelap kusam menutup seluruh foto). Pastikan area paling terang di belakang teks tetap mencapai kontras minimal 4.5:1.

## 3. Sistem Tipografi

### Pasangan Font dan Alasan Brand (R-06)

- **Serif Display & Editorial:** **Cormorant Garamond** (bobot `400`, `500`, `600`, serta italic `400`). Dipilih karena kontras garis tipis-tebalnya selaras dengan buku arsip couture dan publikasi mode kelas atas.
- **Sans UI, Isi, Harga, dan CMS:** **Plus Jakarta Sans** (bobot `400`, `500`, `600`). Dirancang di Indonesia oleh Tokotype, memberi ikatan karakter Nusantara yang autentik sekaligus sangat terbaca untuk teks dwibahasa ID/EN serta mendukung `font-variant-numeric: tabular-nums` agar angka harga IDR/USD sejajar rapi.
- **Larangan:** Tidak ada judul besar memakai font monospace, dan tidak ada label kapital lebar (`HOW IT WORKS`, `FEATURES`) di atas setiap seksi. Label *eyebrow* muncul maksimal satu kali per tiga seksi.

### Skala Tipografi Fluida Mobile-First (`clamp()`)

| Peran | Token | Nilai Fluida (375px ke 1440px) | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- |
| Hero H1 | `--text-hero` | `clamp(2.35rem, 6vw, 5.25rem)` | `1.02` | `-0.02em` |
| Judul Bab H2 | `--text-display` | `clamp(1.75rem, 3.6vw, 3.25rem)` | `1.08` | `-0.015em` |
| Judul Seksi / Produk H3 | `--text-title` | `clamp(1.25rem, 2vw, 1.75rem)` | `1.2` | `-0.01em` |
| Teks Editorial | `--text-body` | `clamp(0.95rem, 1.1vw, 1.05rem)` | `1.65` | `0` |
| Harga & Angka UI | `--text-price` | `0.9375rem` (`tabular-nums`) | `1.4` | `0.01em` |
| Label Mikro / Meta | `--text-meta` | `0.75rem` (minimal `12px`, tidak lebih kecil) | `1.4` | `0.06em` |

Panjang baris paragraf dibatasi `50ch` hingga `65ch` dan selalu rata kiri untuk teks multi-baris.

## 4. Ikon, Geometri, Elevasi, dan Batas Dosis

- **Sistem Ikon (R-04):** **Phosphor Icons** (`@phosphor-icons/react`) dengan `weight="light"` seragam (`18px` sampai `20px`). Dipilih sebagai alternatif yang lebih berkarakter dibanding gaya bulat bawaan Lucide agar serasi dengan garis benang tailoring. Setiap tombol hanya-ikon wajib memiliki `aria-label` dan `aria-hidden="true"` pada SVG. Nol emoji dekoratif di teks UI.
- **Hierarki Border Radius (R-11):** Arsitektur tajam dan terukur:
  - Kartu produk, bingkai foto, kontainer utama: `0px` (bingkai pelat cetak editorial).
  - Input formulir, tombol, kontrol admin: `2px` (pelunakan taktil tipis, bukan bentuk pil).
  - Swatch warna saja: `9999px` (bulat seperti kancing kain, kontras jelas dengan kotak ukuran).
- **Elevasi dan Bayangan (R-12):** Datar secara bawaan; hierarki dibangun lewat pembedaan permukaan (`--bg-canvas` ke `--bg-surface`) dan garis `1px`. Bayangan lembut (`0 16px 40px -12px rgba(22, 21, 19, 0.14)`) dibatasi hanya untuk lapisan mengambang (Cart Drawer, Modal Panduan Ukuran, Menu Sheet Mobile).
- **Batas Glassmorphism (R-10):** Maksimal **1 elemen saja**, yaitu header lengket storefront saat di-scroll (`backdrop-filter: blur(12px)` dengan opasitas permukaan 88%). Kartu, modal, dan panel admin tetap solid dan matte.
- **Batas Glow (R-13):** Nol efek pendar (glow) dekoratif di seluruh situs.

## 5. Implementasi Dua Tema dan Transisi Mulus

Mengikuti standar `modern-web-guidance` (`dark-mode-toggle` dan `same-document-transitions`):

1. **Meta Tag Berbasis Sistem:** `<meta name="color-scheme" content="light dark">` pada `<head>`.
2. **Script Inline Anti-FOUC:** Ditempatkan tepat setelah `<meta>` (tanpa `defer` maupun `type="module"`), dibungkus `try/catch`, menyinkronkan `localStorage.getItem('nusa-color-scheme') ?? 'light dark'` ke elemen `<meta>` sebelum render pertama.
3. **Pengikatan Cascade CSS:**
   ```css
   :root {
     color-scheme: light dark;
   }
   :root:has(> head > meta[name="color-scheme"][content="dark"]) {
     color-scheme: dark;
   }
   :root:has(> head > meta[name="color-scheme"][content="light"]) {
     color-scheme: light;
   }
   ```
   Seluruh token warna menggunakan `light-dark(...)` dilengkapi fallback atribut `[data-theme="dark"]` / `@media (prefers-color-scheme: dark)` agar tampilan tetap aman walau JavaScript gagal dimuat.
4. **Toggle 2-State di Header + 3-State di Pengaturan:**
   - Pada header/menu mobile storefront, tombol tema langsung membalik tampilan saat ini ke lawannya; jika target kembali sama dengan preferensi OS, kunci penyimpanan dihapus agar situs otomatis mengikuti sistem lagi.
   - Pada `/admin/settings`, tampilkan pilihan eksplisit `Sistem / Terang / Gelap`.
   - Sinkronisasi antar-tab menggunakan `window.addEventListener('storage', ...)`.
5. **Transisi Tema yang Mulus:**
   - Bungkus perubahan DOM tema di dalam `document.startViewTransition(() => applyTheme(next))` saat browser mendukung dan `prefers-reduced-motion: no-preference` aktif.
   - Beri transisi `::view-transition-new(root)` selama `360ms` dengan kurva `cubic-bezier(0.23, 1, 0.32, 1)` sehingga seluruh halaman berpindah warna secara halus tanpa pergeseran layout.
   - Fallback untuk browser lama: kelas sementara `.theme-transitioning` di `<html>` selama 300ms yang hanya mentransisikan `background-color`, `color`, dan `border-color` (bukan `* { transition: all }`) agar tidak mengganggu animasi GSAP/Framer Motion.
   - Pada `prefers-reduced-motion: reduce`, tema berubah seketika tanpa animasi.

## 6. Arsitektur Responsif Mobile-First (R-03)

Tampilan mobile adalah desain utama, bukan versi desktop yang diperkecil.

- **Tiga Register Tata Letak Eksplisit (Bukan Dua State):**
  - **Mobile (`< 640px`):** Bab editorial satu kolom, grid produk 2 kolom rapat di PLP, header lengket ringkas (`56px`) dengan tombol `Menu` berlabel + wordmark + jumlah tas belanja, serta laci navigasi penuh yang memuat kategori plus toggle ID/EN, IDR/USD, dan Tema.
  - **Tablet / Layar Menengah (`640px` sampai `1023px`):** Pelat editorial split 2 kolom, grid PLP 2 hingga 3 kolom, tata letak berdampingan galeri + panel beli pada PDP mulai `768px`.
  - **Desktop (`>= 1024px`):** Komposisi editorial 12 kolom asimetris (contoh: split 7/5, ritme bergantian 2 kolom dan 4 kolom), galeri PDP vertikal lengket.
- **Unit Viewport:** Pakai `min-h-[88svh]` atau `min-h-[100dvh]`, hindari `100vh` agar bilah alamat browser mobile tidak memotong CTA hero.
- **Target Sentuh dan Padanan Hover:** Setiap tombol, area klik swatch, pemilih ukuran, dan tautan menu memiliki area sentuh minimal `44px x 44px` dengan jarak minimal `8px` antarkontrol. Efek hover ganti gambar di desktop memiliki padanan geser/tap di layar sentuh (dibatasi dengan `@media (hover: hover) and (pointer: fine)`).
- **Nol Horizontal Overflow:** Tabel di Admin CMS dibungkus kontainer `overflow-x-auto` atau berubah menjadi kartu tumpuk di layar sempit.

## 7. Aksesibilitas dan Penanda Interaksi (R-32, R-39)

- **Aturan Kursor Dasar:** Ditetapkan satu kali di lapisan dasar `globals.css`: `cursor: pointer` pada seluruh `a[href], button:not(:disabled), summary, select:not(:disabled), label[for], [role="button"], [role="tab"], [role="switch"]`; `cursor: not-allowed` pada `:disabled` dan `[aria-disabled="true"]`.
- **Navigasi Keyboard:** Urutan `Tab` mengikuti urutan visual, indikator `:focus-visible` `2px solid var(--border-control)` terlihat jelas di kedua tema, tautan *Skip to content* di awal dokumen, serta focus trap di dalam Drawer/Modal yang mengembalikan fokus ke tombol pemicu saat `Escape` ditekan.
- **Kelengkapan State UI (R-27):** Setiap tampilan data (saringan PLP, Tas Belanja, Wishlist, Checkout, tabel Admin) wajib menyediakan state **Kosong**, **Memuat**, dan **Galat** yang menyebutkan penyebab dan aksi berikutnya.

## 8. Catatan Alasan Keputusan Desain (Kepatuhan R-31)

| Keputusan | Alasan Satu Baris |
| :--- | :--- |
| Kapur (`#F6F4EF`) + Jelaga (`#0E0D0C`) | Mengakar pada warna katun ATBM alami dan batu vulkanik sambil menjaga warna busana tetap menjadi pusat perhatian. |
| Aksen Soga Terracotta (`#8C4A27` / `#D4895C`) | Mengaitkan elemen interaktif dengan pewarna alami soga Jawa sekaligus lolos kontras WCAG AA >5.5:1 di kedua tema. |
| Cormorant Garamond + Plus Jakarta Sans | Memadukan karakter serif arsip mode dengan sans geometris buatan Indonesia yang rapi untuk teks ID/EN dan angka harga tabular. |
| Phosphor Light Icons | Memberi gaya ikon garis tipis yang selaras dengan bingkai editorial butik tanpa mengulang tampilan bawaan Lucide. |
| Bingkai Foto `0px` + Sudut Kontrol `2px` | Meniru proporsi buku lookbook cetak dan label kain tenun, membedakan template dari UI serba pil bawaan AI. |
| Grid Editorial Asimetris (RHYTHM 3) | Menjaga setiap bab beranda dan lookbook memiliki komposisi berbeda sehingga pengalaman scroll terasa seperti membalik arsip cetak. |
| Mode Produk Tenang di `/admin` (ENERGY 1) | Memisahkan kecepatan kerja operasional dari suasana editorial storefront agar admin dapat mengolah stok dan pesanan tanpa gangguan visual. |
