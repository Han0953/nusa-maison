# Arsitektur Keamanan dan Hardening: NUSA MAISON

## 1. Postur Keamanan

NUSA MAISON menerapkan validasi batas Zero-Trust dan Defense-in-Depth pada Fase 1 (demo statis Vercel dengan autentikasi admin berbasis environment variable) maupun Fase 2 (aplikasi produksi Laravel + Inertia).

Tidak ada klaim sertifikasi kepatuhan keamanan palsu (seperti SOC 2 atau ISO 27001) yang ditampilkan di UI (sesuai R-36). Hanya kontrol keamanan nyata yang diimplementasikan dan didokumentasikan.

## 2. Pemodelan Ancaman (Ringkasan STRIDE)

| Ancaman | Target di NUSA MAISON | Kontrol Pertahanan yang Diterapkan |
| :--- | :--- | :--- |
| **Spoofing** | Rute CMS `/admin/*` dan `/api/auth/*` | Validasi kredensial di sisi server terhadap `process.env` Vercel, perbandingan hash *constant-time*, dan cookie sesi `HttpOnly` bertanda tangan HMAC-SHA256 dengan masa kedaluwarsa (`exp`). |
| **Tampering** | Payload cookie sesi, total harga checkout, input CMS | Verifikasi tanda tangan kriptografis pada setiap permintaan `/admin/*` di `middleware.ts`; validasi skema Zod ketat; pada Fase 2 seluruh harga dan diskon promo dihitung ulang di sisi server dari database. |
| **Repudiation** | Kegagalan login admin dan perubahan status pesanan | Pencatatan log server terstruktur untuk event autentikasi tanpa pernah mencatat kata sandi plaintext; Fase 2 menambahkan tabel `audit_logs` permanen untuk mutasi stok dan pesanan. |
| **Information Disclosure** | Kredensial admin, stack trace, variabel lingkungan | Nol awalan `NEXT_PUBLIC_` pada rahasia; pesan galat login netral (`Email atau kata sandi tidak valid`); error boundary produksi menyembunyikan stack trace internal. |
| **Denial of Service** | Serangan brute-force ke `/api/auth/login` | Pembatasan laju (*rate limit*) per IP pada percobaan login (route limiter Fase 1 + Vercel WAF; Laravel `RateLimiter::for('login')` di Fase 2). |
| **Elevation of Privilege** | Akses langsung ke `/admin/products` tanpa login | Edge `middleware.ts` menerapkan *deny by default* pada `/admin/:path*` (kecuali `/admin/login`), mengarahkan ulang pengunjung tak terautentikasi sebelum komponen CMS dirender. |

## 3. Autentikasi Admin Berbasis Environment Vercel (Fase 1)

### Environment Variable Khusus Server (Wajib)

- `ADMIN_EMAIL`: Alamat email admin resmi (jangan pernah diberi awalan `NEXT_PUBLIC_`).
- `ADMIN_PASSWORD`: Kata sandi admin kuat (disarankan minimal 16 karakter pada Vercel Production).
- `AUTH_SECRET`: String acak berentropi tinggi minimal 32 byte (`openssl rand -hex 32`) khusus sebagai kunci penandatanganan HMAC-SHA256.

### Siklus Hidup Token Sesi (`src/lib/auth.ts`)

1. **Login (`POST /api/auth/login`):**
   - Memvalidasi body JSON dengan Zod (`email`, `password`).
   - Gagal tertutup (*fail closed*) dengan HTTP `503` (pesan netral) jika `ADMIN_EMAIL`, `ADMIN_PASSWORD`, atau `AUTH_SECRET` belum disetel di server (tidak pernah memakai password default hardcoded di produksi).
   - Membandingkan digest SHA-256 kredensial yang dikirim dengan kredensial env memakai perbandingan byte *constant-time* untuk mencegah *timing attack*.
   - Membuat token bertanda tangan ringkas: `base64url({ sub: email, iat, exp }) + "." + base64url(HMAC_SHA256(payload, AUTH_SECRET))` menggunakan Web Crypto API (`crypto.subtle`) agar berjalan penuh di Next.js Edge Runtime.
   - Menyetel cookie `nusa_admin_session` dengan atribut:
     - `HttpOnly` (tidak dapat dibaca JavaScript klien / tahan pencurian XSS)
     - `Secure` (aktif otomatis pada HTTPS produksi)
     - `SameSite=Lax` (perlindungan CSRF sambil tetap mendukung navigasi standar)
     - `Path=/`
     - `Max-Age=86400` (masa berlaku 24 jam)
2. **Verifikasi (`src/middleware.ts`):**
   - Menjaga rute `/admin` dan `/admin/:path*` (kecuali `/admin/login`).
   - Menghitung ulang tanda tangan HMAC-SHA256 dan memeriksa `exp > now`.
   - Token tidak valid atau kedaluwarsa langsung menghapus cookie dan mengarahkan ulang ke `/admin/login`.
3. **Logout (`POST /api/auth/logout`):**
   - Menghapus `nusa_admin_session` seketika (`Max-Age=0`) dan mengembalikan `200 OK`.

## 4. Kebersihan Klien, Pertahanan XSS, dan Header Keamanan HTTP

### Aturan Input & DOM

- Setiap input pengguna (data pelanggan checkout, catatan kado, kode promo, editor produk/konten CMS) divalidasi ketat dengan Zod sebelum diterima.
- Seluruh string masukan pengguna dirender melalui interpolasi teks JSX standar (otomatis di-escape). `dangerouslySetInnerHTML` dilarang keras untuk data pengguna maupun data CMS.
- Satu-satunya inline `<script>` yang diizinkan di `layout.tsx` adalah script statis anti-FOUC tema tanpa masukan pengguna, yang hanya membaca `'light'` atau `'dark'` dari `localStorage` untuk menyetel `<meta name="color-scheme">`.
- Tautan eksternal wajib memakai `rel="noopener noreferrer"`, dan URL yang dimasukkan di form CMS wajib lolos validasi protokol (`https:` atau jalur relatif `/`; tolak `javascript:` dan `data:`).

### Header Keamanan HTTP (`next.config.ts`)

Pasang header pertahanan berikut pada seluruh rute:

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self';
```

*(Catatan: Perketat `script-src` ke CSP berbasis nonce saat hardening produksi Fase 2.)*

## 5. Kebutuhan Keamanan Laravel + Inertia (Fase 2)

Saat menaikkan proyek menjadi toko produksi Laravel 11/12:

1. **Hashing Kata Sandi:** Gunakan **Argon2id** (`Hash::make()`).
2. **Pencegahan BOLA / IDOR:** Selalu batasi query pesanan pelanggan ke pemilik sesi atau token tamu bertanda tangan (`$request->user()->orders()->findOrFail($id)`).
3. **Proteksi Mass Assignment:** Tentukan `$fillable` eksplisit pada seluruh model Eloquent; jangan pernah mengirim `$request->all()` langsung ke `create()` atau `update()`.
4. **Penguncian Stok Transaksional:** Bungkus cek dan pengurangan stok checkout di dalam `DB::transaction()` dengan `lockForUpdate()` untuk mencegah *overselling*.
5. **Verifikasi Webhook Pembayaran:** Validasi tanda tangan kriptografis HMAC pada callback Midtrans, Xendit, atau Stripe sebelum mengubah status pesanan menjadi lunas.
6. **Nol Rahasia Hardcoded:** Baca seluruh rahasia melalui `config/*.php` yang bersumber dari `.env` (jangan pernah commit `.env` ke Git).
