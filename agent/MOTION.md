# Spesifikasi Animasi dan Storytelling Scroll: NUSA MAISON

## 1. Filosofi Gerak dan Pembagian Tugas Library

Animasi bertugas membangun ritme cerita di storefront dan memberi kejelasan arah ruang pada antarmuka. Seluruh gerak wajib berjalan mulus di ponsel kelas menengah (anggaran frame `<= 8ms` untuk layar 120Hz, `<= 16.7ms` untuk 60Hz) dan melunak secara benar ketika `prefers-reduced-motion: reduce` aktif.

### Pembagian Tugas yang Tegas

| Kebutuhan | Alat yang Dipakai | Alasan |
| :--- | :--- | :--- |
| Warna hover, tekanan tombol, garis bawah tautan, cincin fokus | **CSS Transitions** | Berjalan di luar main thread; nol beban JavaScript untuk interaksi berfrekuensi tinggi. |
| Pergantian tema (`Kapur` / `Jelaga`) | **View Transitions API** (fallback CSS) | Perpindahan snapshot mulus tanpa memicu kalkulasi ulang layout dari `transition: all`. |
| Drawer (Tas Belanja, Menu Mobile), Modal (Panduan Ukuran, Pencarian), Akordeon, Tab, feedback Wishlist | **Framer Motion (`motion/react`)** | Mengelola siklus keluar `AnimatePresence`, fisika pegas yang bisa diinterupsi, dan gestur sentuh dengan rapi. |
| Storytelling 5 Bab Beranda yang Menyambung | **GSAP 3 + ScrollTrigger (`@gsap/react`)** | Mengoordinasikan paralaks berlapis, bukaan kain `clip-path`, dan galeri horizontal berbasis scroll dengan pembersihan otomatis `gsap.matchMedia()`. |
| Input CMS, pintasan keyboard, pengurutan tabel admin | **Tanpa Animasi** | Aksi berulang di `/admin` harus bereaksi seketika tanpa jeda buatan. |

## 2. Peta Storytelling Scroll Beranda (5 Bab Menyambung)

Halaman beranda (`/`) disusun sebagai **5 bab berkesinambungan**, bukan kumpulan seksi template yang terputus. Setiap bab memakai perangkat visual berbeda (tidak mengulang mekanik yang sama dua kali berturut-turut) dengan **satu puncak emosi** di Bab 3.

### Signature Move: The Loom Thread Seam (Jahitan Benang Tenun)

Sebuah garis benang vertikal tipis `1px` (digerakkan ringan oleh GPU melalui `scaleY` di sepanjang margin editorial desktop dan garis jahitan tipis di mobile) menghubungkan seluruh lima bab dari atas ke bawah. Saat pengunjung melewati batas antar-bab, garis benang menyatu ke aturan seksi berikutnya dan memicu bukaan kain `clip-path: inset(...)` yang bersih, menjadikan halaman beranda terasa seperti satu gulungan kain yang dibuka perlahan.

### Kurva Emosi dan Koreografi Per Bab

| Bab | Tahap | Target Emosi | Perangkat Tata Letak & Gerak | Adaptasi Mobile (`< 768px`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bab 1: Kehadiran** | Kampanye Hero | Tenang dan berwibawa | **Paralaks Berlapis Berdimensi:** Pelat potret kampanye layar penuh (`scale` 1.04 ke 1.00 scrub) di belakang H1 serif yang stabil dan pergeseran halus tepi kain depan. Tanpa ikon mouse mengambang atau panah "scroll down". | Hero berbingkai potret khusus mobile (`min-h-[88svh]`), amplitudo paralaks sangat ringan (`yPercent: -6` maks) agar teks tetap kokoh saat di-scroll ibu jari. |
| **Bab 2: Asal-Usul** | Kriya Tekstil | Rasa ingin tahu taktil | **Split Editorial Clip-Reveal:** Kolom narasi kiri tetap stabil sementara pelat foto makro tenun lurik ATBM / sutra alam di kanan terbuka melalui `clip-path: inset(12% 0 0 0)` ke `inset(0% 0 0 0)` saat masuk layar. | Menumpuk vertikal rapi: pelat makro tekstil terbuka di atas teks asal-usul rata kiri; tanpa pinning di ponsel. |
| **Bab 3: Koleksi (PUNCAK EMOSI)** | Kurasi Busana Utama | Ketertarikan dan skala arsitektural | **Galeri Horizontal Pinned (`containerAnimation` dengan `ease: "none"`):** Di desktop (`>= 1024px`), scroll vertikal menggeser 5 siluet unggulan secara horizontal dengan indeks katalog bergerak berlawanan arah secara halus. Memegang ruang scroll terluas di halaman. | Di mobile/tablet (`< 1024px`), `gsap.matchMedia()` menonaktifkan pinning sepenuhnya dan mengubahnya menjadi carousel sentuh asli (`scroll-snap-type: x mandatory`) lengkap dengan tombol geser. Nol *scroll-hijacking* di ponsel. |
| **Bab 4: Siluet dalam Ruang** | Shop the Look | Imajinasi pemakaian | **Pelat Lookbook Asimetris Bertahap:** Dua pelat dengan skala kontras (7 kolom + 5 kolom offset) masuk dengan pergeseran vertikal lembut (`y: 28` ke `0`, `autoAlpha: 0` ke `1`), memunculkan pin busana interaktif. | Pelat lookbook satu kolom dilengkapi tombol jelas di bawah foto ("Lihat Busana pada Tampilan Ini") sebagai pengganti pin hover kecil di layar sentuh. |
| **Bab 5: Penutup Rumah Mode** | Pintu Atelier & Arsip | Resolusi yang tenang | **Tirai Tonal Terukur:** Bidang lebar penuh bernuansa `--bg-surface` tempat tipografi penutup berhenti dengan mantap bersama satu CTA tegas menuju `/collections` atau `/atelier`, menyatu ke footer editorial. | Padding vertikal ringkas, langsung terbaca tanpa penguncian scroll. |

### Aturan Rekayasa ScrollTrigger

1. Daftarkan `gsap.registerPlugin(ScrollTrigger)` satu kali pada modul motion klien.
2. Selalu bungkus setup GSAP di dalam `useGSAP(() => { const mm = gsap.matchMedia(); ... }, { scope: containerRef })` agar perpindahan halaman membersihkan gaya inline dan mematikan trigger lama.
3. Jangan pernah menggabungkan `scrub` dan `toggleActions` pada satu ScrollTrigger yang sama.
4. Selalu gunakan `ease: "none"` pada animasi horizontal `containerAnimation` agar jarak scroll dan posisi horizontal selaras 1:1.
5. Panggil `ScrollTrigger.refresh()` setelah web font selesai dimuat (`document.fonts.ready`) dan pastikan tidak ada `markers: true` di produksi.

## 3. Token Easing, Durasi, dan Spring

Seluruh nilai gerak berasal dari token terpusat (`src/lib/motion.ts` dan `src/app/globals.css`). Dilarang memakai `ease-in` untuk animasi masuk, dilarang memakai `scale(0)`, dan dilarang menulis `transition: all`.

### Token Easing CSS & Framer

```css
:root {
  --ease-out-editorial: cubic-bezier(0.23, 1, 0.32, 1);   /* Animasi masuk UI, reveal, ganti foto */
  --ease-in-out-atelier: cubic-bezier(0.77, 0, 0.175, 1); /* Perubahan posisi di layar, wipe clip-path */
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);          /* Laci tas belanja dan menu sheet mobile */
}
```

### Matriks Durasi dan Fisika Spring

| Elemen | Alat | Durasi / Spring | Properti yang Dianimasikan |
| :--- | :--- | :--- | :--- |
| Tekanan tombol (`:active`) | CSS | `120ms` `ease` | `transform: scale(0.985)` |
| Hover tautan / swatch / kartu | CSS (dibatasi `@media (hover: hover)`) | `180ms` `ease` | `opacity`, `color`, `border-color`, `transform` |
| Pergantian foto sekunder kartu produk | CSS | `280ms` `--ease-out-editorial` | `opacity`, `transform: scale(1.03)` |
| Akordeon (`Komposisi & Perawatan`) | Framer Motion | `240ms` `[0.23, 1, 0.32, 1]` | `opacity`, wrapper tinggi |
| Modal Panduan Ukuran / Pencarian | Framer Motion | `220ms` `[0.23, 1, 0.32, 1]` | `opacity`, `transform: scale(0.96) -> scale(1)` |
| Laci Tas Belanja & Sheet Menu Mobile | Framer Motion | `320ms` `[0.32, 0.72, 0, 1]` | `transform: translateX(100%) -> translateX(0%)`, backdrop `opacity` |
| Pembaruan angka lencana tas belanja | Framer Motion | `{ type: "spring", stiffness: 380, damping: 28, mass: 0.8 }` | `transform: scale(0.92) -> scale(1)` |
| Transisi pergantian tema | View Transitions API | `360ms` `--ease-out-editorial` | Opasitas / clip `::view-transition-new(root)` |

## 4. Aturan Performa dan Akselerasi Perangkat Keras

1. **Hanya Properti Komposit:** Animasikan `transform`, `opacity`, dan `clip-path` saja. Jangan pernah menganimasikan `width`, `height`, `top`, `left`, `margin`, atau `padding` saat scroll atau drag.
2. **Framer Motion saat Beban Tinggi:** Untuk drawer dan elemen yang bergerak bersamaan dengan navigasi/hidrasi, gunakan string `transform` utuh (`transform: "translateX(0%)"`) atau transisi CSS agar browser dapat menjalankannya di luar main thread.
3. **Nol React State Per-Frame:** Jangan pernah memanggil `setState` di dalam listener `scroll`, `pointermove`, atau `requestAnimationFrame`. Gunakan ref GSAP atau `useMotionValue` Framer.
4. **Jangan Animasikan Variabel CSS yang Diwariskan:** Mengubah variabel CSS pada kontainer induk yang memiliki banyak elemen anak memicu kalkulasi ulang gaya seluruh sub-pohon setiap frame. Terapkan `transform` langsung pada elemen yang bergerak.
5. **Penggunaan `will-change` Hemat:** Hanya pasang `will-change: transform` pada strip galeri pinned dan laci geser saat aktif; jangan pernah diterapkan secara global.
6. **Batas Blur:** Pertahankan `backdrop-filter: blur()` maksimal `12px` dan jangan pernah menganimasikan nilai blur di Safari mobile.

## 5. Aksesibilitas: Reduced Motion dan Pembatasan Hover

- **GSAP:** Di dalam `gsap.matchMedia()`, sertakan kondisi `reduceMotion: "(prefers-reduced-motion: reduce)"`. Jika bernilai `true`, lewati paralaks, pinning, dan scrub horizontal; tampilkan seluruh elemen langsung pada opasitas penuh dalam urutan vertikal yang bersih.
- **Framer Motion:** Bungkus aplikasi dengan `<MotionConfig reducedMotion="user">` dan gunakan `useReducedMotion()` pada drawer/modal untuk mengganti geseran jarak jauh dengan fade opasitas lembut `150ms`.
- **CSS:**
  ```css
  @media (prefers-reduced-motion: reduce) {
    ::view-transition-group(*),
    ::view-transition-old(*),
    ::view-transition-new(*) {
      animation: none !important;
    }
  }
  @media (hover: hover) and (pointer: fine) {
    .product-card:hover .product-card-hover-img {
      opacity: 1;
      transform: scale(1.03);
    }
  }
  ```
- **Nol Animasi Berulang Tanpa Henti:** Tidak ada panah memantul, titik status berkedip, atau carousel berjalan otomatis tanpa tombol jeda (sesuai R-19 dan R-39).
