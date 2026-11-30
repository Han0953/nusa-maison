# Panduan Copywriting Dwibahasa (ID / EN): NUSA MAISON

## 1. Suara Brand

NUSA MAISON berbicara layaknya direktur atelier di Jakarta yang tenang dan menguasai kriya: spesifik menyebut kerapatan tenunan, asal serat, struktur potongan, serta perawatan kain, tanpa nada hiperbola atau tekanan jualan.

- **Bahasa Indonesia (`ID`):** Alami, berkelas, kontemporer, bukan terjemahan kaku dan bukan bahasa gaul. Menggunakan istilah tekstil Nusantara secara tepat (`tenun lurik ATBM`, `sutra alam Garut`, `pewarna alami soga`, `kulit samak nabati`, `potongan arsitektural`).
- **Bahasa Inggris (`EN`):** Tenang, taktil, konkret, dan editorial. Menyebut material serta konstruksi secara langsung (`heavyweight ATBM cotton lurik`, `Garut raw silk`, `natural soga bark dye`, `double-pleated front`, `concealed horn placket`).

## 2. Aturan Keras Anti-AI-Slop Copywriting

1. **Nol Em Dash (R-02):** Dilarang menggunakan karakter em dash pada seluruh teks UI, deskripsi produk, konten seed CMS, maupun pesan galat. Gunakan koma, titik, titik dua, atau tanda kurung.
2. **Nol Kata Klise Marketing AI (R-16):** Dilarang keras di kedua bahasa:
   - Larangan ID: `revolusioner`, `tanpa batas`, `meningkatkan gaya hidup Anda ke level berikutnya`, `perpaduan sempurna`, `tak lekang oleh waktu` (ganti dengan fakta daya tahan kain).
   - Larangan EN: `elevate`, `seamless`, `effortless`, `revolutionary`, `cutting-edge`, `next-generation`, `unlock`, `delve`, `testament`, `tapestry`, `game-changer`, `ultimate`, `curated perfection`, `timeless elegance`.
3. **Tanpa CTA Generik (R-15):** Jangan pernah memakai `Jelajahi`, `Temukan`, `Mulai Sekarang`, `Pelajari Lebih Lanjut`, `Explore`, `Discover`, `Get Started`, atau `Learn More`. Setiap tombol menyebut objek atau tujuan spesifik.
4. **Tanpa Bukti Sosial atau Urgensi Palsu (R-17, R-18, R-36, R-38):**
   - Nol testimoni pelanggan buatan atau rating bintang fiktif.
   - Nol statistik karangan (`10.000+ klien`, `99,9% kepuasan`).
   - Nol urgensi buatan (`Tinggal 2 lagi!`, `Buruan!`, timer mundur). Tampilkan status stok faktual saja (`Tersedia`, `Stok terbatas: 2 potong` HANYA jika stok varian nyata bernilai 2, atau `Habis`).
5. **Tanpa Emoji Dekoratif:** Nol emoji pada judul, tombol, lencana, atau deskripsi produk.
6. **Sentence Case pada Daftar dan Kontrol:** Hindari huruf kapital mekanis di setiap kata pada daftar fitur, pesan status, dan catatan admin.

## 3. Kamus Aksi dan Navigasi Resmi (ID / EN)

| Konteks | Bahasa Indonesia (`ID`) | English (`EN`) |
| :--- | :--- | :--- |
| CTA Hero | `Lihat Koleksi Musim Ini` | `View Autumn/Winter Collection` |
| CTA Asal Material | `Baca Catatan Atelier` | `Read Atelier Notes` |
| Tombol Saringan PLP | `Saring & Urutkan` | `Filter & Sort` |
| CTA Utama PDP | `Tambah ke Tas Belanja` | `Add to Shopping Bag` |
| Stok Ukuran Habis | `Ukuran Tidak Tersedia` | `Unavailable in Selected Size` |
| Panduan Ukuran PDP | `Panduan Ukuran` | `Garment Measurements` |
| Laci Lookbook | `Lihat Busana pada Tampilan Ini` | `Shop This Silhouette` |
| CTA Laci Tas Belanja | `Lanjut ke Pembayaran` | `Proceed to Checkout` |
| Tombol Kirim Checkout | `Buat Pesanan Simulasi` | `Place Simulated Order` |
| State Tas Belanja Kosong | `Tas belanja Anda masih kosong. Lihat koleksi musim ini untuk memilih busana.` | `Your shopping bag is empty. Browse the seasonal collection to select a garment.` |
| State Hasil Saringan Kosong | `Tidak ada busana yang cocok dengan saringan ini. Hapus sebagian saringan untuk melihat seluruh koleksi.` | `No garments match these filters. Clear one or more filters to view the full archive.` |

## 4. Formula Deskripsi Produk (PDP)

Setiap deskripsi produk memakai struktur faktual 3 bagian (maksimal 3 kalimat ringkas, tanpa basa-basi):
1. **Siluet & Struktur:** Potongan kerah/bahu/pinggang dan detail kancing/jahitan.
2. **Material & Asal:** Bobot serat, alat tenun (`ATBM`, twill, poplin), serta metode pewarnaan.
3. **Kenyamanan & Pemakaian:** Cara kain jatuh dan beradaptasi di iklim tropis maupun dingin.

**Contoh (`ID`):**
> Dipotong dengan kerah tegak bersih yang merujuk pada siluet beskap Jawa, dilengkapi kancing tanduk gelap tersembunyi. Ditenun menggunakan alat tenun bukan mesin (ATBM) di Klaten dari katun organik berbobot padat dengan pewarna alami kulit kayu soga. Bagian dalam tanpa furing dengan jahitan obras tertutup agar tetap sejuk dipakai di iklim tropis maupun ruang berpendingin.

**Contoh (`EN`):**
> Cut with a clean stand collar referencing the Javanese beskap silhouette, finished with concealed dark horn buttons. Woven on hand-operated ATBM looms in Klaten from heavyweight organic cotton dyed in natural soga bark extract. Unlined interior with bound seams for breathability across tropical and temperate climates.

## 5. Pelabelan Jujur untuk Mode Demo Template

Karena Fase 1 berjalan sebagai demo interaktif di Vercel:
- Halaman checkout menampilkan satu catatan tenang yang jelas:
  - ID: `Mode demo template: tidak ada penagihan pembayaran nyata. Pengiriman formulir akan membuat tanda terima lokal di peramban Anda.`
  - EN: `Template demo mode: no real payment is charged. Submitting generates a local boutique receipt stored in your browser.`
- Admin CMS menampilkan catatan utilitas ringkas bahwa perubahan produk atau teks beranda tersimpan lokal di sesi peramban dan dapat dikembalikan kapan saja lewat `Reset Data Demo`.
