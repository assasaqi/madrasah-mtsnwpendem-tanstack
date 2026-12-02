# Product Requirements Document (PRD)
## Sistem Informasi Madrasah & Portal SPMB (MTsN Wpendem)

- **Versi Dokumen**: 1.1.0
- **Status**: Aktif / Produksi
- **Terakhir Diperbarui**: 2026-12-02
- **Arsitektur**: Monorepo Modern (Client: React 19 + Vite 8 + TanStack Router & Query, Server: Express 5 + Prisma 7 + MySQL/MariaDB)

---

## 1. Ringkasan Eksekutif & Tujuan Produk

Aplikasi Sistem Informasi & Profil Madrasah ini dikembangkan untuk menyediakan portal digital resmi madrasah terintegrasi yang melayani tiga pilar utama:
1. **Portal Publik & Transparansi Informasi**: Menyajikan identitas resmi, profil kelembagaan, visi & misi, sejarah, struktur organisasi, fasilitas, berita editorial, pengumuman resmi, agenda kegiatan, galeri foto, prestasi santri, pusat unduhan, tanya jawab (FAQ), serta akses tautan Rapor Digital Madrasah (RDM).
2. **Portal SPMB (Sistem Penerimaan Murid Baru)**: Memberikan alur pendaftaran mandiri bagi calon santri dan orang tua murid secara digital, mulai dari pembuatan akun (termasuk verifikasi OTP email dan Google OAuth), pengisian biodata, unggah berkas persyaratan, pemantauan status verifikasi, hingga pencetakan Surat Keterangan Lulus / bukti pendaftaran.
3. **Panel Admin & Pengelolaan Konten**: Menyediakan dasbor kendali operasional bagi Administrator dan Operator madrasah untuk memverifikasi pendaftar SPMB, mengatur surat kelulusan, mengelola akun pengelola, memutakhirkan profil lembaga & RDM, serta mengelola seluruh konten publik secara mandiri.

---

## 2. Arsitektur & Tumpukan Teknologi (Tech Stack)

### 2.1 Monorepo Root (`/`)
- **Workspace**: npm workspaces (`client`, `server`)
- **Skrip Dev Tunggal**: `npm run dev` (`node scripts/dev.js`) untuk menjalankan client dan server secara bersamaan, dilengkapi `npm run lint:client` dan `npm run prisma:generate`.

### 2.2 Frontend (`/client`)
- **Framework & Core**: React 19, Vite 8 (ESM Native)
- **Routing**: `@tanstack/react-router` (Nested layouts, route guards, code-splitting berbasis rute)
- **Server State & Caching**: `@tanstack/react-query` v5
- **Styling**: Tailwind CSS v4 dengan palet **Zamrud Modern & Slate** dan tipografi `Plus Jakarta Sans`:
  - `--color-brand`: `#047857` (Zamrud Modern)
  - `--color-brand-soft`: `#ecfdf5`
  - `--color-canvas`: `#f8fafc`
  - `--color-paper`: `#ffffff`
  - `--color-line`: `#e2e8f0`
  - `--color-ink`: `#0f172a`
  - `--color-muted`: `#64748b`
- **Ikonografi**: `lucide-react`
- **Editor Konten**: `@tiptap/react` & `@tiptap/starter-kit` (Rich Text Editor dengan kontrol perataan teks & pemformatan)
- **HTTP Client**: `axios` dengan interceptor autentikasi otomatis

### 2.3 Backend (`/server`)
- **Runtime & Framework**: Node.js, Express.js v5
- **Database & ORM**: MySQL / MariaDB via Prisma ORM v7 (`@prisma/adapter-mariadb` & `mariadb`)
- **Keamanan & Autentikasi**: JSON Web Token (Access Token + Refresh Token via `cookie-parser`), `bcryptjs`, Google OAuth, `helmet`, `cors`, `express-rate-limit`, validasi skema dengan `zod`
- **Email & OTP**: `nodemailer` untuk verifikasi OTP email dan pemulihan kata sandi
- **Penyimpanan & Pemrosesan Berkas**: `multer` & `sharp` untuk unggahan dan optimasi gambar berita, foto struktur/fasilitas, dokumen lampiran, berkas SPMB, dan foto galeri
- **Dokumentasi API & Pengujian**: `swagger-jsdoc` + `swagger-ui-express`, serta `vitest` + `supertest` untuk pengujian terotomasi server

---

## 3. Profil Pengguna & Hak Akses (User Personas)

| Peran (Role) | Deskripsi | Akses Utama |
|---|---|---|
| **Publik / Pengunjung** | Masyarakat, calon wali murid, dan pemerhati pendidikan | Halaman beranda, profil lembaga, berita, pengumuman, agenda, galeri, prestasi, pusat unduhan, FAQ, tautan RDM, formulir kontak. |
| **Calon Pendaftar SPMB (`CALON_PENDAFTAR`)** | Calon peserta didik baru yang mendaftar ke madrasah | Registrasi akun (email/OTP atau Google), login portal SPMB, formulir biodata, data orang tua, asal sekolah, unggah berkas, cek status seleksi, cetak surat keterangan lulus. |
| **Operator Madrasah (`OPERATOR`)** | Panitia SPMB, staf TU, dan humas pengelola konten | Dashboard statistik, verifikasi berkas pendaftar SPMB, manajemen berita, pengumuman, unduhan, galeri, prestasi, profil, RDM, dan FAQ. |
| **Administrator Utama (`ADMIN`)** | Kepala/admin sistem utama madrasah | Seluruh akses Operator ditambah manajemen akun pengelola (`AdminPengelola.jsx`) dan kontrol aktivasi akun (`isActive`). |

---

## 4. Kebutuhan Fungsional (Functional Requirements)

### 4.1 Modul Publik (Situs Utama)

#### A. Navigasi & Header
- **Desktop Navbar (`Navbar.jsx`)**:
  - Logo madrasah (dimuat dinamis dari database), nama instansi, nomor NPSN.
  - Menu Beranda, Berita, Galeri.
  - Dropdown **Profil**: Visi & Misi, Sejarah, Struktur Organisasi, Fasilitas.
  - Dropdown **Layanan**: Pendaftaran SPMB, Pusat Unduhan, Tanya Jawab (FAQ), serta akses RDM (jika `rdmAktif` aktif).
  - Dropdown **Informasi**: Pengumuman, Agenda Kegiatan, Prestasi.
- **Mobile Navbar (`MobileNavbar.jsx`)**:
  - Drawer independen yang **meluncur mulus dari sisi kanan layar** (`translate-x-full` ke `translate-x-0`).
  - Dilengkapi backdrop blur gelap yang dapat diklik untuk menutup drawer.
  - Tombol tutup (**X**) di header drawer dan penanganan penutupan via tombol Escape.
  - Submenu akordeon interaktif untuk Profil, Layanan, dan Informasi.

#### B. Halaman Beranda (`Home.jsx`)
- **Hero Banner**: Menampilkan banner/tagline institusi, deskripsi singkat madrasah, tombol aksi menuju pendaftaran SPMB dan profil, serta statistik ringkasan (akreditasi, NPSN, dll.).
- **Berita Terbaru**: Menampilkan kartu berita dengan grid 2 kolom di mobile dan 3 kolom di desktop, berskala 70% pada mobile untuk keterbacaan optimal.
- **Pengumuman Terbaru**: Menampilkan kartu edaran resmi dengan penanda lampiran dokumen.

#### C. Halaman Profil (`Profil.jsx`)
- **Header Bersih (`PageHeader.jsx`)**: Menampilkan navigasi breadcrumb tanpa title/deskripsi berulang.
- **Visi & Misi**:
  - Dokumen institusional resmi tanpa kotak card.
  - Nomor urut berformat tipografi tegas khas instansi dengan dukungan rich-text pada butir misi.
  - Pesan informatif rapi bila data belum tersedia.
- **Sejarah Singkat**: Narasi berdirinya madrasah disusun dalam format paragraf mengalir.
- **Struktur Organisasi**:
  - Susunan bagan kepemimpinan interaktif dengan foto pejabat madrasah.
  - Penataan bertingkat responsif berdasarkan urutan jabatan, dengan kartu kompak pada layar ponsel.
- **Fasilitas Madrasah**:
  - Grid fasilitas 2 kolom pada mobile dan 3 kolom pada desktop.
  - Menampilkan thumbnail sarana, ikon kategori, dan nama fasilitas.

#### D. Halaman Berita (`Berita.jsx` & `BeritaDetail.jsx`)
- Toolbar pencarian instan berdasarkan judul atau isi artikel.
- Filter pill kategori berita dinamis (Semua, Akademik, Kesiswaan, Keagamaan, dsb.).
- Grid berita seragam (2 kolom di mobile, 3 kolom di desktop) menggunakan `NewsCard.jsx`.
- Halaman detail berita lengkap dengan foto tajuk, meta tanggal/penulis, tombol bagikan/salin tautan, serta kolom rekomendasi berita terkini.

#### E. Halaman Galeri Kegiatan (`Galeri.jsx`)
- Album dokumentasi foto kegiatan madrasah dengan filter kategori dan kolom pencarian.
- Kartu grid responsif dengan tombol zoom overlay.
- Modal pratinjau foto resolusi penuh (lightbox) lengkap dengan deskripsi dan tanggal dokumentasi.

#### F. Halaman Pengumuman (`Pengumuman.jsx` & `DetailPengumuman.jsx`)
- Daftar surat edaran resmi madrasah dengan filter pencarian menggunakan `AnnouncementCard.jsx`.
- Penanda keberadaan berkas lampiran (PDF, dokumen edaran).
- Halaman detail pengumuman yang menyediakan pratinjau/unduhan berkas lampiran resmi.

#### G. Halaman Agenda Kegiatan (`Agenda.jsx`)
- Tab pemisah antara *Agenda Mendatang* dan *Semua Agenda*.
- Blok visual tanggal (hari dan bulan) berstandar kalender instansi.
- Fitur simpan langsung ke kalender pengguna via berkas `.ics` (*iCalendar standard*).

#### H. Halaman Prestasi (`Prestasi.jsx`)
- Katalog raihan juara santri berjenjang (Sekolah, Kecamatan, Kabupaten/Kota, Provinsi, Nasional, Internasional).
- Penanda medali/gelar kejuaraan dan nama siswa peraih prestasi.

#### I. Halaman Pusat Unduhan (`Unduhan.jsx`)
- Repositori berkas formulir, panduan, dan regulasi madrasah.
- Ikon penanda tipe berkas otomatis (PDF, Word, Excel, PowerPoint, ZIP).
- Indikator ukuran file dan counter jumlah unduhan.

#### J. Halaman Tanya Jawab / FAQ (`Faq.jsx`)
- Akordeon tanya-jawab interaktif terbagi per kategori.
- Integrasi Schema.org `FAQPage` JSON-LD untuk optimasi SEO mesin pencari.
- Kartu CTA kontak langsung via WhatsApp/Email madrasah.

#### K. Footer Lembaga (`Footer.jsx`)
- Identitas lengkap madrasah, logo, NPSN, dan deskripsi institusi.
- Kolom tautan cepat (Berita, Pengumuman, Agenda, Prestasi).
- Kolom layanan (Pusat Unduhan, FAQ, Portal SPMB, RDM, Akses Pengelola).
- Informasi kontak resmi (telepon, WhatsApp, email) dan peta lokasi.

---

### 4.2 Modul Autentikasi & Portal SPMB (Pendaftar)

1. **Registrasi, Verifikasi & Otentikasi**:
   - Registrasi akun calon pendaftar (`Register.jsx`, `spmb/Register.jsx`) dengan validasi kekuatan kata sandi (`PasswordStrength.jsx`).
   - Verifikasi email berbasis OTP (`VerifikasiEmail.jsx`, `KonfirmasiEmail.jsx`) dan pemulihan kata sandi (`LupaPassword.jsx`, `ResetPassword.jsx`).
   - Dukungan masuk menggunakan akun Google (`GoogleAuth.jsx`).
   - Proteksi rute pendaftar dengan `SpmbGuard.jsx`.
2. **Dashboard Pendaftar (`spmb/Dashboard.jsx`)**:
   - Pemantauan status seleksi: *Belum Isi* (`BELUM_ISI`), *Ditinjau* (`DITINJAU`), *Lulus Administrasi* (`LULUS_ADMINISTRASI`), *Tidak Lulus* (`TIDAK_LULUS`), *Lulus Final* (`LULUS_FINAL`).
   - Informasi tahapan pendaftaran, catatan panitia, dan pencetakan `SuratKeteranganLulus.jsx` bagi pendaftar yang dinyatakan lulus.
3. **Formulir & Dokumen SPMB (`spmb/SPMBForm.jsx`)**:
   - Data pribadi calon siswa (NIK, NISN, nama lengkap, tempat/tanggal lahir, jenis kelamin, agama, alamat, asal sekolah).
   - Data orang tua / wali (nama ayah/ibu, pekerjaan, nomor HP, alamat orang tua).
   - Unggah berkas syarat sesuai `JenisDokumen`: `PAS_FOTO`, `KARTU_KELUARGA`, `AKTA_KELAHIRAN`, `IJAZAH`, `SKHU`.
4. **Navigasi SPMB (`SPMBSidebar.jsx` & `SPMBTopbar.jsx`)**:
   - Navigasi ringkas khusus pendaftar (*Dashboard* dan *Formulir & Dokumen*).

---

### 4.3 Modul Panel Admin (Pengelola)

1. **Otentikasi & Otorisasi Pengelola**:
   - Login admin/operator dengan token JWT ganda (Access Token + Refresh Token).
   - Proteksi rute panel admin dengan `AdminGuard.jsx` (`ADMIN` & `OPERATOR`) serta `MainAdminGuard.jsx` (khusus `ADMIN`).
   - Halaman profil akun pengelola (`AdminProfile.jsx`) untuk memperbarui data diri & kata sandi.
2. **Dashboard Pengelola (`admin/Dashboard.jsx`)**:
   - Metrik utama: Total pendaftar SPMB, pendaftar yang perlu ditinjau, total konten aktif, dan pesan kontak masuk.
   - Tabel sebaran status pendaftaran SPMB beserta persentase porsi seleksi.
   - Tabel ringkasan kelengkapan profil sekolah dengan tautan langsung ke modul editor terkait.
3. **Manajemen Pendaftar SPMB (`AdminSPMB.jsx`)**:
   - Tabel data pendaftar dengan pencarian, filter status seleksi, dan penomoran.
   - Modal peninjauan berkas (`PendaftarDetailModal.jsx`) dan penetapan status kelulusan (`PendaftarStatus.jsx`).
   - Pengaturan template surat kelulusan (`PengaturanSuratModal.jsx`): tahun ajaran, kode surat, tempat penerbitan, ketua panitia, kepala madrasah, dan catatan surat (`PengaturanPPDB`).
   - Fitur ekspor data pendaftar.
4. **Manajemen Profil Lembaga & RDM**:
   - `AdminProfilIdentitas.jsx`: Nama lembaga, NPSN, akreditasi, tagline, deskripsi, logo, dan banner (dengan `ImageCropperModal.jsx`).
   - `AdminProfilKontak.jsx`: Nomor telepon, WhatsApp, email, alamat, dan link Google Maps.
   - `AdminProfilVisiMisi.jsx`: Editor teks visi dan susunan butir misi berbasis rich-text.
   - `AdminProfilSejarah.jsx`: Editor narasi sejarah berdirinya madrasah.
   - `AdminProfilStruktur.jsx`: Manajemen data pejabat, guru, dan staf (nama, jabatan, foto, urutan bagan).
   - `AdminProfilFasilitas.jsx`: Manajemen unit sarana madrasah (nama, foto, kategori ikon, deskripsi).
   - `AdminRdm.jsx`: Pengaturan integrasi tautan Rapor Digital Madrasah (`rdmUrl`, `rdmKeterangan`, `rdmAktif`).
5. **Manajemen Konten Publik (CMS)**:
   - Modul CRUD lengkap untuk Berita (`AdminBerita.jsx`), Pengumuman (`AdminPengumuman.jsx`), Agenda (`AdminAgenda.jsx`), Prestasi (`AdminPrestasi.jsx`), Unduhan (`AdminUnduhan.jsx`), Galeri (`AdminGaleri.jsx`), dan FAQ (`AdminFaq.jsx`).
   - Editor artikel `RichTextEditor.jsx` (TipTap) dengan dukungan format teks, list, kutipan, perataan teks, dan pembersihan tampilan tombol simpan/muat ulang admin (`GlobalSavingOverlay.jsx`, `UploadLoadingOverlay.jsx`).
6. **Manajemen Pengelola (`AdminPengelola.jsx`)**:
   - Khusus `ADMIN`: menambah, mengubah peran (`ADMIN` / `OPERATOR`), dan mengaktifkan/menonaktifkan akun pengelola (`isActive`).

---

## 5. Kebutuhan Non-Fungsional (Non-Functional Requirements)

### 5.1 Desain & Pengalaman Pengguna (UI/UX)
- **Desain Zamrud Modern & Slate**: Palet warna institusi yang bersih dan modern (`#047857` brand emerald, `#f8fafc` slate canvas, `#ffffff` paper, `#0f172a` slate ink) dengan font `Plus Jakarta Sans`.
- **Aksesibilitas & Gerak**: Mendukung `prefers-reduced-motion`, navigasi keyboard, dan kontras teks sesuai standar keterbacaan.
- **Proporsi Mobile & Form**:
  - Ukuran card fasilitas, berita, dan galeri diskalakan **70% lebih ramping** pada layar smartphone.
  - Sembunyikan scrollbar pada form isian data, input, textarea, dan dialog modal untuk menjaga kerapian visual, sementara area scroll admin memakai utilitas `.admin-scroll`.
- **State Data Kosong & Error Terpadu**:
  - Jika data belum diinput, tampilkan pesan institusional spesifik: `[Nama Data] belum tersedia.` tanpa kotak dashed tebal atau font miring.
  - Ketika terjadi kegagalan pengambilan data dari server, gunakan komponen notifikasi bawaan `<Alert tone="error">{errorMsg}</Alert>`.

### 5.2 Keamanan & Integritas Data
- Password pengguna di-hash menggunakan algoritma `bcryptjs`.
- Verifikasi otorisasi pada endpoint sensitif menggunakan Bearer JWT middleware serta pengecekan status aktif akun (`isActive`) dan peran (`ADMIN` / `OPERATOR` / `CALON_PENDAFTAR`).
- Perlindungan header HTTP dengan `helmet`, kebijakan `cors` ketat, dan pembatasan laju permintaan (`express-rate-limit`).
- Validasi ketat input request dengan `zod` serta sanitasi HTML untuk mencegah celah XSS pada konten rich-text dan OAuth.
- Pembatasan percobaan OTP email (`emailOtpAttempts`) dan kedaluwarsa token (`emailOtpExpires`, `resetTokenExpires`).
- Pembatasan tipe MIME dan ukuran berkas maksimum pada pengunggahan gambar/dokumen serta pemrosesan ulang gambar via `sharp`.

### 5.3 Kinerja & Kompatibilitas
- Code-splitting berbasis rute dengan TanStack Router untuk mempercepat *First Contentful Paint* (FCP).
- Strategi caching data publik melalui TanStack Query dengan revalidasi pintar di latar belakang.
- Responsif penuh di berbagai ukuran layar: Desktop (>= 1024px), Tablet (640px - 1023px), dan Ponsel (< 640px).

---

## 6. Struktur Skema Database Utama (Prisma)

```mermaid
erDiagram
    User ||--o| PendaftaranPPDB : "memiliki profil SPMB"
    User ||--o{ Berita : "menulis"
    User {
        string id PK
        string nama
        string email UK
        string password
        enum role "ADMIN | OPERATOR | GURU | SISWA | ORANG_TUA | CALON_PENDAFTAR"
        boolean isVerified
        boolean isActive
        datetime createdAt
    }

    PendaftaranPPDB ||--o| BiodataSiswaPPDB : "memiliki"
    PendaftaranPPDB ||--o| DataOrangTuaPPDB : "memiliki"
    PendaftaranPPDB ||--o{ DokumenPPDB : "melampirkan"
    PendaftaranPPDB {
        string id PK
        string nomorPendaftaran UK
        string userId FK
        enum status "BELUM_ISI | DITINJAU | LULUS_ADMINISTRASI | TIDAK_LULUS | LULUS_FINAL"
        string gelombang
        string catatan
        datetime createdAt
    }

    BiodataSiswaPPDB {
        string id PK
        string pendaftaranId FK
        string namaLengkap
        string nisn
        string nik
        string tempatLahir
        datetime tanggalLahir
        enum jenisKelamin "LAKI_LAKI | PEREMPUAN"
        string asalSekolah
    }

    DataOrangTuaPPDB {
        string id PK
        string pendaftaranId FK
        string namaAyah
        string pekerjaanAyah
        string namaIbu
        string pekerjaanIbu
    }

    DokumenPPDB {
        string id PK
        string pendaftaranId FK
        enum jenisDokumen "PAS_FOTO | KARTU_KELUARGA | AKTA_KELAHIRAN | IJAZAH | SKHU"
        string fileUrl
        boolean isVerified
    }

    PengaturanPPDB {
        string id PK
        string tahunAjaran
        string kodeSurat
        string tempatPenerbitan
        string namaKetuaPanitia
        string namaKepalaMadrasah
    }

    Berita }o--o| KategoriBerita : "tergolong dalam"
    Berita {
        string id PK
        string judul
        string slug UK
        string konten
        string gambar
        boolean isPublished
        string authorId FK
        string kategoriId FK
        datetime createdAt
    }

    Pengumuman {
        string id PK
        string judul
        string slug UK
        string konten
        string fileUrl
        boolean isPublished
        datetime createdAt
    }

    Galeri {
        string id PK
        string judul
        string kategori
        string imageUrl
        string deskripsi
        datetime createdAt
    }

    Agenda {
        string id PK
        string judul
        string slug UK
        datetime mulai
        datetime selesai
        string lokasi
        string deskripsi
        boolean isPublished
    }

    Prestasi {
        string id PK
        string judul
        string peraih
        string tingkat
        string juara
        int tahun
        string gambar
        boolean isPublished
    }

    Unduhan {
        string id PK
        string judul
        string kategori
        string fileUrl
        string namaFile
        string tipeFile
        int ukuran
        int jumlahUnduhan
    }

    Faq {
        string id PK
        string kategori
        string pertanyaan
        string jawaban
        int urutan
        boolean isPublished
    }

    PesanKontak {
        string id PK
        string nama
        string email
        string subjek
        string pesan
        boolean isRead
        datetime createdAt
    }

    ProfilSekolah {
        string id PK
        string namaSekolah
        string npsn
        string akreditasi
        string tagline
        string visi
        json misi
        string sejarah
        string logo
        string banner
        string telepon
        string whatsapp
        string email
        string alamat
        string rdmUrl
        boolean rdmAktif
    }

    StrukturOrganisasi {
        string id PK
        string nama
        string jabatan
        string foto
        int urutan
    }

    Fasilitas {
        string id PK
        string nama
        string deskripsi
        string ikon
        string gambar
        int urutan
    }
```

---

## 7. Rencana Rilis & Pemeliharaan

1. **Fase 1 (Selesai)**:
   - Migrasi arsitektur ke monorepo TanStack (Router & Query).
   - Penyesuaian layout publik standar madrasah (Breadcrumbs bersih, heading institusional, grid 2 kolom mobile berskala 70%).
   - Pembagian modul `Navbar` dan `MobileNavbar` (drawer slide-in dari kanan).
   - Standardisasi pesan kosong `[Item] belum tersedia.` dan integrasi `<Alert tone="error">`.
2. **Fase 2 (Selesai)**:
   - Pembaruan sistem desain ke palet **Zamrud Modern & Slate**, logo sidebar dinamis dari database, dan penyederhanaan aksi simpan admin.
   - Penambahan rich-text editor TipTap pada konten & butir misi dengan kontrol perataan teks.
   - Penambahan peran `OPERATOR`, status aktif akun (`isActive`), serta halaman `AdminPengelola.jsx`.
   - Penambahan pengaturan integrasi RDM (`AdminRdm.jsx`) dan pengaturan surat kelulusan SPMB (`PengaturanSuratModal.jsx`).
   - Penguatan keamanan (OAuth, CORS, XSS, Helmet, Rate Limit), skrip dev tunggal (`npm run dev`), dan pengujian server dengan Vitest + Supertest.
3. **Fase 3 (Mendatang)**:
   - Integrasi gerbang notifikasi WhatsApp otomatis untuk pembaruan status kelulusan SPMB.
   - Penambahan fitur ekspor laporan pendaftar berformat spreadsheet Excel (`.xlsx`).
   - Backup basis data terjadwal otomatis.
