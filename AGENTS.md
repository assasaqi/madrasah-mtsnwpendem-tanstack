# Panduan Pengembangan Proyek (AGENTS.md)

Panduan umum penulisan kode yang modern, simpel, singkat, dan aman untuk digunakan lintas proyek.

## 1. Prinsip Umum & Kesederhanaan

- Pahami konvensi proyek terlebih dahulu: baca struktur folder, `package.json` / manifest modul, dan pola kode yang sudah ada sebelum membuat kode baru.
- Kode paling sederhana yang menyelesaikan seluruh masalah menang: utamakan *early return*, fungsi kecil tunggal-tanggung-jawab, dan hindari abstraksi, *interface*, atau *wrapper* spekulatif bila hanya ada satu implementasi.
- Gunakan pustaka standar, helper internal proyek, atau dependensi yang sudah terpasang sebelum menambah dependensi baru.
- Jangan mengedit file hasil *generate* secara manual dan pertahankan komentar/dokumentasi yang tidak terkait dengan perubahan.

## 2. Aturan Backend, API, & Data

- **Konteks & Resource:** Teruskan konteks/sinyal pembatalan (`context.Context`, `AbortSignal`) di seluruh pemanggilan I/O, database, dan jaringan. Pastikan koneksi *streaming* (SSE / WebSocket) memantau sinyal tutup klien agar goroutine, timer, dan listener selalu dibersihkan.
- **Validasi & Error Handling:** Validasi seluruh input (body, query, parameter) secara ketat di *trust boundary*. Kembalikan format respons & kode error yang konsisten tanpa membocorkan *stack trace* atau detail internal ke klien.
- **Transaksi & Konkurensi:** Gunakan transaksi database atomik untuk penulisan multi-langkah. Mutasi kritis (checkout, pembayaran, stok, saldo) wajib memakai *idempotency key* serta pembaruan atomik / penguncian baris (`SELECT ... FOR UPDATE`) untuk mencegah *race condition* dan *double-submit*.
- **Otorisasi & Keamanan Publik:**
  - Terapkan autentikasi dan validasi hak akses (*role/permission*) di sisi server pada setiap endpoint non-publik.
  - Lindungi endpoint publik tanpa login dengan *rate limiter*; endpoint akses tamu wajib memverifikasi token acak tak tertebak (anti-IDOR).
  - Lindungi rute cookie auth dari CSRF.
- **Unggahan File & Rahasia:**
  - Validasi tipe MIME asli, ekstensi, dan ukuran file pada setiap upload (tolak file eksekusi dan SVG mentah yang berisiko XSS).
  - Gunakan hashing modern untuk kata sandi (Argon2id/bcrypt) dan enkripsi standar untuk secret; jangan simpan secret di kode dan pastikan data sensitif disensor (*redacted*) di log maupun jejak audit.
- **Skema & Kontrak API:** Jaga sinkronisasi antara skema database (migrasi), tipe data, dan spesifikasi kontrak API (OpenAPI / kontrak frontend) setiap kali mengubah endpoint atau model data.

## 3. Aturan Frontend & UI

- Ikuti framework, router, dan design system yang digunakan proyek (periksa `package.json` sebelum mengimpor paket baru).
- **TypeScript & React:** Dilarang menggunakan `any` atau `as any`; utamakan *early return*, komponen kecil tunggal-tanggung-jawab, dan simpan nilai gerak kontinu (scroll, pointer, drag) di `useMotionValue`/`useTransform` (bukan `useState`).
- **Ikon & Aset:** Gunakan satu keluarga pustaka ikon secara konsisten di seluruh proyek (utamakan `@phosphor-icons/react` atau pustaka yang sudah dipakai proyek); hindari mencampur keluarga ikon atau menggambar path SVG ikon secara manual.
- **Aksesibilitas & Performa:** Penuhi kontras minimum WCAG AA, dukung navigasi keyboard dan `aria-live` untuk notifikasi dinamis, sediakan target sentuh minimal `44x44px` di mobile, gunakan `min-h-[100dvh]` alih-alih `h-screen`, dan hormati `prefers-reduced-motion`.

## 4. Pengujian & Verifikasi

- Logika bisnis non-trivial (perhitungan harga/pajak, izin akses, transisi status, validasi, parser) wajib disertai tes terotomasi.
- Selalu jalankan pemeriksaan proyek yang relevan (linter, typecheck, unit/integration test, dan build) setelah perubahan terakhir sebelum menyatakan pekerjaan selesai.
