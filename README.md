# Madrasah MTsN Wpendem — Sistem Informasi Madrasah & Portal SPMB

Aplikasi **Sistem Informasi Madrasah, Portal Publik, Portal SPMB (Sistem Penerimaan Murid Baru), dan Panel Admin** berbasis monorepo modern menggunakan **React 19 + Vite 8 + TanStack (Router & Query)** pada sisi frontend serta **Express 5 + Prisma 7 + MySQL/MariaDB** pada sisi backend.

---

## 📁 Struktur Folder & Berkas Proyek

```text
madrasah-mtsnwpendem-tanstack/
├── client/                     # Frontend SPA (Vite 8 + React 19 + Tailwind CSS v4)
│   ├── public/                 # Aset statis client
│   ├── src/
│   │   ├── assets/             # Gambar & ikon
│   │   ├── components/         # Komponen UI modular
│   │   │   ├── admin/          # Komponen panel admin, RichTextEditor, ImageCropperModal, & SPMB
│   │   │   ├── auth/           # Formulir login/register & guards (AdminGuard, MainAdminGuard, SpmbGuard)
│   │   │   ├── common/         # GlobalSavingOverlay, RootComponent
│   │   │   ├── public/         # Navbar, MobileNavbar, Footer, NewsCard, AnnouncementCard, PageHeader
│   │   │   ├── spmb/           # SPMBSidebar, SPMBTopbar, & dokumen cetak (SuratKeteranganLulus)
│   │   │   ├── ui/             # Komponen UI pembantu (Redirect)
│   │   │   └── ui.jsx          # Komponen primitif UI
│   │   ├── context/            # AuthContext (state sesi & manajemen akun)
│   │   ├── hooks/
│   │   │   ├── queries/        # Hook TanStack Query (sekolah, pendaftar, berita, dsb.)
│   │   │   ├── usePendaftarSPMB.js
│   │   │   └── useSchoolProfile.js
│   │   ├── layouts/            # AdminLayout, PublicLayout, SPMBLayout
│   │   ├── lib/                # Konfigurasi QueryClient & Axios API
│   │   ├── pages/              # Halaman publik, autentikasi, SPMB, dan admin
│   │   │   ├── admin/          # Dashboard, AdminSPMB, AdminPengelola, AdminRdm, profil & CMS
│   │   │   ├── public/         # Home, Profil, Berita, Pengumuman, Agenda, Galeri, Prestasi, Unduhan, Faq
│   │   │   ├── spmb/           # Dashboard, Login, Register, SPMBForm
│   │   │   └── *.jsx           # Login, Register, GoogleAuth, VerifikasiEmail, LupaPassword, ResetPassword
│   │   ├── routes/             # Pohon rute terstruktur TanStack Router
│   │   ├── services/           # Lapisan pemanggil API REST
│   │   ├── utils/              # Helper tanggal, format angka, dan meta status
│   │   ├── App.jsx             # RouterProvider TanStack Router
│   │   ├── router.jsx          # Instansiasi createRouter TanStack
│   │   ├── index.css           # Tailwind CSS v4 (Palet Zamrud Modern & Slate)
│   │   └── main.jsx            # Entrypoint dengan QueryClientProvider & AuthProvider
│   ├── package.json
│   └── vite.config.js          # Konfigurasi Vite & proxy backend
│
├── server/                     # Backend REST API (Express 5 + Prisma 7 + MySQL/MariaDB)
│   ├── prisma/
│   │   ├── schema.prisma       # Skema database MySQL/MariaDB
│   │   ├── migrations/         # Riwayat migrasi Prisma
│   │   └── seed.js             # Data master awal
│   ├── src/                    # Kode sumber backend terisolasi
│   │   ├── app.js              # Inisialisasi Express, Helmet, CORS, Rate Limit, Swagger
│   │   ├── server.js           # Server runner & port listener
│   │   ├── config/             # env.js & prisma.js (Prisma MariaDB Adapter)
│   │   ├── controllers/        # Pengendali logika bisnis API
│   │   ├── middleware/         # Autentikasi JWT, otorisasi role, validasi Zod, upload Multer/Sharp
│   │   ├── routes/             # Definisi rute Express API
│   │   └── utils/              # AppError, catchAsync, sanitasi HTML, pengaturan PPDB
│   ├── test/                   # Pengujian otomatis server (Vitest + Supertest)
│   ├── uploads/                # Direktori berkas fisik hasil unggahan
│   ├── backups/                # Direktori cadangan database
│   ├── .env.example            # Contoh variabel lingkungan server
│   ├── backup-db.js            # Skrip cadangan database
│   ├── prisma.config.ts        # Konfigurasi Prisma 7
│   ├── vitest.config.js        # Konfigurasi Vitest
│   └── package.json
│
├── scripts/
│   └── dev.js                  # Skrip tunggal untuk menjalankan server & client bersamaan
├── package.json                # Root package.json dengan npm workspaces
├── PRD.md                      # Dokumen Spesifikasi Produk (Product Requirements Document)
├── DEPLOY_CPANEL.md            # Panduan deployment ke cPanel
└── AGENTS.md                   # Panduan teknis pengembangan proyek
```

---

## 🛠️ Prasyarat & Setup Awal

1. **Prasyarat**:
   - Node.js (disarankan v20+) & npm
   - MySQL atau MariaDB aktif

2. **Instalasi Dependensi**:
   ```bash
   npm run install:all
   ```

3. **Konfigurasi Lingkungan**:
   - Salin `server/.env.example` menjadi `server/.env` dan sesuaikan `DATABASE_URL`, secret JWT, konfigurasi SMTP (`nodemailer`), serta kredensial Google OAuth (jika digunakan).
   - Pastikan `client/.env` mengarah ke URL API backend jika tidak menggunakan proxy default Vite.

4. **Siapkan Database & Prisma Client**:
   ```bash
   npm run prisma:generate
   npm run prisma:push --workspace=server
   ```

---

## ⚡ Perintah Menjalankan & Memverifikasi Aplikasi

Aplikasi dikelola menggunakan **npm workspaces** dari direktori utama (*root*):

| Perintah | Deskripsi |
|---|---|
| `npm run dev` | Menjalankan backend server (`5000`) dan client Vite (`5173`) sekaligus via `scripts/dev.js` |
| `npm run dev:client` | Menjalankan Vite dev server untuk client di port `5173` |
| `npm run dev:server` | Menjalankan Express dev server dengan nodemon di port `5000` |
| `npm run start:server` | Menjalankan Express server produksi |
| `npm run lint:client` | Memeriksa sintaks dan aturan ESLint pada client |
| `npm run build --workspace=client` | Membangun bundle produksi frontend |
| `npm run test --workspace=server` | Menjalankan pengujian otomatis backend (Vitest + Supertest) |
| `npm run prisma:generate` | Menghasilkan client Prisma ORM |
| `npm run install:all` | Memasang seluruh dependensi di semua workspace |

---

## 🚀 Fitur & Arsitektur Utama

1. **TanStack Router (`@tanstack/react-router`)**:
   - Pohon rute terstruktur di `client/src/routes/` mencakup rute publik, autentikasi, portal SPMB, panel admin, serta rute warisan (*legacy redirects*).
   - Penjagaan hak akses peran (*Role-Based Access Control*) menggunakan `AdminGuard` (`ADMIN` & `OPERATOR`), `MainAdminGuard` (khusus `ADMIN`), dan `SpmbGuard` (`CALON_PENDAFTAR`).

2. **TanStack Query (`@tanstack/react-query`)**:
   - `QueryClient` terkonfigurasi dengan caching cerdas (`staleTime` & auto-invalidation pada mutasi).
   - Pengambilan data profil madrasah, pendaftar SPMB, berita, pengumuman, agenda, galeri, prestasi, unduhan, dan FAQ terintegrasi melalui hooks di `client/src/hooks/queries/`.

3. **Desain & Pengalaman Pengguna**:
   - Mengusung palet **Zamrud Modern & Slate** (`#047857`, `#f8fafc`, `#0f172a`) dengan font `Plus Jakarta Sans` di Tailwind CSS v4.
   - Editor artikel **TipTap** (`RichTextEditor.jsx`) dengan dukungan perataan teks serta **ImageCropperModal** untuk unggahan foto profil/struktur/berita.

4. **Keamanan & Validasi Backend**:
   - Autentikasi JWT ganda (Access + Refresh Token), verifikasi email berbasis OTP, pemulihan kata sandi, dan dukungan Google OAuth.
   - Proteksi `helmet`, `cors` ketat, `express-rate-limit`, validasi skema `zod`, sanitasi HTML anti-XSS, serta optimasi unggahan gambar dengan `sharp`.
