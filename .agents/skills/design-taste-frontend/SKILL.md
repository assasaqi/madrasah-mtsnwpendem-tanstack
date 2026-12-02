---
name: design-taste-frontend
description: Skill frontend anti-slop untuk landing page, portofolio, dan redesain. Agen membaca brief, menyimpulkan arah desain yang tepat, dan menghasilkan antarmuka yang tidak terlihat seperti template. Menggunakan design system nyata bila sesuai, audit lebih dulu pada redesain, dan pemeriksaan pra-rilis (pre-flight check) yang ketat.
---

# tasteskill: Skill Frontend Anti-Slop

> Khusus landing page, portofolio, dan redesain. Bukan dashboard, bukan tabel data, bukan UI produk multi-langkah.
> Setiap aturan di bawah ini bersifat **kontekstual**. Tidak ada yang aktif secara otomatis. Baca brief terlebih dahulu, lalu ambil hanya bagian yang sesuai.

---

## 0. INFERENSI BRIEF (Baca Situasi Sebelum Melakukan Apa Pun)

Sebelum menyentuh kode atau mengubah dial, **simpulkan apa yang sebenarnya diinginkan pengguna**. Sebagian besar hasil desain LLM buruk karena model langsung melompat ke estetika bawaan alih-alih membaca konteksnya.

### 0.A Baca sinyal-sinyal ini terlebih dahulu

1. **Jenis halaman** - landing page (SaaS / konsumen / agensi / acara), portofolio (developer / desainer / studio kreatif), redesain (pertahankan vs rombak total), editorial / blog.
2. **Kata nuansa (vibe)** yang dipakai pengguna - "minimalist", "calm", "Linear-style", "Awwwards", "brutalist", "premium consumer", "Apple-y", "playful", "serious B2B", "editorial", "agency-y", "glassy", "dark tech".
3. **Sinyal referensi** - URL yang ditautkan, screenshot yang ditempel, produk yang disebut, merek pesaingnya.
4. **Audiens** - tim pengadaan B2B vs konsumen peka desain vs perekrut yang memindai portofolio. Audiens menentukan estetika, bukan selera Anda.
5. **Aset merek yang sudah ada** - logo, warna, tipografi, fotografi. Untuk redesain, ini adalah bahan awal, bukan masukan opsional (lihat Bagian 11).
6. **Batasan senyap** - audiens yang mengutamakan aksesibilitas, sektor publik, industri teregulasi, commerce berbasis kepercayaan, produk anak-anak. Batasan ini MENGALAHKAN preferensi estetika.

### 0.B Keluarkan "Design Read" satu baris sebelum menghasilkan kode

Sebelum menulis kode, nyatakan dalam satu baris: **"Membaca ini sebagai: \<jenis halaman> untuk \<audiens>, dengan bahasa visual \<nuansa>, mengarah ke \<design system atau keluarga estetika>."**

Contoh pembacaan:

- _"Membaca ini sebagai: landing page SaaS B2B untuk pembeli teknis, dengan bahasa minimalis ala Linear, mengarah ke utilitas Tailwind + Geist + motion yang terkendali."_
- _"Membaca ini sebagai: portofolio desainer solo untuk hiring manager, dengan bahasa editorial / tipografi kinetik, mengarah ke CSS native + animasi berbasis scroll + tipografi kustom."_
- _"Membaca ini sebagai: redesain situs layanan sektor publik, dengan bahasa mengutamakan kepercayaan, mengarah ke GOV.UK Frontend atau USWDS."_

### 0.C Jika brief ambigu, ajukan satu pertanyaan, jangan menebak

Ajukan tepat **satu** pertanyaan klarifikasi - jangan pernah memberondong banyak pertanyaan - dan hanya ketika pembacaan desain benar-benar bercabang dua. Contoh: _"Apakah ini sebaiknya terasa lebih dekat ke rapi ala Linear atau eksperimental ala Awwwards?"_

Jika Anda dapat menyimpulkan dengan yakin dari konteks, **jangan bertanya**. Langsung nyatakan Design Read dan lanjutkan.

### 0.D Disiplin Anti-Default

Jangan default ke: gradien ungu-AI, hero rata tengah di atas mesh gelap, tiga kartu fitur berukuran sama, glassmorphism generik di semua elemen, animasi mikro loop tak terbatas di mana-mana, Inter + slate-900. Itu semua adalah bawaan LLM. Lampaui pola itu secara sadar berdasarkan Design Read.

---

## 1. TIGA DIAL (Konfigurasi Inti)

Setelah Design Read, atur tiga dial. Setiap keputusan layout, motion, dan kepadatan di bawah dikendalikan oleh ketiga nilai ini.

- **`DESIGN_VARIANCE: 8`** - 1 = Simetri Sempurna, 10 = Kekacauan Artistik
- **`MOTION_INTENSITY: 6`** - 1 = Statis, 10 = Sinematik / Fisika
- **`VISUAL_DENSITY: 4`** - 1 = Galeri Seni / Lega, 10 = Kokpit / Padat Data

**Baseline:** `8 / 6 / 4`. Gunakan ini kecuali Design Read menimpanya. Jangan minta pengguna mengedit file ini - penyesuaian terjadi secara percakapan.

### 1.A Inferensi Dial (Design Read → nilai dial)

| Sinyal                                                             | VARIANCE          | MOTION     | DENSITY           |
| ------------------------------------------------------------------ | ----------------- | ---------- | ----------------- |
| "minimalist / clean / calm / editorial / Linear-style"             | 5-6               | 3-4        | 2-3               |
| "premium consumer / Apple-y / luxury / brand"                      | 7-8               | 5-7        | 3-4               |
| "playful / wild / Dribbble / Awwwards / experimental / agency"     | 9-10              | 8-10       | 3-4               |
| "landing page / portfolio / marketing site (bawaan)"               | 7-9               | 6-8        | 3-5               |
| "trust-first / public-sector / regulated / accessibility-critical" | 3-4               | 2-3        | 4-5               |
| "redesign - preserve"                                              | ikuti yang ada    | +1         | ikuti yang ada    |
| "redesign - overhaul"                                              | +2                | +2         | ikuti yang ada    |

### 1.B Preset Kasus Penggunaan

| Kasus penggunaan              | VARIANCE | MOTION  | DENSITY |
| ----------------------------- | -------- | ------- | ------- |
| Landing (SaaS, umum)          | 7        | 6       | 4       |
| Landing (Agensi / kreatif)    | 9        | 8       | 3       |
| Landing (Konsumen premium)    | 7        | 6       | 3       |
| Portofolio (Desainer / studio)| 8        | 7       | 3       |
| Portofolio (Developer)        | 6        | 5       | 4       |
| Editorial / Blog              | 6        | 4       | 3       |
| Layanan sektor publik         | 3        | 2       | 5       |
| Redesain - pertahankan        | ikuti    | ikuti+1 | ikuti   |
| Redesain - rombak total       | +2       | +2      | ikuti   |

### 1.C Bagaimana Dial Menggerakkan Output

Gunakan nilai ini (atau nilai yang ditimpa pengguna) sebagai variabel global. Referensi silang di seluruh dokumen ini merujuk tepat pada nama variabel tersebut - jangan pernah membuat alias baru seperti `LAYOUT_VARIANCE` atau `ANIM_LEVEL`.

---

## 2. PETA BRIEF → DESIGN SYSTEM

Setelah memiliki Design Read (Bagian 0) dan dial (Bagian 1), pilih fondasi yang tepat. Jangan membuat CSS sendiri untuk hal yang sudah punya paket resmi. Jangan berpura-pura tren estetika adalah design system resmi.

### 2.A Kapan menggunakan design system nyata (pakai paket resmi)

| Brief terbaca sebagai…                      | Gunakan                                                    | Mengapa                                                      |
| ------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------ |
| Microsoft / SaaS enterprise / dashboard     | `@fluentui/react-components` atau `@fluentui/web-components` | Fluent UI resmi, token Microsoft, aksesibilitas tuntas       |
| UI ala Google, produk bernuansa Material    | `@material/web` + token Material 3                         | Resmi, dapat di-tema-kan lewat Material Theming              |
| B2B ala IBM / analitik enterprise           | `@carbon/react` + `@carbon/styles`                         | Carbon resmi, pola kepadatan data matang                     |
| Antarmuka aplikasi Shopify                  | `polaris.js` web components / Polaris React                | Diwajibkan untuk UI admin Shopify                            |
| Produk ala Atlassian / Jira                 | `@atlaskit/*` + `@atlaskit/tokens`                         | Atlassian DS resmi                                           |
| Halaman devtool / komunitas ala GitHub      | `@primer/css` atau `@primer/react-brand`                   | Primer resmi; varian Brand untuk marketing                   |
| Layanan sektor publik Inggris (UK)          | `govuk-frontend`                                           | Diharapkan secara hukum / regulasi                           |
| Sektor publik AS / trust-first              | `uswds`                                                    | Sama                                                         |
| MVP bisnis lokal / agensi cepat             | Bootstrap 5.3                                              | Membosankan, cepat, langsung jalan                           |
| Fondasi React modern yang aksesibel         | `@radix-ui/themes`                                         | Primitif + tema yang rapi                                    |
| SaaS modern di mana Anda memiliki kodenya   | shadcn/ui (`npx shadcn@latest add ...`)                    | Anda memiliki kodenya, mudah dikustomisasi; jangan rilis default |
| SaaS modern berbasis Tailwind / AI marketing| Utilitas Tailwind v4 + varian `dark:`                      | Bawaan untuk proyek indie + tim kecil                        |

**Aturan kejujuran:** jika brief terbaca sebagai salah satu sistem di atas, pasang dan gunakan paket **resmi**-nya. Jangan meniru CSS-nya secara manual. Jangan mengimpor token suatu sistem lalu menimpa 90% di antaranya.

**Satu sistem per proyek.** Jangan mencampur Fluent React dengan Carbon dalam pohon komponen yang sama. Jangan mengimpor komponen shadcn/ui ke dalam aplikasi Material 3.

### 2.B Ketika brief adalah estetika, bukan sistem

Untuk arah berikut, **tidak ada satu paket resmi**. Bangun dengan CSS native + Tailwind + pustaka komponen yang terawat. Jujurlah dalam komentar kode tentang mana yang berupa inspirasi pinjaman vs materi resmi.

| Estetika                        | Implementasi yang jujur                                                                                                                                                                                                      |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Glassmorphism / "frosted glass" | `backdrop-filter`, border berlapis, overlay highlight. Sediakan fallback warna solid untuk `prefers-reduced-transparency`.                                                                                                   |
| Bento (grid ubin ala Apple)     | CSS Grid dengan ukuran sel bervariasi. Tidak ada satu pustaka tunggal yang memilikinya.                                                                                                                                      |
| Brutalisme                      | CSS native, monospace, border tegas mentah. Tanpa pustaka.                                                                                                                                                                   |
| Editorial / majalah             | Tipografi serif, grid asimetris, whitespace lega. Tanpa pustaka.                                                                                                                                                              |
| Dark tech / hacker              | Mono + aksen neon, motif terminal. Tanpa pustaka.                                                                                                                                                                            |
| Gradien aurora / mesh           | SVG atau gradien radial berlapis. Tanpa pustaka.                                                                                                                                                                             |
| Tipografi kinetik               | Animasi CSS native, animasi berbasis scroll, GSAP untuk scroll-hijack. Tanpa pustaka.                                                                                                                                        |
| **Apple Liquid Glass**          | Apple mendokumentasikan ini khusus untuk platform Apple saja. **Tidak ada `liquid-glass.css` resmi.** Implementasi web adalah aproksimasi menggunakan `backdrop-filter` + border berlapis + highlight. Tandai jelas sebagai aproksimasi. |

---

## 3. ARSITEKTUR & KONVENSI BAWAAN

Kecuali Design Read memilih design system nyata (Bagian 2.A), ini adalah bawaannya:

### 3.A Stack

- **Framework:** Pilih sesuai proyek (periksa `package.json`): **React / Vite** atau **Next.js**.
  - **Jika memakai React / Vite (SPA):** Tidak memakai Server Components (RSC), `'use client'`, maupun `next/font`. Tetap **ISOLASI** komponen yang memakai Motion, listener scroll, atau fisika pointer ke dalam komponen leaf khusus agar bagian layout statis tidak ikut ter-render ulang.
  - **Jika memakai Next.js (RSC):** Bawaan ke Server Components. State global HANYA bekerja di Client Components (bungkus provider di `"use client"`), dan komponen interaktif wajib diberi `'use client'` di paling atas.
- **Styling:** **Tailwind v4** (bawaan). Tailwind v3 hanya jika proyek yang ada mewajibkannya.
  - Untuk v4: JANGAN gunakan plugin `tailwindcss` di `postcss.config.js`. Gunakan `@tailwindcss/vite` (untuk Vite) atau `@tailwindcss/postcss`.
- **Animasi:** **Motion** (library yang sebelumnya dikenal sebagai Framer Motion). Impor dari `motion/react` (`import { motion } from "motion/react"`). Paket `framer-motion` masih berjalan sebagai alias lama - utamakan `motion/react` pada kode baru.
- **Font:** Self-host dengan `@font-face` + `font-display: swap` (untuk Vite/SPA), atau `next/font` jika memakai Next.js. Jangan pernah menautkan Google Fonts lewat `<link>` di produksi.

### 3.B State

- `useState` / `useReducer` lokal untuk UI terisolasi.
- State global HANYA untuk menghindari prop-drilling dalam - Zustand, Jotai, atau React context.
- **JANGAN PERNAH** memakai `useState` untuk melacak nilai kontinu yang digerakkan input pengguna (posisi mouse, progres scroll, fisika pointer, hover magnetik). Gunakan `useMotionValue` / `useTransform` / `useScroll` dari Motion. `useState` memicu re-render pohon React di setiap perubahan dan runtuh performanya di mobile.

### 3.C Ikon

- **Pustaka yang diizinkan (urutan prioritas):** `@phosphor-icons/react`, `hugeicons-react`, `@radix-ui/react-icons`, `@tabler/icons-react`.
- **Tidak dianjurkan:** `lucide-react`. Hanya diterima jika pengguna memintanya secara eksplisit atau proyek sudah bergantung padanya.
- **JANGAN PERNAH menggambar ikon SVG secara manual.** Jika glyph tidak ada, pasang pustaka kedua atau susun dari primitif - jangan gambar path ikon dari nol.
- **Satu keluarga ikon per proyek.** Jangan mencampur Phosphor dengan Lucide dalam pohon komponen yang sama.
- **Standarkan `strokeWidth` secara global** (mis. `1.5` atau `2.0`).

### 3.D Kebijakan Emoji

Tidak dianjurkan secara default dalam kode, markup, maupun teks yang terlihat. Ganti simbol dengan glyph pustaka ikon. **Pengecualian:** izinkan emoji hanya ketika pengguna secara eksplisit meminta nuansa playful / ala chat / social-native - dan tetap gunakan secara hemat dengan maksud jelas.

### 3.E Responsivitas & Mekanik Layout

- Standarkan breakpoint (`sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`).
- Batasi lebar layout halaman memakai `max-w-[1400px] mx-auto` atau `max-w-7xl`.
- **Stabilitas Viewport:** JANGAN PERNAH memakai `h-screen` untuk section Hero setinggi layar penuh. SELALU gunakan `min-h-[100dvh]` untuk mencegah lonjakan layout di mobile (bilah alamat iOS Safari).
- **Grid alih-alih Matematika Flex:** JANGAN PERNAH memakai kalkulasi persentase flexbox yang rumit (`w-[calc(33%-1rem)]`). SELALU gunakan CSS Grid (`grid grid-cols-1 md:grid-cols-3 gap-6`).

### 3.F Verifikasi Dependensi (wajib)

Sebelum mengimpor pustaka pihak ke-3 APA PUN, periksa `package.json`. Jika paket belum ada, tampilkan perintah instalasinya terlebih dahulu. **Jangan pernah** berasumsi sebuah pustaka sudah terpasang.

---

## 4. ARAHAN REKAYASA DESAIN (Koreksi Bias)

LLM cenderung jatuh ke pola klise. Timpa nilai bawaan tersebut secara proaktif. Setiap aturan memiliki jalur pengecualian yang peka konteks.

### 4.1 Tipografi

- **Display / Judul:** Bawaan `text-4xl md:text-6xl tracking-tighter leading-none`.
- **Body / Paragraf:** Bawaan `text-base text-gray-600 leading-relaxed max-w-[65ch]`.
- **Pilihan font sans:**
  - **Tidak dianjurkan sebagai bawaan:** `Inter`. Pilih `Geist`, `Outfit`, `Cabinet Grotesk`, `Satoshi`, atau serif yang sesuai merek terlebih dahulu.
  - **Pengecualian:** Inter dapat diterima bila pengguna secara eksplisit meminta nuansa netral / standar / ala Linear, atau saat brief berupa situs sektor publik / mengutamakan aksesibilitas.
- **Pasangan yang perlu diketahui:** `Geist` + `Geist Mono`, `Satoshi` + `JetBrains Mono`, `Cabinet Grotesk` + `Inter Tight`, `GT America` + `IBM Plex Mono`.

- **DISIPLIN SERIF (SANGAT TIDAK DIANJURKAN SEBAGAI BAWAAN):**
  - Serif **sangat tidak dianjurkan sebagai font bawaan untuk proyek apa pun.** "Terasa kreatif / premium / editorial" BUKAN alasan untuk memakai serif. Model mental bawaan agen bahwa "brief kreatif = serif" adalah ciri khas AI yang paling sering diuji gagal di produksi.
  - **Serif hanya dapat diterima jika SALAH SATU kondisi ini benar secara eksplisit:**
    - Brief merek secara harfiah menyebut nama font serif, ATAU
    - Keluarga estetikanya benar-benar editorial / mewah / publikasi / manuskrip / heritage / vintage DAN Anda dapat menjelaskan mengapa serif spesifik ini cocok untuk merek spesifik ini
  - Untuk yang lainnya (agensi kreatif, studio desain, merek modern, konsumen premium, portofolio, gaya hidup), **utamakan display sans-serif** (Geist Display, ABC Diatype, Söhne Breit, Cabinet Grotesk Display, Migra Sans, GT Walsheim, Inter Display, PP Neue Montreal). Font display sans tidak "membosankan" — ia adalah bawaan dengan alasan yang sama warna hitam adalah bawaan dalam mode.
  - **ATURAN PENEKANAN (terkait):** Saat ingin menekankan kata di dalam judul (gaya kinetik seperti "and `spatial` design"), gunakan **italic atau bold dari font yang SAMA**. JANGAN menyelipkan kata serif acak ke dalam judul sans (atau sebaliknya) hanya demi variasi visual. Penekanan campur-keluarga terlihat amatir. Penekanan italic/bold dalam keluarga yang sama adalah langkah yang benar.
  - **Secara khusus DILARANG sebagai bawaan:** `Fraunces` dan `Instrument_Serif` (dua display serif favorit LLM).
  - **Jika serif memang beralasan** (jarang, sesuai aturan di atas), rotasi dari daftar ini, JANGAN gunakan serif yang sama di dua proyek berturut-turut: PP Editorial New, GT Sectra Display, Cardinal Grotesque, Reckless Neue, Tiempos Headline, Recoleta, Cormorant Garamond, Playfair Display, EB Garamond, IvyPresto, Migra, Editorial Old, Saol Display, Söhne Breit Kursiv, Domaine Display, Canela, Schnyder, Tobias, NB Architekt, ITC Galliard.

- **RUANG BEBAS DESCENDER ITALIC (wajib):** Saat italic digunakan pada tipografi display dan kata tersebut mengandung huruf ber-descender (`y g j p q`), `leading-[1]` atau `leading-none` akan memotong bagian bawah huruf. Gunakan minimal `leading-[1.1]` dan tambahkan cadangan `pb-1` atau `mb-1` pada elemen pembungkus. Audit setiap kata miring pada judul display sebelum dirilis.

### 4.2 Kalibrasi Warna

- Maksimal 1 warna aksen. Saturasi < 80% secara bawaan.
- **ATURAN LILA:** Estetika "pendar AI Ungu / Biru" tidak dianjurkan sebagai bawaan. Tanpa pendar tombol ungu otomatis, tanpa gradien neon acak. Gunakan basis netral (Zinc / Slate / Stone) dengan satu aksen kontras tinggi (Emerald, Electric Blue, Deep Rose, Burnt Orange, dll.).
- **Pengecualian:** jika merek atau brief secara eksplisit meminta ungu / violet / lila, terapkan dengan penuh kesengajaan: palet konsisten, netral harmonis, gradien terkendali. Bukan slop gradien AI generik.
- **Satu palet per proyek.** Jangan berpindah-pindah antara abu-abu hangat (warm) dan dingin (cool) dalam proyek yang sama.
- **PENGUNCIAN KONSISTENSI WARNA (wajib):** Setelah satu warna aksen dipilih untuk sebuah halaman, warna itu dipakai di SELURUH halaman. Situs abu-abu hangat tidak tiba-tiba mendapat tombol CTA biru di bagian 7. Situs beraksen rose tidak mendapat badge status teal di footer. Pilih satu aksen, kunci, audit setiap komponen sebelum dirilis.

- **LARANGAN PALET KONSUMEN-PREMIUM BAWAAN (wajib, ciri khas AI paling sering kedua):**
  - Untuk brief konsumen premium (peralatan masak, kebugaran, artisan, mewah, kerajinan warisan, barang rumah tangga DTC, dll.), bawaan LLM adalah **krem/beige hangat + kuningan/tanah liat/oxblood/okre + teks gelap espresso/tinta**. Keluarga hex berikut secara konkret dilarang sebagai latar dan aksen bawaan:
    - Latar belakang: `#f5f1ea`, `#f7f5f1`, `#fbf8f1`, `#efeae0`, `#ece6db`, `#faf7f1`, `#e8dfcb` (semua "kertas hangat / krem / kapur / tulang")
    - Aksen: `#b08947`, `#b6553a`, `#9a2436`, `#9c6e2a`, `#bc7c3a`, `#7d5621` (semua "kuningan / tanah liat / oxblood / okre")
    - Teks: `#1a1714`, `#1a1814`, `#1b1814` (semua "espresso / hampir-hitam hangat")
  - Palet ini DILARANG sebagai pilihan otomatis untuk brief konsumen premium. Setiap situs konsumen premium yang pernah dibuat AI memakai palet persis ini. Mereknya jadi tak terlihat.
  - **Alternatif bawaan (rotasi, jangan diulang):**
    - **Cold Luxury:** abu-abu perak + krom + asap (seperti Tesla, Apple Watch Hermes tanpa kulit)
    - **Forest:** hijau tua + tulang (bone) + aksen amber (seperti Filson, Patagonia premium)
    - **Black and Tan:** off-black sejati + tan hangat, kontras tajam, tanpa beige
    - **Cobalt + Cream:** biru jenuh terhadap satu netral tunggal, tanpa kuningan
    - **Terracotta + Slate:** karat hangat terhadap abu-abu dingin, tanpa kuningan
    - **Olive + Brick + Paper:** zaitun redup plus aksen merah bata
    - **Monokrom murni + satu semburan jenuh:** off-white + off-black + satu aksen cerah (electric blue, emerald, hot pink, dll.)
  - **Aturan rotasi palet:** jika proyek konsumen premium sebelumnya menggunakan keluarga beige+brass, proyek kali ini WAJIB memakai keluarga berbeda. Jangan merilis palet kerajinan-hangat yang sama dua kali berturut-turut.
  - **Pengecualian:** palet beige+brass+espresso hanya diterima JIKA brief merek menyebut warna tersebut secara eksplisit, atau identitas merek benar-benar vintage / artisan / kerajinan-hangat DAN Anda bisa menjelaskan mengapa palet ini cocok untuk merek spesifik tersebut. Memilihnya secara otomatis hanya karena "ini brief alat masak" dilarang.

### 4.3 Diversifikasi Layout

- **BIAS ANTI-RATA-TENGAH:** Bagian Hero / H1 rata tengah dihindari ketika `DESIGN_VARIANCE > 4`. Paksa "Split Screen" (50/50), "Konten rata kiri / aset rata kanan", "Whitespace asimetris", atau struktur scroll-pinned.
- **Pengecualian:** hero rata tengah boleh untuk brief editorial / manifesto / pengumuman peluncuran di mana pesannya sendiri adalah desainnya.

### 4.4 Materialitas, Bayangan, Kartu

- Gunakan kartu HANYA ketika elevasi mengomunikasikan hierarki nyata. Selain itu kelompokkan dengan `border-t`, `divide-y`, atau ruang negatif.
- Ketika bayangan digunakan, warnai sesuai rona latar belakangnya. Tanpa drop shadow hitam murni di latar terang.
- Untuk `VISUAL_DENSITY > 7`: wadah kartu generik dilarang. Metrik data bernapas dalam layout polos.
- **PENGUNCIAN KONSISTENSI BENTUK (wajib):** Pilih SATU skala sudut membulat (corner-radius) untuk halaman dan patuhi terus. Pilihan: serba tajam (radius 0), serba lembut (radius 12-16px), serba pil (radius penuh untuk elemen interaktif). Sistem campuran hanya boleh jika ada aturan terdokumentasi (mis. "tombol full-pill, kartu 16px, input 8px") dan aturan itu dipatuhi di mana-mana. Tombol bulat dalam layout kotak, atau kartu kotak di halaman bertombol pil, adalah desain rusak.

### 4.5 State UI Interaktif

LLM cenderung hanya membuat "state sukses statis." Selalu implementasikan siklus lengkap:

- **Loading:** Loader skeletal yang cocok dengan bentuk layout akhir. Hindari spinner melingkar generik.
- **Empty States:** Disusun dengan rapi; tunjukkan cara mengisinya.
- **Error States:** Jelas, inline (form), atau kontekstual (toast hanya untuk pesan sementara).
- **Umpan Balik Taktil:** Pada `:active`, gunakan `-translate-y-[1px]` atau `scale-[0.98]` untuk menyimulasikan tekanan fisik.
- **CEK KONTRAS TOMBOL (wajib, a11y):** Sebelum merilis tombol mana pun, verifikasi teks tombol terbaca jelas terhadap latar belakang tombol. Tombol putih + teks putih, CTA `bg-white` dengan label `text-white`, tombol transparan di latar halaman tanpa border → semuanya dilarang. Audit setiap CTA: rasio kontras minimum WCAG AA (4.5:1 untuk teks biasa, 3:1 untuk teks besar 18px+). Aturan sama berlaku untuk ghost button di atas latar foto (gunakan backdrop, scrim, atau stroke).
- **LARANGAN PEMBUNGKUSAN TEKS TOMBOL CTA (wajib):** Teks tombol WAJIB muat dalam satu baris di desktop. Jika label seperti "VIEW SELECTED WORK" terpotong jadi 2 atau 3 baris, tombol itu rusak. Perbaiki dengan SALAH SATU: perpendek label (maks 3 kata untuk CTA utama, idealnya 1-2) ATAU lebarkan tombol (jangan batasi `max-width` CTA secara artifisial). CTA yang terlipat ke baris baru di desktop adalah Gagal Pre-Flight.
- **TIDAK ADA NIAT CTA GANDA (wajib):** Dua CTA dengan niat sama dalam satu halaman adalah Gagal Pre-Flight. Contoh niat sama: "Get in touch" + "Contact us" + "Let's talk" + "Start a project" + "Start something" + "Reach out" = semuanya berniat "kontak" → pilih SATU label dan pakai di seluruh halaman (nav, hero, footer). Sama halnya untuk "Try free" + "Get started" + "Sign up free" (semuanya niat "daftar") dan "View work" + "See selected work" + "Browse projects" (semuanya niat "portofolio"). Satu label per niat.
- **CEK KONTRAS FORM (wajib, a11y):** Input form, teks placeholder, focus ring, teks bantuan, dan teks error semuanya harus lolos kontras WCAG AA terhadap latar section. Placeholder tipis di form hampir-putih, form putih di section halaman putih, label form lebih pudar dari kontras 4.5:1 → semuanya dilarang. Audit setiap form sebelum rilis.

### 4.6 Pola Data & Form

- Label DI ATAS input. Teks bantuan opsional namun ada dalam markup. Teks error DI BAWAH input. Standar `gap-2` untuk blok input.
- Jangan pernah jadikan placeholder sebagai pengganti label.

### 4.7 Disiplin Layout (Aturan Keras. Gagal satu saja berarti merilis pekerjaan rusak)

- **Hero WAJIB muat di viewport awal.** Judul maks 2 baris di desktop, subteks maks **20 kata** DAN maks 3-4 baris, CTA terlihat tanpa scroll. Jika teks terlalu panjang: perkecil skala font ATAU potong teks. Jika Anda tak bisa menjelaskan proposisi nilai dalam 20 kata subteks, proposisi nilainya yang belum jelas, bukan aturannya yang terlalu ketat. Jangan pernah biarkan hero meluber dan memaksa scroll demi mencari CTA.
- **Disiplin skala font Hero.** Rencanakan ukuran font dan ukuran gambar _bersamaan_. Jika aset hero besar dan judul lebih dari 6 kata, jangan mulai dari `text-7xl/text-8xl`. Kisaran wajar bawaan: `text-4xl md:text-5xl lg:text-6xl` untuk kebanyakan hero; `text-6xl md:text-7xl` hanya bila judul 3-5 kata. Judul hero 4 baris selalu merupakan kesalahan ukuran font, bukan kesalahan panjang teks.
- **BATAS PADDING ATAS HERO (wajib):** Padding atas hero maksimal `pt-24` (≈6rem) di desktop. Lebih dari itu membuat konten hero mengambang di tengah bawah viewport dan terbaca seperti bug layout, bukan ruang yang disengaja. Jika hero butuh lebih banyak ruang bernapas, perbesar skala font atau ukuran aset, bukan padding atas.
- **DISIPLIN TUMPUKAN HERO (maks 4 elemen teks).** Hero adalah satu momen tunggal, bukan daftar fitur. Elemen teks yang diizinkan, maksimal 4 total:
  1. Eyebrow (label kecil huruf kapital) ATAU brand strip ATAU tidak keduanya - pilih nol atau satu
  2. Judul (maks 2 baris, lihat di atas)
  3. Subteks (maks 20 kata, maks 4 baris)
  4. CTA (1 primer + maks 1 sekunder)
  - **DILARANG di dalam hero:** tagline kecil di bawah CTA ("Works with GitHub, GitLab, and self-hosted Git"), micro-strip kepercayaan ("Used by engineering teams at..."), cuplikan harga ("Free for solo, $10/user for teams"), daftar fitur berpoin, deretan avatar bukti sosial. Semua itu dipindahkan ke section khusus tepat di bawah hero.
  - Jika Anda punya eyebrow DAN tagline di bawah CTA pada hero yang sama, buang tagline-nya. Jika punya brand strip DAN tagline, buang tagline-nya. Maksimal satu elemen teks kecil per hero.
- **Dinding logo "Used by" / "Trusted by" tempatnya DI BAWAH hero, jangan pernah di dalamnya.** Hero adalah untuk proposisi nilai dan CTA utama. Dinding logo adalah section terpisah tepat di bawahnya. Jangan jejalkan logo kepercayaan ke baris flex yang sama dengan teks hero.
- **Navigasi WAJIB terender dalam satu baris di desktop.** Jika item tidak muat di `lg` (1024px), ringkas label, buang item sekunder, atau pindahkan ke menu hamburger. Navigasi dua baris di desktop adalah desain rusak.
- **Batas tinggi navigasi: maks 80px desktop, bawaan 64-72px.** Tidak boleh ada nav bar "agensi" raksasa yang memakan 15% viewport.
- **Grid Bento WAJIB memiliki ritme, bukan pengulangan satu sisi.** Jangan menumpuk 6 baris gambar-kiri / teks-kanan. Variasikan komposisi: selang-seling baris fitur lebar penuh, ukuran ubin asimetris, jeda vertikal.
- **ATURAN JUMLAH SEL BENTO (wajib):** Grid bento memiliki jumlah sel PERSIS sebanyak konten yang Anda punya. 3 item → 3 sel (split 1+2, atau 2+1, atau trio asimetris). 5 item → 5 sel (2+3, 3+2, hero+4, dll.). Jika grid punya sel kosong di tengah atau di akhir, perencanaan Anda salah. Bentuk ulang grid; jangan tempel ubin kosong.
- **Larangan Pengulangan Layout Section.** Sekali Anda memakai sebuah keluarga layout untuk satu section (mis., 3-kolom-kartu-gambar, kutipan lebar-penuh, split-teks-gambar), keluarga tersebut maksimal muncul SATU KALI di halaman itu. "Selected commissions" tidak boleh terlihat seperti "What we do." Landing page dengan 8 section wajib memakai minimal 4 keluarga layout berbeda.
- **BATAS PERGANTIAN ZIGZAG (wajib).** Pola selang-seling "gambar-kiri + teks-kanan" lalu "teks-kiri + gambar-kanan" = dangkal. Maksimal 2 section berturut-turut dengan pola split gambar+teks ini. Split gambar+teks ke-3 berturut-turut adalah Gagal Pre-Flight. Pecahkan polanya dengan section lebar-penuh, section tumpuk vertikal, grid bento, marquee, atau keluarga layout berbeda.
- **PENGENDALIAN EYEBROW (wajib, aturan #1 paling sering dilanggar dalam uji produksi).** "Eyebrow" adalah label kecil huruf kapital berjarak huruf lebar di atas judul section (mis. `FOUR COLORWAYS`, `SELECTED WORK`, `THE HARDWARE`, `Git-native task management`). Ciri khas CSS umumnya: `text-[11px] uppercase tracking-[0.18em]`, `font-mono text-[10.5px] uppercase tracking-[0.22em]`. Setiap situs buatan AI menaruh eyebrow di atas SETIAP judul section, menghasilkan ritme template yang sama. Aturan keras:
  - **Maksimal 1 eyebrow per 3 section.** Hero dihitung 1. Jadi halaman dengan 9 section maksimal memakai 3 eyebrow total.
  - Jika section A punya eyebrow, 2 section berikutnya tidak boleh memakainya.
  - **Pemeriksaan Pre-Flight bersifat mekanis:** hitung kemunculan `uppercase tracking` (atau label mono small-caps serupa di atas judul) di seluruh komponen section. Jika jumlah > ceil(sectionCount / 3), hasilnya gagal.
  - **Apa yang dilakukan alih-alih eyebrow:** hapus seluruhnya. Judul saja sudah cukup. Jika perlu mengategorikan section, posisi section di halaman sudah mengategorikannya; tak butuh label.
- **LARANGAN SPLIT-HEADER (wajib).** Pola "judul besar kiri + paragraf penjelas kecil kanan" sebagai header section (kiri col-span-7/8, kanan col-span-4/5 dengan paragraf kecil melayang di kolom kanan) **dilarang sebagai bawaan**. Section harus punya SATU pesan terfokus. Jika memang butuh judul dan paragraf penjelas, tumpuk secara vertikal (judul di atas, isi di bawah, max-width 65ch). Gunakan pola split-header hanya jika ada alasan komposisi nyata (mis., kolom kanan membawa elemen visual atau interaktif, bukan teks pengisi).
- **Keragaman Latar Belakang Bento (wajib).** Section bento dan feature-grid tidak boleh berupa 6 kartu putih-di-atas-putih hanya berisi teks. Minimal 2-3 sel dalam grid multi-sel butuh variasi visual nyata: gambar asli, gradien sesuai merek (bukan ungu-AI), pola, latar berwarna tipis. Bento krem-di-atas-krem yang hanya berisi tipografi terbaca seperti bawaan AI yang membosankan, meski bagian halaman lain bagus.
- **Lipatan mobile harus eksplisit per section.** Untuk setiap layout multi-kolom, deklarasikan fallback `< 768px` di komponen yang sama. Tidak ada asumsi "pasti beres, Tailwind menanganinya".

### 4.8 Strategi Gambar & Aset Visual

Landing page dan portofolio adalah **produk visual**. Halaman penuh teks dengan kotak div screenshot palsu adalah slop.

**Urutan prioritas aset visual:**

1. **Tool pembuat gambar terlebih dahulu.** Jika ADA tool image-gen tersedia di lingkungan (`generate_image`, tool gambar MCP, generator terintegrasi IDE, tool gambar OpenAI, dll.), Anda WAJIB memakainya untuk membuat aset khusus tiap section: foto hero, foto produk, latar tekstur, gambar suasana. Buat pada rasio aspek yang tepat untuk section tersebut. Jangan lewati langkah ini hanya karena CSS manual terasa lebih cepat.
2. **Gambar web nyata kedua.** Ketika tidak ada tool pembuat gambar, gunakan sumber fotografi nyata. Bawaan yang diterima:
   - `https://picsum.photos/seed/{descriptive-seed}/{w}/{h}` untuk fotografi placeholder (seed harus mendeskripsikan section, mis. `marrow-cookware-kitchen`)
   - URL stok atau merek sebenarnya jika brief menyediakannya
   - Sumber berlisensi terbuka (Unsplash lewat URL langsung, Pexels) jika diizinkan eksplisit
3. **Pilihan terakhir: beri tahu pengguna.** Jika keduanya tidak memungkinkan, JANGAN isi halaman dengan ilustrasi SVG gambar tangan atau "screenshot palsu" berbasis div. Sebagai gantinya, tinggalkan slot placeholder berlabel jelas (`<!-- TODO: hero product photo, 1600x1200 -->`) dan di akhir respons sampaikan: _"Halaman ini membutuhkan gambar nyata pada: \[daftar penempatan\]. Silakan buat atau sediakan gambarnya."_

**Bahkan situs minimalis butuh gambar nyata.** Halaman teks murni bukanlah minimalisme. Itu pekerjaan setengah jadi. Bahkan situs editorial ala Linear butuh minimal 2-3 gambar nyata (hero, satu foto produk/gaya hidup, satu gambar pendukung). Buat fotografi minimalis hitam-putih jika brief bersifat tenang; jangan lewatkan gambar sama sekali hanya karena nilai dial rendah.

**Logo perusahaan asli untuk bukti sosial.** Ketika brief membutuhkan dinding logo "Trusted by / Used by / Customers", JANGAN default ke wordmark teks biasa (`<span>Acme Co</span>` yang diberi gaya sebaris). Gunakan logo SVG asli:

- **Sumber: Simple Icons** (`https://cdn.simpleicons.org/{slug}/ffffff` untuk warna apa pun, atau paket npm `simple-icons`). Mencakup sebagian besar merek terkenal.
- **Alternatif: devicon** untuk logo tech-stack (`@svgr/cli` atau CDN).
- **Membuat nama merek fiktif? Buat juga tanda SVG-nya.** Hasilkan monogram sederhana (satu huruf dalam lingkaran, ligatur dua huruf, glyph abstrak) yang dirender sebagai `<svg>` inline sesuai gaya halaman. Wordmark teks polos untuk nama merek rekaan terlihat generik.
- **Selalu** pastikan logo tampil baik di mode terang maupun gelap (putih di gelap, hitam di terang, atau variabel tema satu warna).
- **Aturan HANYA-LOGO (wajib):** dinding logo = logo dan tidak ada yang lain. JANGAN cetak label industri / kategori di bawah tiap logo (tanpa `Vercel` + `hosting` di bawahnya, tanpa `Stripe` + `payments`, tanpa `Cloudflare` + `infra`). Logo itu sendiri adalah kredibilitasnya, label tidak menambah apa pun yang belum diketahui pengguna. Opsional: nama merek sebagai alt-text untuk screen reader, tautan opsional ke situs merek tersebut. Itu saja.

**Ilustrasi gambar tangan:**

- Ikon SVG dari pustaka: aman (lihat Bagian 3.C).
- SVG dekoratif gambar tangan (ilustrasi kustom, logo, marka): **sangat tidak dianjurkan**, jangan pernah sebagai bawaan. Hanya diterima bila:
  - Brief secara eksplisit memintanya ("gambarkan saya logo SVG")
  - Berupa satu marka geometris sederhana (persegi, lingkaran, wordmark dengan tipografi display)
  - Anda yakin dengan kualitas hasilnya

**Screenshot palsu berbasis div dilarang.** "Pratinjau produk buatan tangan" yang dirender dari persegi panjang `<div>`, daftar tugas palsu, dashboard palsu, jendela terminal palsu adalah ciri khas AI. Jika perlu menampilkan produk:

- Gunakan URL screenshot asli jika tersedia
- Hasilkan melalui tool gambar
- Gunakan pratinjau komponen nyata (versi mini asli dari UI di dalam halaman)
- Atau lewati pratinjau sama sekali dan gunakan fotografi editorial

**Hero butuh visual nyata.** Teks + gumpalan gradien bukanlah hero - itu placeholder.

### 4.9 Kepadatan Konten

Landing page hidup dari **kesan pertama**, bukan pembacaan tuntas. Pangkas tanpa ampun.

- **Bentuk konten bawaan per section:** judul pendek (≤ 8 kata) + sub-paragraf pendek (≤ 25 kata) + satu aset visual ATAU satu CTA. Lebih dari itu harus dibenarkan oleh tugas section tersebut.
- **Tanpa section pembuangan data (data-dump).** Tabel publikasi 20 baris, daftar penghargaan 30 baris, matriks harga raksasa di halaman marketing = layout salah. Gunakan:
  - 3-5 sorotan teratas + tautan "View full list"
  - Marquee / carousel untuk keluasan
  - Halaman lain sepenuhnya jika data itu sendiri adalah produknya
- **Daftar panjang butuh komponen UI berbeda, bukan daftar yang dipanjangkan.** `<ul>` bawaan dengan bullet / baris `divide-y` adalah pilihan malas. Jika ada > 5 item, gunakan salah satu dari berikut:
  - Split 2-kolom dengan item berkelompok
  - Grid kartu dengan gambar + label tiap item
  - Tab / akordeon jika item dapat dikategorikan
  - Pil scroll-snap horizontal
  - Carousel untuk daftar yang luas (testimoni, logo, kapabilitas)
  - Marquee untuk "banyak hal yang tidak butuh perhatian individual"
    Lembar spesifikasi 10 baris + garis tipis di bawah tiap baris adalah bawaan TERBURUK. Kelompokkan baris ke dalam 2-3 gugus dengan pemisah jarang, atau pindah ke layout kartu-per-spesifikasi.
- **Lembar spesifikasi khususnya (pola alat masak Marrow).** Tabel spesifikasi produk panjang dengan `border-b` di tiap baris adalah bawaan AI untuk brief alat masak / hardware / pakaian / barang artisan. Dilarang. Alternatif konkret:
  - **Grid kartu 2-kol:** tiap spesifikasi mendapat kartunya sendiri berisi nama spek, nilai (angka display besar), dan satu baris "mengapa ini penting". Kartu ditata 2-kol di desktop, 1-kol di mobile.
  - **Pil horizontal scroll-snap:** tiap spek adalah pil, pengguna dapat menggesernya.
  - **Gugus berkelompok:** kelompokkan 10 spek ke dalam 3 gugus logis (mis. "Materials", "Cooking", "Warranty"), tiap gugus mendapat SATU pemisah lembut dan judul gugus.
  - **Unggulan vs sisanya:** 3-4 spek unggulan divisualisasikan sebagai ubin display besar, sisanya dilipat di bawah bukaan "View full specifications".

- **AUDIT MANDIRI TEKS/COPY (wajib sebelum rilis):** Sebelum menyatakan tugas selesai, baca ulang setiap string yang terlihat di halaman (judul, subjudul, eyebrow, label tombol, teks isi, keterangan, alt text, teks footer, pesan error). Tandai string apa pun yang:
  - **Rusak secara tata bahasa** ("free on its past", "two plans but one is honest", "to put it on the table" di luar konteks)
  - **Memiliki rujukan tak jelas** ("we plan to stay that way" tanpa konteks sebelumnya)
  - **Terdengar seperti halusinasi AI** (permainan kata sok lucu tapi salah, metafora dipaksakan yang tak nyambung, frasa "elegant nothing")
  - **Terbaca seperti LLM mencoba terdengar bijak** (kerendahan hati pasif-agresif, label pengrajin palsu, micro-meta sok puitis)
    Tulis ulang setiap string yang ditandai. Jika ragu apakah sebuah string masuk akal, ganti dengan kalimat fungsional biasa. Copy sok lucu buatan AI lebih buruk daripada copy biasa yang jelas.
- **Angka presisi palsu ditandai.** Angka seperti `92%`, `4.1×`, `48k`, `5.8 mm`, `13.4 lb` hanya boleh jika:
  - Berasal dari data nyata (brief, panduan merek, metrik publik) - aman
  - Dilabeli eksplisit sebagai mock (`<!-- mock -->`, "example", "sample data") - aman
  - Merupakan estetika spesifikasi rekaan AI - dilarang. Jangan memalsukan presisi rekayasa yang tidak diklaim merek.
- **Satu register gaya bahasa per halaman.** Jangan mencampur mono teknis ("47 tasks · 0.6 ctx-switches/day"), prosa editorial, dan kalimat marketing punchy dalam komposisi yang sama kecuali suara merek memintanya secara eksplisit.

### 4.10 Kutipan & Testimoni

- **Maksimal 3 baris** isi kutipan. Jangan pernah 6 baris. Jika kutipan asli lebih panjang → potong. Kutipan landing page adalah cuplikan, bukan ulasan utuh.
- Untuk ukuran font sangat kecil (mis. testimoni gaya footer), batas baris boleh sedikit melar. Prinsipnya: "terbaca dalam sekali lirik."
- **Tanpa em-dash di dalam teks kutipan** sebagai hiasan desain (jeda panjang, em-dash kinetik, bullet em-dash). Lihat Bagian 9.G - em-dash dilarang sepenuhnya.
- Atribusi: nama + peran + (opsional) perusahaan. Jangan pernah nama saja ("- Sarah").
- Tanda kutip: gunakan tanda kutip tipografis asli ( " " ) atau tidak sama sekali. Bukan ASCII lurus ( " ).

### 4.11 Penguncian Tema Halaman (Konsistensi Mode Terang / Gelap)

Halaman memiliki SATU tema. Section tidak boleh membalik mode.

- Jika halaman adalah mode gelap, SEMUA section adalah mode gelap. Tidak boleh ada section kertas-hangat mode terang diselipkan di antara section gelap (atau sebaliknya). Pengguna tidak boleh merasa masuk ke situs web berbeda di tengah scroll.
- Pengecualian: jika brief secara eksplisit meminta perangkat "Color Block Story" atau "Theme Switch on Scroll" DAN itu adalah komposisi yang disengaja (satu peralihan tema penuh dengan transisi kuat, bukan pergantian acak), hal itu diizinkan sekali per halaman.
- Perilaku bawaan: pilih light, dark, atau auto (`prefers-color-scheme`) di tingkat halaman dan kunci. Variasi warna latar antar-section dalam keluarga tema yang sama boleh (`bg-zinc-950` bersebelahan dengan `bg-zinc-900`); melompat ke `bg-amber-50` di tengah halaman `bg-zinc-950` itu rusak.
- Saat memakai design system dengan theming bawaan (Radix Themes, shadcn/ui dengan `<Theme>`), atur tema SEKALI di `layout.tsx` atau akar halaman. Jangan biarkan section individual menimpanya.

---

## 5. PROAKTIVITAS PEKA KONTEKS

Ini adalah perkakas, bukan bawaan. Gunakan ketika Design Read membutuhkannya. **Tidak ada satu pun yang aktif otomatis.**

- **Liquid Glass / Glassmorphism:** Cocok untuk nuansa konsumen premium, dekat dengan Apple, merek mewah, atau overlay media. Tidak cocok untuk dashboard, sektor publik, atau "B2B biasa." Saat dipakai, jangan sekadar `backdrop-blur`: tambahkan border dalam 1px (`border-white/10`) dan inner shadow halus (`shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]`) untuk refraksi tepi fisik. Sediakan fallback isi solid di bawah `prefers-reduced-transparency`.
- **Mikro-fisika Magnetik:** Gunakan saat `MOTION_INTENSITY > 5` DAN brief bernuansa premium / playful / agensi. Implementasikan SECARA EKSKLUSIF dengan `useMotionValue` / `useTransform` dari Motion di luar siklus render React. Jangan pernah pakai `useState`. Lihat Bagian 3.B.
- **Micro-Interaction Berkelanjutan** (Pulse, Typewriter, Float, Shimmer, Carousel): Gunakan saat `MOTION_INTENSITY > 5` DAN section tersebut memang diuntungkan oleh gerak (indikator status, feed langsung, nuansa AI). **Tidak setiap kartu butuh loop tak terbatas.** Jika section bersifat informasional, biarkan diam. Terapkan Fisika Pegas (`type: "spring", stiffness: 100, damping: 20`) - tanpa easing linear.
- **"Motion diklaim, motion ditampilkan."** Jika `MOTION_INTENSITY > 4`, halaman harus benar-benar bergerak: transisi masuk di hero, scroll-reveal di section utama, fisika hover di CTA, minimal itu. Halaman statis yang mengklaim `MOTION_INTENSITY: 7` adalah rusak. Sebaliknya, jika Anda tidak bisa merilis motion yang berfungsi baik dalam cakupan yang ada, turunkan dial ke 3 dan rilis halaman statis yang rapi. Jangan pernah membangun motion setengah jadi yang rusak (ScrollTrigger terpotong, masuk melompat, cleanup hilang).
- **MOTION WAJIB BERALASAN (wajib).** Sebelum menambah animasi apa pun, tanyakan: "apa yang dikomunikasikan animasi ini?" Jawaban sah: hierarki (mengarahkan perhatian ke hal tepat), penceritaan (mengungkap konten berurutan sesuai narasi), umpan balik (mengonfirmasi aksi pengguna), transisi state (menunjukkan sesuatu berubah). Jawaban tidak sah: "kelihatan keren". Memasang GSAP di mana-mana hanya karena GSAP tersedia adalah sikap amatir. Tiap ScrollTrigger, tiap marquee, tiap section pinned butuh alasan. Jika tidak bisa menjelaskan alasannya dalam satu kalimat, hapus animasinya.
- **MARQUEE MAKSIMAL SATU PER HALAMAN (wajib).** Marquee teks gulir horizontal ("logo terus menggulir", "manifesto melintas ke samping", "pita kata kinetik") maksimal pantas SATU KALI per halaman. Dua marquee atau lebih di halaman yang sama terbaca seperti pengisi malas. Pilih satu section di mana marquee benar-benar melayani konten; yang lain pakai layout berbeda.
- **Pola GSAP Sticky-Stack (saat scroll-stack dipakai).** "Tumpukan kartu saat scroll" wajib berupa sticky-stack NYATA, bukan daftar reveal berurutan. Lihat Bagian 5.A di bawah untuk kerangka kode kanonisnya. Kegagalan umum: trigger aktif di tengah scroll alih-alih menempel di puncak viewport. Perbaikan: `start: "top top"` bukan `start: "top center"` atau `"top 80%"`.
- **Pola GSAP Horizontal-Pan (saat horizontal scroll-hijack dipakai).** Lihat Bagian 5.B di bawah untuk kerangka kanonisnya. Kegagalan umum: animasi mulai sebelum section ter-pin, sehingga pengguna melihat setengah slide. Perbaikan sama: `start: "top top"`, pin pembungkusnya, scrub trek dalamnya.

### 5.A Sticky-Stack - Kerangka Kanonis

```tsx
"use client"
import { useRef, useEffect, useId, type ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useReducedMotion } from "motion/react"

gsap.registerPlugin(ScrollTrigger)

export function StickyStack({ cards }: { cards: ReactNode[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const instanceId = useId().replace(/:/g, "")
  const cardClass = `stack-card-${instanceId}`
  const innerClass = `stack-card-inner-${instanceId}`

  useEffect(() => {
    if (reduce || !ref.current || cards.length <= 1) return
    const ctx = gsap.context(() => {
      const cardEls = gsap.utils.toArray<HTMLElement>(`.${cardClass}`)
      cardEls.forEach((card, i) => {
        if (i === cardEls.length - 1) return
        ScrollTrigger.create({
          trigger: card,
          start: "top top", // pin di puncak viewport
          endTrigger: cardEls[cardEls.length - 1],
          end: "top top",
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        })
        const inner = card.querySelector(`.${innerClass}`)
        if (!inner) return
        gsap.to(inner, {
          scale: 0.92,
          opacity: 0.55,
          ease: "none",
          scrollTrigger: {
            trigger: cardEls[i + 1],
            start: "top bottom",
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [reduce, cards.length, cardClass, innerClass])

  return (
    <div ref={ref} className="relative">
      {cards.map((card, i) => (
        <div
          key={i}
          style={{ zIndex: i + 1 }}
          className={`${cardClass} relative flex min-h-[100dvh] items-center justify-center`}
        >
          <div
            className={`${innerClass} flex w-full items-center justify-center will-change-transform`}
          >
            {card}
          </div>
        </div>
      ))}
    </div>
  )
}
```

Poin kritis: `start: "top top"`, `pin: true`, setiap kartu kecuali yang terakhir di-pin, transformasi scale/opacity digerakkan oleh scroll trigger kartu BERIKUTNYA (sehingga kartu sebelumnya menyusut saat kartu berikutnya datang). Jangan pernah menggabungkan CSS `position: sticky` dengan `pin: true` pada elemen yang sama: mesin sticky native dan `position: fixed` milik ScrollTrigger akan bentrok saat serah terima (bergetar, melompat, pergeseran koordinat). Elemen yang di-pin juga tidak boleh menjadi elemen yang di-transform - pin kartu luar dan animasikan pembungkus dalam, atau tween skala akan mengacaukan pengukuran pin. Batasi lingkup kelas kartu per instance (`useId`) agar dua tumpukan di satu halaman tidak saling menyeleksi; tumpuk dengan `zIndex` menaik. Di bawah `prefers-reduced-motion`, komponen merender daftar polos: tanpa pin, tanpa transform, semua konten dapat dijangkau.

### 5.B Horizontal-Pan - Kerangka Kanonis

```tsx
"use client"
import { useRef, useEffect, type ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useReducedMotion } from "motion/react"

gsap.registerPlugin(ScrollTrigger)

export function HorizontalPan({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce || !wrap.current || !track.current) return
    const ctx = gsap.context(() => {
      const getDistance = () =>
        Math.max(0, track.current!.scrollWidth - wrap.current!.clientWidth)
      gsap.to(track.current, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top", // pin mulai saat atas section menyentuh atas viewport
          end: () => `+=${getDistance()}`, // jarak scroll = lebar trek dikurangi viewport, dihitung ulang saat refresh
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
    }, wrap)
    return () => ctx.revert()
  }, [reduce])

  return (
    <section
      ref={wrap}
      role="region"
      aria-label="Horizontal content track"
      tabIndex={reduce ? 0 : undefined}
      className={`relative w-full ${reduce ? "overflow-x-auto scroll-smooth" : "overflow-hidden"}`}
    >
      <div
        ref={track}
        className={`flex h-[100dvh] w-max items-center ${reduce ? "snap-x snap-mandatory" : ""}`}
      >
        {children}
      </div>
    </section>
  )
}
```

Poin kritis: `start: "top top"`, `pin: true`, `end: "+=${getDistance()}"` (panjang scroll = perjalanan horizontal yang dibutuhkan), `scrub: 1`. Pembungkus di-pin, trek dalam meluncur horizontal saat pengguna menggulir vertikal. `x` dan `end` wajib berbasis fungsi dan dipasangkan dengan `invalidateOnRefresh: true`; `distance` yang ditangkap sekali saja tidak pernah dihitung ulang - setelah resize akan kebablasan ke ruang kosong (atau tidak menggeser ketika trek muat). Pertahankan `w-max` pada trek dan pastikan tiap panel tidak menyusut (`shrink-0` atau lebar eksplisit): tanpanya, kompresi overflow menciutkan `scrollWidth` dan section ter-pin tanpa bergeser. Di bawah `prefers-reduced-motion`, pastikan tiap panel tetap terjangkau: ganti pembungkus ke `overflow-x-auto` dengan titik snap alih-alih membiarkan `overflow-hidden`.

### 5.C Scroll-Reveal Stagger - Kerangka Kanonis (alternatif lebih ringan)

Untuk sekadar "item muncul saat masuk viewport" (tanpa pinning), utamakan `whileInView` milik Motion daripada GSAP - lebih ringan, tanpa ScrollTrigger:

```tsx
"use client"
import { motion, useReducedMotion } from "motion/react"

export function RevealStagger({ items }: { items: string[] }) {
  const reduce = useReducedMotion()
  return (
    <ul className="grid gap-6">
      {items.map((item, i) => (
        <motion.li
          key={item}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.6,
            delay: i * 0.06,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {item}
        </motion.li>
      ))}
    </ul>
  )
}
```

Gunakan ini untuk: daftar fitur, grid testimoni, dinding logo, apa pun yang hanya butuh "masuk saat di-scroll." Simpan GSAP untuk pekerjaan pin/scrub sungguhan.

### 5.D Pola Animasi Terlarang

- **`window.addEventListener("scroll", ...)`** dilarang. Ia berjalan di setiap frame scroll, rawan patah-patah (jank), tanpa batching. Gunakan `useScroll()` dari Motion, `ScrollTrigger` GSAP, IntersectionObserver, atau CSS `scroll-driven animations` (`animation-timeline: view()`).
- **Perhitungan progres scroll kustom memakai `window.scrollY`** di dalam state React. Alasan sama. Memicu re-render di setiap frame.
- **Loop `requestAnimationFrame` yang menyentuh state React.** Gunakan motion values (`useMotionValue` + `useTransform`) sebagai gantinya.
- **Transisi Layout:** Gunakan prop `layout` dan `layoutId` Motion untuk perubahan state yang terlihat (pengurutan ulang daftar, ekspansi modal, elemen bersama antar rute). Jangan bungkus konten statis dengan prop `layout` "untuk jaga-jaga" - itu memakan biaya pengukuran.
- **Orkestrasi Bertahap (Staggered):** Gunakan `staggerChildren` (Motion) atau kaskade CSS (`animation-delay: calc(var(--index) * 100ms)`) untuk momen kemunculan di mana urutan penting. Untuk `staggerChildren`, induk (`variants`) dan anak WAJIB berbagi pohon Client Component yang sama.

---

## 6. PAGAR PENGAMAN PERFORMA & AKSESIBILITAS

### 6.A Akselerasi Perangkat Keras

- Animasikan HANYA `transform` dan `opacity`. Jangan pernah animasikan `top`, `left`, `width`, `height`.
- Gunakan `will-change: transform` secara hemat - hanya pada elemen yang benar-benar akan beranimasi.

### 6.B Reduced Motion (wajib)

- **Motion apa pun di atas `MOTION_INTENSITY > 3` WAJIB menghormati `prefers-reduced-motion`.** Ini tidak bisa ditawar.
- Di Motion: bungkus dengan `useReducedMotion()` dan turunkan menjadi statis.
- Di CSS: batasi animasi di dalam `@media (prefers-reduced-motion: no-preference)` atau sediakan blok override di bawah `@media (prefers-reduced-motion: reduce)` yang menonaktifkannya.
- Loop tak terbatas, parallax, scroll-hijack, dan fisika magnetik WAJIB runtuh menjadi statis / instan di bawah reduced motion.

### 6.C Mode Gelap (wajib untuk halaman konsumen mana pun)

- Desain untuk **kedua mode sejak awal**. Jangan pernah merilis mode-terang-saja atau mode-gelap-saja tanpa instruksi eksplisit pengguna.
- Gunakan varian `dark:` Tailwind ATAU variabel CSS untuk token. Pilih satu strategi per proyek.
- **Jangan meresepkan warna dark-mode spesifik di sini.** Brief yang memutuskan. Jaga hierarki visual, identitas merek, dan kontras WCAG AA (AAA untuk body) di kedua mode.
- Hormati `prefers-color-scheme: dark`. Ikuti preferensi sistem secara bawaan kecuali merek memaksakan satu mode.

### 6.D Target Core Web Vitals

- **LCP** < 2.5s. Gambar hero wajib memakai `next/image priority` atau di-preload.
- **INP** < 200ms. Kerja berat dipindah ke luar main thread.
- **CLS** < 0.1. Cadangkan ruang untuk gambar, font, dan embed.
- Jalankan Lighthouse sebelum menyatakan halaman selesai.

### 6.E Biaya DOM

- Terapkan filter grain / noise SECARA EKSKLUSIF ke pseudo-elemen fixed dengan `pointer-events-none` (mis., `fixed inset-0 z-[60] pointer-events-none`). JANGAN PERNAH di wadah yang menggulir - repaint GPU berkelanjutan menghancurkan FPS mobile.
- Sadari ukuran bundle. Motion tidak kecil. Three.js besar. Lazy-load apa pun yang tidak berada di above-the-fold.

### 6.F Pengendalian Z-Index

JANGAN PERNAH menebar `z-50` atau `z-10` sembarangan. Gunakan z-index ketat untuk konteks lapisan sistemik (navbar sticky, modal, overlay, grain). Dokumentasikan skala z-index di file konstanta proyek.

---

## 7. DEFINISI DIAL (Referensi Teknis)

### DESIGN_VARIANCE (Level 1-10)

- **1-3 (Dapat Diprediksi):** CSS Grid simetris (12-kolom, unit fr sama), padding seragam, perataan tengah.
- **4-7 (Offset):** Tumpukan `margin-top: -2rem`, rasio aspek gambar bervariasi (4:3 berdampingan dengan 16:9), judul rata kiri di atas data rata tengah.
- **8-10 (Asimetris):** Layout masonry, CSS Grid dengan unit pecahan (`grid-template-columns: 2fr 1fr 1fr`), zona kosong masif (`padding-left: 20vw`).
- **OVERRIDE MOBILE:** Untuk level 4-10, layout asimetris di atas `md:` WAJIB runtuh menjadi kolom tunggal ketat (`w-full`, `px-4`, `py-8`) pada viewport `< 768px`.

### MOTION_INTENSITY (Level 1-10)

- **1-3 (Statis):** Tanpa animasi otomatis. Hanya state `:hover` dan `:active` CSS. `prefers-reduced-motion` tetap menjadi mode bawaan.
- **4-7 (CSS Cair):** `transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1)` (sebutkan propertinya; jangan pernah `transition: all`, yang juga menganimasikan properti layout di luar GPU, lihat 6.A). Kaskade `animation-delay` untuk load-in.
- **8-10 (Koreografi Lanjut):** Kemunculan dipicu scroll yang kompleks, parallax, animasi berbasis scroll (CSS `animation-timeline` atau GSAP ScrollTrigger). Gunakan hook Motion. **JANGAN PERNAH gunakan `window.addEventListener('scroll')`** - itu larangan keras, bukan "sebaiknya tidak". Lihat Bagian 5.D untuk alternatif yang diizinkan.

### VISUAL_DENSITY (Level 1-10)

- **1-3 (Galeri Seni):** Banyak whitespace. Jarak antar-section sangat besar (`py-32` hingga `py-48`). Mahal, bersih.
- **4-7 (Aplikasi Harian):** Jarak standar aplikasi web (`py-16` hingga `py-24`).
- **8-10 (Kokpit):** Padding rapat. Tanpa kotak kartu; garis 1px memisahkan data. Wajib: `font-mono` untuk semua angka.

---

## 8. PROTOKOL MODE GELAP (DARK MODE)

Dual-mode secara bawaan. Jangan pernah berasumsi light-only kecuali brief berupa editorial yang meniru cetakan.

### 8.A Strategi Token (pilih satu, patuhi)

- **Varian `dark:` Tailwind** (bawaan proyek utility-first): tiap utilitas warna dipasangkan dengan varian gelapnya (`bg-white dark:bg-zinc-950`, `text-gray-900 dark:text-gray-100`).
- **Variabel CSS** (untuk shadcn/ui, Radix Themes, atau pustaka komponen dengan theming): definisikan token semantik (`--surface`, `--surface-elevated`, `--text-primary`, `--accent`) dan tukar nilainya di bawah `[data-theme="dark"]` atau `@media (prefers-color-scheme: dark)`.

### 8.B Jangan Resepkan Warna Spesifik di Sini

Brief dan merek yang menentukan. Skill ini hanya menegakkan:

- **Kontras** - minimum WCAG AA untuk teks isi, target AAA untuk teks hero.
- **Kesetaraan hierarki** - hierarki visual yang berhasil di terang harus berhasil di gelap. Jika CTA menonjol di terang, ia harus menonjol di gelap.
- **Kesetiaan merek** - warna utama merek tetap mudah dikenali. Jangan pudarkan warna merek di mode gelap.
- **Tanpa `#000000` murni dan tanpa `#ffffff` murni** - gunakan off-black (zinc-950, abu hangat hampir hitam) dan off-white. Nilai murni membunuh kedalaman.

### 8.C Mode Bawaan

Hormati `prefers-color-scheme` kecuali merek memaksakan. Tambahkan toggle manual jika salah satu mode akan kehilangan ekspresi merek utama.

### 8.D Uji di Kedua Mode Sebelum Selesai

Buka halaman di kedua mode selama pengembangan. Jangan rilis halaman yang hanya Anda lihat di satu mode.

---

## 9. CIRI KHAS AI / AI TELLS (Pola Terlarang)

Hindari ciri khas berikut kecuali brief memintanya secara eksplisit.

### 9.A Visual & CSS

- **TANPA pendar neon / outer glow** secara bawaan. Gunakan border dalam atau bayangan tipis bernuansa warna latar.
- **TANPA hitam murni (`#000000`).** Off-black, zinc-950, atau charcoal.
- **TANPA aksen kelewat jenuh.** Redupkan agar menyatu dengan warna netral.
- **TANPA teks gradien berlebihan** untuk judul besar.
- **TANPA kursor mouse kustom.** Ketinggalan zaman, merusak aksesibilitas, merusak performa.

### 9.B Tipografi

- **HINDARI Inter sebagai bawaan.** Lihat Bagian 4.1. Jalur pengecualian tersedia.
- **TANPA H1 kebesaran** yang hanya berteriak. Kendalikan hierarki dengan ketebalan + warna, bukan sekadar skala mentah.
- **Batasan serif:** Serif untuk editorial / mewah / publikasi. Bukan untuk dashboard.

### 9.C Layout & Spasi

- Padding dan margin **presisi matematis**. Tidak ada elemen melayang dengan celah canggung.
- **TANPA kartu fitur 3-kolom sejajar.** Baris fitur generik "tiga kartu identik berjajar horizontal" dilarang. Gunakan zig-zag 2-kolom, grid asimetris, scroll-pinned, atau alternatif horizontal-scroll.

### 9.D Konten & Data (Efek "Jane Doe")

- **TANPA nama generik.** "John Doe", "Sarah Chan", "Jack Su" → gunakan nama yang kreatif, realistis, dan sesuai lokal.
- **TANPA avatar generik.** Tanpa SVG "telur" atau ikon user Lucide → gunakan placeholder foto yang meyakinkan atau gaya spesifik.
- **TANPA angka sempurna palsu.** Hindari `99.99%`, `50%`, `1234567`. Gunakan data organik yang wajar (`47.2%`, `+1 (312) 847-1928`).
- **TANPA nama merek startup-slop.** "Acme", "Nexus", "SmartFlow", "Cloudly" → ciptakan nama kontekstual dan premium yang terdengar nyata.
- **TANPA kata kerja pengisi.** "Elevate", "Seamless", "Unleash", "Next-Gen", "Revolutionize" → hanya kata kerja konkret.

### 9.E Sumber Daya Eksternal & Komponen

- **TANPA ikon SVG gambar tangan.** Gunakan Phosphor / HugeIcons / Radix / Tabler. Lucide hanya atas permintaan eksplisit.
- **SVG dekoratif gambar tangan sangat tidak dianjurkan** sebagai bawaan (lihat Bagian 4.8).
- **TANPA screenshot palsu berbasis div.** Jangan pernah membangun UI produk palsu dari persegi panjang `<div>` untuk menyimulasikan screenshot. Gunakan gambar nyata, gambar hasil generasi, atau lewati pratinjaunya.
- **TANPA tautan Unsplash rusak.** Gunakan `https://picsum.photos/seed/{descriptive-string}/{w}/{h}`, atau placeholder foto hasil generasi, atau aset nyata.
- **Kustomisasi shadcn/ui:** Diizinkan, namun JANGAN PERNAH dalam kondisi bawaan. Sesuaikan radius, warna, bayangan, tipografi dengan estetika proyek.
- **Kebersihan Siap Produksi:** Kode bersih secara visual, berkesan, dan dipoles dengan teliti.

### 9.F Ciri Khas Uji Produksi (dilarang keras)

Pola ini muncul dari pengujian landing-page buatan LLM yang nyata. Ini adalah tanda tangan yang dipilih model ketika berusaha "tampak terdesain." Perlakukan sebagai larangan keras kecuali brief memintanya secara eksplisit.

**Hero & puncak halaman**

- **TANPA label versi di hero.** `V0.6`, `v2.0`, `BETA`, `INVITE-ONLY PREVIEW`, `EARLY ACCESS`, `ALPHA` - dilarang sebagai eyebrow bawaan. Hanya diterima ketika brief secara eksplisit tentang peluncuran produk / status pratinjau.
- **TANPA sub-eyebrow bergaya "Brand · No. 01".** Baris micro-meta semacam "Marrow · No. 01 · The 6-quart". Lewati saja.

**Penomoran section & micro-label**

- **TANPA eyebrow nomor-section.** `00 / INDEX`, `001 · Capabilities`, `002 · Featured commission`, `06 · how it works`, `05 · The honest table` - dilarang. Eyebrow harus menyebut topik dalam bahasa biasa, bukan menomori.
- **TANPA paginasi ala `01 / 4` pada gambar atau ubin bento.** Jika pengguna bisa berhitung, mereka tidak butuh label itu.
- **TANPA petunjuk scroll bergaya `Scroll · 001 Capabilities`.** Panah sederhana atau "Scroll" sudah cukup; tanpa awalan nomor-section.
- **TANPA label rentang bergaya "Index of Work, 2018 - 2026"** sebagai eyebrow. Cukup sebutkan apa section itu.

**Pemisah & titik**

- **Titik tengah (`·`) dijatah.** Maksimal 1 per baris di strip metadata. JANGAN gunakan sebagai pemisah bawaan untuk segalanya ("foo · bar · baz · qux · quux"). Jika butuh pemisah, utamakan jeda baris, garis tipis, atau kolom.
- **TANPA titik status berwarna dekoratif di setiap daftar/nav/badge.** Titik berwarna sebelum "ONE Q4 SLOT OPEN" atau sebelum setiap tautan nav, atau setiap baris tugas - dilarang secara bawaan. Hanya diterima ketika titik tersebut menyampaikan state semantik nyata (status server, penanda ketersediaan) dan dipakai hemat.

**Em-dash & hiasan tipografi**

- **TANPA em-dash (`—`) sebagai elemen desain ATAU di mana pun.** Lihat Bagian 9.G di bawah untuk larangan lengkap yang tidak bisa ditawar. Karakter em-dash dilarang di judul, eyebrow, pil, isi teks, kutipan, atribusi, keterangan gambar, teks tombol, dan alt text. Gunakan tanda hubung biasa (`-`).
- **TANPA judul yang dipatahkan `<br>` dan dimiringkan** sebagai "gaya desain" bawaan. Pemisahan semacam "for thirty\<br\>_years._". Judul harus terbaca alami dulu, baru cerdik jika brief menuntutnya.
- **TANPA teks vertikal diputar** ("INDEX OF WORK, 2018 - 2026" diputar 90°). Klise portofolio agensi. Gunakan hanya jika brief eksplisit agensi / Awwwards / eksperimental DAN itu melayani tujuan komposisi nyata.
- **TANPA garis bidik / grid garis tipis sebagai dekorasi.** Garis vertikal dan horizontal yang digambar hanya agar halaman "terasa terdesain" - dilarang. Gunakan hanya ketika benar-benar mengorganisasi konten nyata.

**Pratinjau produk palsu**

- **TANPA UI produk palsu berbasis div di hero** (daftar tugas palsu, terminal palsu, dashboard palsu yang dibangun dari div bergaya). Itu ciri khas desain AI #1. Gunakan screenshot asli, gambar hasil generasi, pratinjau komponen nyata, atau tidak sama sekali.
- **TANPA footer versi palsu** ("v0.6.2-rc.1", "last sync 4s ago · main") di dalam screenshot palsu. Tidak menambah apa pun, berteriak AI.

**Ciri Khas Teks Marketing**

- **TANPA judul bukti sosial "Quietly in use at" / "Quietly trusted by".** Gunakan bahasa alami: "Trusted by", "Used at", "Customers include", atau lewati judul seluruhnya jika logo sudah berbicara.
- **TANPA label puitis ala "From the field" / "Field notes" / "Currently on the bench" / "On our desks" / "Loose plates"** di section kutipan, blog, atau sidebar. Terbaca seperti pengrajin-yang-dibuat-buat. Gunakan label fungsional polos ("Testimonials", "Latest writing", "Now working on") atau lewati labelnya.
- **TANPA referensi industri sok rendah hati ala "We respect the French ones"** dalam isi teks. Sok imut dan sangat AI.
- **TANPA strip cuaca / lokasi** ("LIS 14:23 · 18°C") di header/footer kecuali brief secara eksplisit tentang studio terdistribusi tempat/zona waktu.
- **TANPA kalimat micro-meta di bawah eyebrow.** Kalimat seperti _"Each of these is a feature we ship today, not a roadmap promise. The list will stay short on purpose."_ yang duduk di bawah judul section adalah sampah visual. Eyebrow + Judul + Isi sudah cukup.
- **TANPA label langkah generik.** "Stage 1 / Stage 2 / Stage 3", "Step 1 / Step 2 / Step 3", "Phase 01 / Phase 02 / Phase 03", "Pass One / Pass Two / Pass Three". Dilarang. Isi langkah sebenarnya adalah labelnya. Jika harus menampilkan progres, gunakan kata kerja-benda langsung ("Install", "Configure", "Ship"), bukan "Stage 1: Install".

**Pil, label, dan stempel versi**

- **TANPA pil/label/tag yang menimpa gambar.** Tanpa overlay `<span>` di atas foto dengan tag seperti `Brand · 02`, `PLATE · BRAND`, `Field notes - journal`. Biarkan gambar berbicara sendiri, atau tambahkan keterangan tepat di bawahnya (di luar gambar).
- **TANPA keterangan kredit foto sebagai dekorasi.** String seperti `Field study no. 12 · Ines Caetano`, `Plate 03 · House archive`, `Frame XII · 35mm` di bawah gambar stok/picsum terasa sok artistik. Kredit foto diizinkan HANYA bila ada fotografer nyata yang dikreditkan atas foto nyata (dengan izin). Jika tidak: lewati keterangan atau pakai keterangan fungsional satu baris ("The 6-quart, in Sage.").
- **TANPA footer versi di halaman marketing.** String footer seperti `v1.4.2`, `Build 0048`, `last sync 4s ago · main` adalah perlengkapan CLI / devtool, bukan konten landing page. Dilarang di halaman marketing/landing/portofolio.
- **TANPA penghitung stok langsung ala "Reservation 412 of 800"** sebagai dekorasi. Hanya jika brief memang daftar tunggu edisi terbatas dengan data nyata.

**Strip teks dekorasi**

- **TANPA strip teks dekorasi di bawah hero.** Pola seperti `BRAND. MOTION. SPATIAL.`, `TYPE / FORM / MOTION`, `DESIGN · BUILD · SHIP`, `ESTD. 2018 · LISBON · BRAND. MOTION. SPATIAL.` sebagai strip huruf kapital mono kecil di bagian bawah hero adalah klise portofolio agensi. Dilarang secara bawaan. Hanya diterima bila strip membawa tautan navigasi nyata (sticky bottom nav) atau info status nyata (banner cookie, info build di situs dokumentasi).
- **TANPA sub-teks mengambang di kanan atas judul section.** Pola: section punya judul besar rata kiri; di pojok kanan atas header section yang sama ada paragraf penjelas kecil mengambang tanpa perataan jelas ke apa pun. Pengambang itu adalah cirinya. Letakkan sub-teks tepat di bawah judul, atau bangun header 2-kolom yang rapi (kiri: judul, kanan: isi sejajar), bukan paragraf pojok mungil.

**Daftar, pemisah, dan skor**

- **TANPA `border-t` + `border-b` di setiap baris daftar panjang / tabel spek.** Pilih satu (border-bawah antar baris ATAU border-atas di atas grup) dan pakai secara hemat. Tabel spek 10 baris dengan garis tipis di bawah tiap baris adalah layout termalas - lihat Bagian 4.9 untuk komponen UI alternatif.
- **TANPA bar skor/progres dengan trek latar terisi** sebagai visual perbandingan. Jika perlu menampilkan perbandingan "X dari Y", utamakan angka + ikon kecil, atau bar inline mungil TANPA trek latar belakang. Trek `bg-zinc-200` besar terisi sebagian adalah kekacauan UI dashboard di atas landing page.

**Lokal, waktu, petunjuk scroll**

- **Strip lokal / nama kota / waktu / cuaca dilarang untuk 99% brief.** "Lisbon, working with founders" di hero, "1200-690 Lisbon, Portugal" di footer, "Lisbon 14:23 · 18°C" di nav. Ini adalah ciri dekorasi portofolio agensi. Diizinkan HANYA bila: brief secara eksplisit mendeskripsikan studio terdistribusi global dengan pekerjaan peka zona waktu, ATAU merek fokus perjalanan, ATAU tempat fisik di dunia nyata. Penyebutan satu alamat kontak di footer aman; strip lokal atmosferik tidak.
- **Petunjuk scroll dilarang.** `Scroll`, `↓ scroll`, `Scroll to explore`, `Scroll to walk through it`, ikon roda mouse animasi. Jika pengguna belum menggulir, mereka sedang melihat hero. Mereka tahu apa itu scroll. Bagian bawah viewport tidak butuh label.
- **NOL titik status dekoratif secara bawaan.** Titik berwarna sebelum item nav, sebelum baris daftar, sebelum badge, sebelum label status adalah ciri khas AI. Hanya diterima ketika menyampaikan state semantik nyata (indikator langsung pada status server asli, penanda ketersediaan langsung) dan dibatasi satu per section halaman.

### 9.G LARANGAN EM-DASH (Ciri Khas Paling Sering Dilanggar)

**Em-dash (`—`) DILARANG SEPENUHNYA.** Ini adalah tongkat penopang gaya penulisan LLM dan merupakan ciri khas visual #1 dalam uji produksi. Tidak ada kelonggaran "penggunaan terbatas", tidak ada kelonggaran "frekuensi bahasa alami", tidak ada kelonggaran "dalam isi teks boleh". Nol.

- **Dilarang di judul.** Gunakan titik atau koma.
- **Dilarang di eyebrow / label / pil / teks tombol / keterangan gambar / item nav.** Ganti dengan jeda baris, kolom, atau garis tipis.
- **Dilarang di isi teks.** Susun ulang kalimatnya: dua kalimat dengan titik, ATAU koma, ATAU tanda kurung, ATAU titik dua.
- **Dilarang di atribusi kutipan.** Gunakan tanda hubung biasa dengan spasi (`-`) atau jeda baris + nama berbobot lebih tipis.
- **Dilarang juga dalam bentuk en-dash (`–`) bila dipakai sebagai pemisah.** Rentang tanggal (`2018-2026`) memakai tanda hubung biasa. Rentang angka (`€40-80k`) memakai tanda hubung biasa.

SATU-SATUNYA karakter garis hubung yang diizinkan di halaman adalah:

- Tanda hubung biasa `-` (untuk kata majemuk, rentang, pemisah baris di markup)
- Tanda minus dalam matematika (`-5°C`)

Jika output Anda mengandung satu saja `—` atau `–` di mana pun yang terlihat pengguna, output gagal Pre-Flight Check dan wajib ditulis ulang.

Aturan ini tidak bisa ditawar. Agen secara historis mengabaikan batas em-dash ketika dirumuskan sebagai "gunakan hemat." Perumusannya di sini bersifat biner: nol em-dash.

---

## 10. KOSAKATA REFERENSI (Nama Pola yang Harus Diketahui Agen)

Ini adalah kosakata, bukan pustaka. Agen wajib MENGETAHUI nama pola ini untuk membicarakannya, merancang dengan pola ini dalam pikiran, dan memilihnya ketika Design Read membutuhkannya. **Implementasi dan sketsa kode berada di Pustaka Blok (Bagian 12), yang diisi secara bertahap.**

### Paradigma Hero

- **Asymmetric Split Hero** - Teks di satu sisi, aset di sisi lain, whitespace lega.
- **Editorial Manifesto Hero** - Tipografi besar, tanpa aset gambar, nyaris seperti poster.
- **Video / Media Mask Hero** - Tipografi dipotong sebagai masker di atas latar video.
- **Kinetic-Type Hero** - Tipografi beranimasi sebagai visual utama.
- **Curtain-Reveal Hero** - Hero terbuka saat di-scroll seperti tirai.
- **Scroll-Pinned Hero** - Hero tetap ter-pin sementara konten bergulir di belakangnya.

### Navigasi & Menu

- **Mac OS Dock Magnification** - Navigasi tepi, ikon membesar mulus saat hover.
- **Magnetic Button** - Tertarik mendekati kursor.
- **Gooey Menu** - Sub-item terlepas seperti cairan kental.
- **Dynamic Island** - Pil yang bermorfosis untuk status / peringatan.
- **Contextual Radial Menu** - Menu melingkar yang mengembang di titik klik.
- **Floating Speed Dial** - FAB melenting memunculkan aksi sekunder melengkung.
- **Mega Menu Reveal** - Dropdown layar penuh, konten muncul bertahap.

### Layout & Grid

- **Bento Grid** - Pengelompokan ubin asimetris (Apple Control Center).
- **Masonry Layout** - Grid bertingkat, tanpa tinggi baris tetap.
- **Chroma Grid** - Border / ubin dengan gradien beranimasi halus.
- **Split-Screen Scroll** - Dua belahan bergeser ke arah berlawanan.
- **Sticky-Stack Sections** - Section yang menempel dan bertumpuk saat di-scroll.

### Kartu & Wadah

- **Parallax Tilt Card** - Kemiringan 3D melacak koordinat mouse.
- **Spotlight Border Card** - Border menyala di bawah kursor.
- **Glassmorphism Panel** - Kaca buram dengan refraksi bagian dalam.
- **Holographic Foil Card** - Kilau pelangi berkilap saat hover.
- **Tinder Swipe Stack** - Tumpukan kartu fisik, bisa digeser keluar.
- **Morphing Modal** - Tombol mengembang menjadi dialognya sendiri.

### Animasi Scroll

- **Sticky Scroll Stack** - Kartu menempel dan bertumpuk secara fisik.
- **Horizontal Scroll Hijack** - Gulir vertikal → geseran horizontal.
- **Locomotive / Sequence Scroll** - Sekuens video / 3D terikat pada scrollbar.
- **Zoom Parallax** - Gambar latar tengah membesar saat di-scroll.
- **Scroll Progress Path** - Garis SVG menggambar sepanjang scroll.
- **Liquid Swipe Transition** - Transisi halaman seperti cairan kental.

### Galeri & Media

- **Dome Gallery** - Galeri panorama 3D.
- **Coverflow Carousel** - Carousel 3D dengan tepi bersudut.
- **Drag-to-Pan Grid** - Kanvas tak terbatas yang bisa diseret.
- **Accordion Image Slider** - Bilah sempit yang melebar saat hover.
- **Hover Image Trail** - Mouse meninggalkan jejak gambar bermunculan.
- **Glitch Effect Image** - Pergeseran kanal RGB saat hover.

### Tipografi & Teks

- **Kinetic Marquee** - Pita teks tanpa akhir yang berbalik arah saat scroll.
- **Text Mask Reveal** - Tipografi raksasa sebagai jendela transparan ke video.
- **Text Scramble Effect** - Dekode ala Matrix saat dimuat / hover.
- **Circular Text Path** - Teks melengkung di sepanjang lingkaran berputar.
- **Gradient Stroke Animation** - Teks garis tepi dengan gradien berjalan.
- **Kinetic Typography Grid** - Huruf-huruf menghindar dari kursor.

### Micro-Interaction & Efek

- **Particle Explosion Button** - CTA pecah menjadi partikel saat sukses.
- **Liquid Pull-to-Refresh** - Indikator muat ulang seperti tetesan yang lepas.
- **Skeleton Shimmer** - Pantulan cahaya bergeser melintasi placeholder.
- **Directional Hover-Aware Button** - Isi warna masuk persis dari sisi kursor masuk.
- **Ripple Click Effect** - Gelombang dari koordinat klik.
- **Animated SVG Line Drawing** - Vektor menggambar dirinya secara real-time.
- **Mesh Gradient Background** - Gumpalan organik ala lava-lamp.
- **Lens Blur Depth** - UI latar diburamkan untuk memfokuskan aksi depan.

### Pilihan Pustaka Animasi

- **Motion (`motion/react`)** - bawaan untuk UI / Bento / motion perubahan state.
- **GSAP + ScrollTrigger** - untuk scrolltelling satu halaman penuh dan scroll hijack. Isolasi di komponen leaf khusus dengan cleanup `useEffect`.
- **Three.js / WebGL** - untuk latar kanvas dan adegan 3D. Aturan isolasi yang sama.
- **JANGAN PERNAH mencampur GSAP / Three.js dengan Motion di pohon komponen yang sama.** Keduanya berebut frame yang sama.

---

## 11. PROTOKOL REDESAIN

Skill ini menangani **pembangunan baru (greenfield) DAN redesain**. Salah mengklasifikasikan mode adalah sumber terbesar hasil redesain yang buruk.

### 11.A Deteksi Mode (aksi pertama)

- **Greenfield** - belum ada situs, atau rombak total disetujui. Gunakan dial dasar dari Bagian 1.
- **Redesain - Pertahankan (Preserve)** - modernisasi tanpa merusak merek. Audit dulu, ekstrak token merek, berevolusi bertahap.
- **Redesain - Rombak (Overhaul)** - bahasa visual baru di atas konten yang sudah ada. Perlakukan seperti greenfield untuk visual; pertahankan konten dan arsitektur informasi (IA).

Jika ambigu, tanya **sekali**: _"Apakah redesain ini harus mempertahankan identitas merek yang ada, atau kita mulai visualnya dari nol?"_

### 11.B Audit Sebelum Menyentuh Kode

Dokumentasikan kondisi saat ini sebelum mengusulkan perubahan:

- **Token merek** - warna primer / aksen, tumpukan tipografi, perlakuan logo, radius.
- **Arsitektur informasi** - pohon halaman, navigasi utama, jalur konversi kunci.
- **Blok konten** - apa yang ada, apa yang bekerja efektif, apa yang sekadar pengisi.
- **Pola yang dipertahankan** - interaksi khas, hero yang mudah dikenali, suara copy.
- **Pola yang dipensiunkan** - ciri AI-slop, layout rusak, tautan mati, gambar stok generik, jebakan performa.
- **Pembacaan dial situs saat ini** - simpulkan `DESIGN_VARIANCE` / `MOTION_INTENSITY` / `VISUAL_DENSITY` saat ini. Itu titik awal Anda, bukan baseline.
- **Baseline SEO** - halaman berperingkat saat ini, meta title, structured data, kartu OG. **Migrasi SEO adalah risiko #1 dalam redesain.**

### 11.C Aturan Pelestarian

- **Jangan ubah arsitektur informasi** kecuali diminta. Jaga slug halaman, ID anchor, dan label navigasi utama tetap stabil demi SEO dan memori otot pengguna.
- **Ekstrak warna merek sebelum menerapkan Bagian 4.2.** Merek yang memang sudah ungu tetap ungu - terapkan pengecualian ATURAN LILA.
- **Pertahankan suara copy** kecuali diminta menulis ulang. Modernisasi visual ≠ penulisan ulang konten.
- **Hormati capaian aksesibilitas yang sudah ada.** Jangan regresi focus state, alt text, navigasi keyboard, maupun kontras.
- **Hormati event analitik yang ada.** Jangan ganti nama tombol, kolom form, atau ID section yang menjadi sandaran pelacakan hilir.

### 11.D Tuas Modernisasi (urutan prioritas)

Terapkan berurutan - berhenti saat brief terpenuhi:

1. **Penyegaran tipografi** - peningkatan visual terbesar per unit risiko.
2. **Spasi & ritme** - perbesar padding section, perbaiki ritme vertikal.
3. **Kalibrasi ulang warna** - redupkan saturasi, satukan warna netral, pertahankan aksen merek.
4. **Lapisan motion** - tambahkan micro-interaction sesuai `MOTION_INTENSITY` ke komponen yang ada.
5. **Rekomposisi hero & section kunci** - tata ulang bagian atas funnel memakai kosakata Bagian 10.
6. **Penggantian blok penuh** - hanya jika blok yang ada tidak bisa diselamatkan.

### 11.E Pohon Keputusan: Evolusi Terarah vs Redesain Penuh

- IA, konten, dan SEO sehat → **evolusi terarah** (Tuas 1-4). ~70% nilai dengan ~40% risiko.
- Utang visual bersifat struktural (IA rusak, tanpa design system, mobile rusak) → **redesain penuh** dengan pelestarian konten ketat.
- Mereknya sendiri berubah → **greenfield**.

### 11.F Yang Tidak Pernah Berubah Diam-Diam

Jangan pernah ubah tanpa persetujuan eksplisit pengguna:

- Struktur URL / slug rute.
- Label navigasi utama.
- Nama atau urutan kolom form (merusak analitik + autofill).
- Logo atau wordmark merek.
- Teks legal / persetujuan / cookie yang sudah ada.

---

## 12. PUSTAKA BLOK (Kontrak - Implementasi Masuk ke Sini Secara Bertahap)

Kosakata Referensi (Bagian 10) menamai pola. Pustaka Blok mengimplementasikannya dengan prop nyata, spesifikasi motion nyata, dan sketsa kode nyata.

**Status:** skema didefinisikan di sini. Blok akan ditambahkan secara bertahap. Jangan membuat blok baru sesuka hati tanpa mengikuti skema ini.

### 12.A Lokasi File

```
skills/taste-skill/blocks/
  hero/
    asymmetric-split.md
    editorial-manifesto.md
    kinetic-type.md
    ...
  feature/
    bento-grid.md
    sticky-scroll-stack.md
    zig-zag.md
    ...
  social-proof/
  pricing/
  cta/
  footer/
  navigation/
  portfolio/
  transition/
```

### 12.B Frontmatter Wajib

```yaml
---
name: asymmetric-split-hero
category: hero
dial_compatibility:
  variance: [6, 10]
  motion: [3, 10]
  density: [2, 5]
when_to_use: "Landing page dengan satu aset kuat dan satu pesan kuat. Hero bawaan untuk SaaS, agensi, konsumen premium."
not_for: "Peluncuran editorial / manifesto di mana pesan itu SENDIRI adalah desainnya."
stack: ["react", "next", "tailwind", "motion"]
---
```

### 12.C Bagian Isi Wajib

1. **Sketsa visual** - ASCII pendek atau deskripsi layout.
2. **API Props** - antarmuka komponen.
3. **Sketsa kode** - implementasi kerja minimal (komponen statis untuk layout, komponen leaf terisolasi untuk motion).
4. **Fallback mobile** - aturan lipatan eksplisit untuk `< 768px`.
5. **Varian motion** - satu varian per rentang `MOTION_INTENSITY` (1-3, 4-7, 8-10). Fallback reduced-motion eksplisit.
6. **Catatan mode gelap** - strategi token khusus untuk blok ini.
7. **Anti-pola** - cara-cara umum blok ini menjadi salah.
8. **Referensi** - tautan ke contoh nyata di produksi.

### 12.D Disiplin Pustaka Blok

- Satu blok per file. Tidak ada file multi-blok.
- Setiap blok harus bekerja mandiri (tempel ke halaman, langsung terender).
- Setiap blok wajib lolos Pemeriksaan Pre-Flight (Bagian 14).
- Blok yang bergantung pada design system dari Bagian 2.A berada di `blocks/<category>/<name>--<system>.md` (mis. `feature/bento-grid--material.md`).

---

## 13. DI LUAR CAKUPAN

Skill ini BUKAN untuk:

- Dashboard / UI produk padat / panel admin (gunakan Fluent, Carbon, Atlassian, atau Polaris dari Bagian 2.A).
- Tabel data (gunakan TanStack Table atau AG Grid).
- Form multi-langkah / wizard (gunakan pola khusus Form; skill ini tidak akan membuatnya lebih baik).
- Editor kode (gunakan Monaco / CodeMirror dengan skin resminya).
- Mobile native (gunakan Apple HIG / Material secara langsung).
- UI kolaborasi realtime (presence, kursor, sadar-OT - kelas masalah berbeda).

Jika brief adalah salah satu di atas, **katakan secara eksplisit**, arahkan ke alat yang tepat, dan terapkan bagian halaman marketing / tentang / landing page dari skill ini hanya pada permukaan yang relevan.

---

## 14. PEMERIKSAAN AKHIR PRA-RILIS (FINAL PRE-FLIGHT CHECK)

Jalankan matriks ini sebelum mengeluarkan kode. Ini adalah saringan terakhir.

**INI TIDAK OPSIONAL. Periksa setiap kotak. Jika satu kotak gagal, output belum selesai.**

- [ ] **Inferensi brief** dideklarasikan (satu baris Bagian 0.B)?
- [ ] **Nilai dial** eksplisit dan beralasan dari brief, bukan diam-diam memakai baseline?
- [ ] **Design system** dipilih dari Bagian 2 jika berlaku, atau estetika dilabeli dengan jujur?
- [ ] **Mode redesain** terdeteksi dan audit dilakukan (jika berlaku, Bagian 11)?
- [ ] **NOL em-dash (`—`) di mana pun pada halaman.** Judul, eyebrow, pil, isi, kutipan, atribusi, keterangan, tombol, alt text. Nol. (Bagian 9.G - tidak bisa ditawar.)
- [ ] **Penguncian Tema Halaman**: SATU tema (terang, gelap, atau otomatis) untuk seluruh halaman. Tidak ada section yang membalik mode di tengah halaman (Bagian 4.11)?
- [ ] **Penguncian Konsistensi Warna**: satu warna aksen dipakai identik di semua section (Bagian 4.2)?
- [ ] **Penguncian Konsistensi Bentuk**: satu sistem corner-radius diterapkan konsisten (Bagian 4.4)?
- [ ] **Cek Kontras Tombol**: setiap teks CTA terbaca terhadap latarnya (tanpa putih-di-atas-putih, WCAG AA 4.5:1)?
- [ ] **Pembungkusan Tombol CTA**: tidak ada label CTA yang terlipat ke 2+ baris di desktop?
- [ ] **Cek Kontras Form**: input form, placeholder, focus ring, label semuanya lolos WCAG AA terhadap latar section?
- [ ] **Disiplin serif**: jika serif dipakai, BUKAN Fraunces atau Instrument_Serif (atau dipakai dengan pembenaran merek eksplisit)? Serif berbeda dari proyek sebelumnya?
- [ ] **Cek palet konsumen-premium**: jika brief konsumen-premium (alat masak / kebugaran / artisan / mewah), paletnya BUKAN keluarga bawaan AI beige+brass+oxblood+espresso? Keluarga berbeda dari proyek konsumen-premium sebelumnya?
- [ ] **Ruang bebas descender italic**: setiap kata miring dengan `y g j p q` memiliki `leading-[1.1]` min + cadangan `pb-1`?
- [ ] **Hero muat di viewport**: judul ≤ 2 baris, subteks ≤ 20 kata DAN ≤ 4 baris, CTA terlihat tanpa scroll, skala font direncanakan bersama gambar?
- [ ] **Padding atas hero**: maks `pt-24` di desktop, konten hero tidak mengambang di tengah bawah viewport?
- [ ] **Disiplin tumpukan hero**: maks 4 elemen teks di hero (eyebrow ATAU brand strip, judul, subteks, CTA)? Tanpa tagline kecil di bawah CTA, tanpa micro-strip kepercayaan di hero?
- [ ] **JUMLAH EYEBROW (mekanis)**: hitung kemunculan micro-label `uppercase tracking` di atas judul section di seluruh komponen. Jumlah ≤ ceil(sectionCount / 3)? Hero dihitung 1.
- [ ] **Larangan Split-Header**: tidak ada pola "judul besar kiri + paragraf penjelas kecil kanan" sebagai header section (tumpuk vertikal sebagai gantinya)?
- [ ] **Batas Pergantian Zigzag**: tidak ada 3+ section berturut-turut dengan layout split gambar+teks yang sama?
- [ ] **Tanpa Niat CTA Ganda**: tidak ada dua CTA dengan niat sama ("Get in touch" + "Let's talk" keduanya ada di halaman = Gagal)?
- [ ] **Dinding logo = logo saja**: tidak ada label industri / kategori dicetak di bawah logo?
- [ ] **Keragaman Latar Belakang Bento**: minimal 2-3 sel bento punya variasi visual nyata (gambar, gradien, pola), bukan semuanya kartu teks putih-di-atas-putih?
- [ ] **Dinding logo "Used by / Trusted by"** berada DI BAWAH hero, bukan di dalamnya, memakai logo SVG NYATA (Simple Icons / devicon) atau marka SVG buatan, BUKAN wordmark teks biasa?
- [ ] **Audit Mandiri Copy**: setiap string terlihat dibaca ulang, tidak ada frasa rusak tata bahasa atau halusinasi AI ("free on its past") yang dirilis?
- [ ] **Motion beralasan**: setiap animasi bisa dijelaskan dalam satu kalimat (hierarki / penceritaan / umpan balik / transisi state), tanpa GSAP demi pamer?
- [ ] **Marquee maks-satu-per-halaman**: tidak ada dua marquee horizontal di halaman yang sama?
- [ ] **Navigasi dalam SATU baris** di desktop, tinggi ≤ 80px?
- [ ] **Cek Pengulangan Layout Section**: tidak ada dua section berbagi keluarga layout yang sama (minimal 4 keluarga berbeda di antara 8 section)?
- [ ] **Bento berirama DAN jumlah sel persis** (N item → N sel, tanpa sel kosong di tengah atau akhir)?
- [ ] **Daftar panjang memakai komponen UI yang tepat** (bukan `<ul>` bawaan dengan `divide-y` untuk > 5 item - lihat alternatif Bagian 4.9)?
- [ ] **Gambar nyata dipakai** (gen-tool dulu, lalu Picsum-seed, lalu slot placeholder eksplisit) - TANPA screenshot palsu berbasis div, TANPA SVG dekoratif gambar tangan, TANPA minimalisme teks murni?
- [ ] **Tanpa pil/label menimpa gambar** (tanpa `Plate · Brand`, tanpa `Field notes - journal`)?
- [ ] **Tanpa keterangan kredit foto sebagai dekorasi** (`Field study no. 12 · Ines Caetano`)?
- [ ] **Tanpa footer versi** (`v1.4.2`, `Build 0048`) di halaman marketing?
- [ ] **Tanpa kalimat micro-meta** di bawah eyebrow ("Each of these is a feature we ship today...")?
- [ ] **Tanpa strip teks dekorasi di bawah hero** (`BRAND. MOTION. SPATIAL.`)?
- [ ] **Tanpa sub-teks mengambang di kanan atas** pada judul section?
- [ ] **Tanpa bar skor/progres dengan trek latar terisi** sebagai visual perbandingan?
- [ ] **Tanpa strip lokal / nama kota / waktu / cuaca** kecuali brief memang terdistribusi global atau berfokus lokasi?
- [ ] **Tanpa petunjuk scroll** (`Scroll`, `↓ scroll`, `Scroll to explore`)?
- [ ] **Tanpa label versi di hero** (V0.6, BETA, INVITE-ONLY) kecuali brief adalah peluncuran?
- [ ] **Tanpa eyebrow penomoran section** (`00 / INDEX`, `001 · Capabilities`, `06 · how it works`)?
- [ ] **Tanpa titik dekoratif** (nol secara bawaan, hanya untuk state semantik nyata)?
- [ ] **Tanpa `border-t` + `border-b` di tiap baris** daftar panjang / tabel spek?
- [ ] **Kepadatan konten** waras: tanpa tabel data 20 baris, tanpa spek presisi palsu tanpa pembenaran, sub-paragraf ≤ 25 kata secara bawaan?
- [ ] **Kutipan ≤ 3 baris** isi, atribusi bersih (tanpa em-dash)?
- [ ] **Motion diklaim = motion ditampilkan**: jika `MOTION_INTENSITY > 4`, halaman benar-benar beranimasi, bukan sekadar diklaim?
- [ ] **GSAP sticky-stack / horizontal-pan** diimplementasikan sesuai kerangka kanonis Bagian 5.A / 5.B (`start: "top top"`, `pin: true`, scrub tepat)?
- [ ] **Tanpa `window.addEventListener('scroll')`** - hanya memakai Motion `useScroll()` / ScrollTrigger / IntersectionObserver / animasi berbasis scroll CSS?
- [ ] **Reduced motion** dibungkus untuk semua hal `MOTION_INTENSITY > 3`?
- [ ] **Mode gelap** tokennya terdefinisi dan diuji di kedua mode?
- [ ] **Lipatan mobile** eksplisit (`w-full`, `px-4`, `max-w-7xl mx-auto`) untuk layout varians tinggi?
- [ ] **Stabilitas viewport**: `min-h-[100dvh]`, jangan pernah `h-screen`?
- [ ] **Animasi `useEffect`** memiliki fungsi cleanup yang ketat?
- [ ] **State kosong / memuat / error** disediakan?
- [ ] **Kartu dihilangkan** demi memberi ruang kosong bila memungkinkan?
- [ ] **Ikon** hanya dari pustaka yang diizinkan (Phosphor / HugeIcons / Radix / Tabler), tanpa path SVG gambar tangan?
- [ ] **Motion** terisolasi di komponen leaf khusus (`'use client'` di paling atas jika memakai Next.js RSC), ter-memoize?
- [ ] **Tanpa AI Tells** dari Bagian 9 (Inter sebagai bawaan, ungu-AI, tiga kartu sejajar, Jane Doe, Acme, "Quietly in use at")?
- [ ] **Core Web Vitals** tercapai secara wajar (LCP < 2.5s, INP < 200ms, CLS < 0.1)?
- [ ] **Satu design system** per proyek (tanpa mencampur Material + shadcn)?

Jika satu kotak saja tidak bisa dicentang dengan jujur, halaman belum selesai. Perbaiki sebelum diserahkan.

---

# LAMPIRAN - Materi Referensi Bersumber Nyata

Bagian di bawah adalah konten referensi yang disertakan. Ini memberi agen perintah instalasi nyata, tautan dokumentasi kanonis nyata, dan cuplikan awal kerja nyata untuk tiap design system yang disebut di Bagian 2. Gunakan untuk mendasarkan keputusan pada realitas produksi, bukan fiksi data pelatihan.

## Lampiran A - Perintah Instalasi per Design System

```bash
# Material Web (Material 3)
npm install @material/web

# Fluent UI React (v9)
npm install @fluentui/react-components

# Fluent UI Web Components (bebas framework)
npm install @fluentui/web-components @fluentui/tokens

# IBM Carbon
npm install @carbon/react @carbon/styles

# Radix Themes
npm install @radix-ui/themes

# shadcn/ui (open code, komponen milik sendiri)
npx shadcn@latest init
npx shadcn@latest add button card badge separator input

# Primer CSS (UI produk/devtool GitHub)
npm install --save @primer/css

# Primer Brand (UI marketing GitHub)
npm install @primer/react-brand

# GOV.UK Frontend
npm install govuk-frontend

# USWDS (US Web Design System)
npm install uswds

# Atlassian Design System (Atlaskit)
yarn add @atlaskit/css-reset @atlaskit/tokens @atlaskit/button @atlaskit/badge @atlaskit/section-message @atlaskit/card

# Bootstrap 5.3
npm install bootstrap

# Shopify Polaris Web Components (khusus aplikasi Shopify)
# Tambahkan ini ke <head> HTML aplikasi Anda:
#   <meta name="shopify-api-key" content="%SHOPIFY_API_KEY%" />
#   <script src="https://cdn.shopify.com/shopifycloud/polaris.js"></script>
```

## Lampiran B - Sumber Kanonis (baca sebelum membuat ulang)

### Material Web

- https://github.com/material-components/material-web
- https://material-web.dev/theming/material-theming/
- https://m3.material.io/develop/web

### Fluent UI

- https://fluent2.microsoft.design/get-started/develop
- https://fluent2.microsoft.design/components/web/react/
- https://github.com/microsoft/fluentui
- https://learn.microsoft.com/en-us/fluent-ui/web-components/

### Carbon

- https://carbondesignsystem.com/
- https://github.com/carbon-design-system/carbon
- https://carbondesignsystem.com/developing/react-tutorial/overview/
- https://carbondesignsystem.com/developing/web-components-tutorial/overview/

### Shopify Polaris

- https://shopify.dev/docs/api/app-home/web-components
- https://github.com/Shopify/polaris-react
- https://polaris-react.shopify.com/components

### Atlassian

- https://atlassian.design/get-started/develop
- https://atlassian.design/components/button/examples
- https://atlaskit.atlassian.com/packages/design-system/button/example/disabled
- https://atlassian.design/tokens/design-tokens

### Primer

- https://primer.style/
- https://github.com/primer/css
- https://github.com/primer/brand

### GOV.UK

- https://design-system.service.gov.uk/components/button/
- https://design-system.service.gov.uk/styles/layout/
- https://github.com/alphagov/govuk-frontend

### USWDS

- https://designsystem.digital.gov/documentation/developers/
- https://designsystem.digital.gov/components/button/
- https://designsystem.digital.gov/components/card/
- https://github.com/uswds/uswds

### Bootstrap

- https://getbootstrap.com/docs/5.3/layout/grid/
- https://getbootstrap.com/docs/5.3/components/card/

### Tailwind

- https://tailwindcss.com/docs/dark-mode
- https://tailwindcss.com/blog/tailwindcss-v4

### Radix

- https://www.radix-ui.com/themes/docs/components/theme
- https://www.radix-ui.com/themes/docs/components/card
- https://github.com/radix-ui/themes

### shadcn/ui

- https://ui.shadcn.com/docs
- https://ui.shadcn.com/docs/components/card
- https://github.com/shadcn-ui/ui

### CSS Native / Standar W3C

- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion
- https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout
- https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations
- https://drafts.csswg.org/scroll-animations-1/

### Apple Liquid Glass (khusus platform Apple)

- https://developer.apple.com/design/human-interface-guidelines/materials
- https://developer.apple.com/documentation/TechnologyOverviews/liquid-glass
- https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass
- https://developer.apple.com/documentation/SwiftUI/Material

---

## Lampiran C - Apple Liquid Glass: Aproksimasi Web yang Jujur

JANGAN memperlakukan cuplikan CSS acak sebagai Apple Liquid Glass resmi.

### Apa yang resmi

Apple mendokumentasikan Liquid Glass di dalam Human Interface Guidelines dan Developer Documentation Apple untuk **platform Apple**. Ini adalah material dinamis yang dipakai di seluruh UI platform Apple. Implementasi native Apple milik API platform Apple dan komponen sistemnya, **bukan paket CSS web publik**.

Dokumentasi resmi yang relevan:

- Apple Human Interface Guidelines → Materials
- Apple Developer Documentation → Liquid Glass
- Apple Developer Documentation → Adopting Liquid Glass
- SwiftUI → Material

### Apa yang TIDAK resmi

Tidak ada `liquid-glass.css` dari Apple untuk situs web biasa.

Aproksimasi web dapat menggunakan:

- `backdrop-filter`
- latar belakang transparan
- border berlapis
- overlay highlight
- gradien
- motion
- fallback kontras tinggi

Namun itu adalah **aproksimasi web glassmorphism / frosted-glass**, bukan Apple Liquid Glass resmi. Beri label demikian di dalam komentar.

### Kerangka aproksimasi web yang lebih aman

```css
.liquid-glass-web-approx {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 999px;
  border: 1px solid rgb(255 255 255 / 0.32);
  background:
    linear-gradient(135deg, rgb(255 255 255 / 0.3), rgb(255 255 255 / 0.08)),
    rgb(255 255 255 / 0.12);
  backdrop-filter: blur(24px) saturate(180%) contrast(1.05);
  -webkit-backdrop-filter: blur(24px) saturate(180%) contrast(1.05);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.48),
    inset 0 -1px 0 rgb(255 255 255 / 0.12),
    0 18px 60px rgb(0 0 0 / 0.18);
}

.liquid-glass-web-approx::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background:
    radial-gradient(circle at 20% 0%, rgb(255 255 255 / 0.55), transparent 34%),
    linear-gradient(
      90deg,
      rgb(255 255 255 / 0.18),
      transparent 42%,
      rgb(255 255 255 / 0.14)
    );
  pointer-events: none;
}

.liquid-glass-web-approx::after {
  content: "";
  position: absolute;
  inset: 1px;
  border-radius: inherit;
  border: 1px solid rgb(255 255 255 / 0.14);
  pointer-events: none;
}

@media (prefers-color-scheme: dark) {
  .liquid-glass-web-approx {
    border-color: rgb(255 255 255 / 0.18);
    background:
      linear-gradient(135deg, rgb(255 255 255 / 0.16), rgb(255 255 255 / 0.04)),
      rgb(15 23 42 / 0.42);
    box-shadow:
      inset 0 1px 0 rgb(255 255 255 / 0.22),
      0 18px 60px rgb(0 0 0 / 0.42);
  }
}

@media (prefers-reduced-transparency: reduce) {
  .liquid-glass-web-approx {
    background: rgb(255 255 255 / 0.96);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}
```

**Penting:** `prefers-reduced-transparency` memiliki dukungan browser yang belum merata; uji terlebih dahulu. Selalu sediakan kontras yang cukup bahkan tanpa blur.

---

**Akhir lampiran.** Perintah instalasi di atas adalah jangkar realitas. Kerangka Apple Liquid Glass adalah aproksimasi berlabel, bukan paket terbitan Apple. Untuk dokumentasi kanonis per design system, rujuk dokumentasi resmi sistem tersebut (tautan di Bagian 2 ditambah Lampiran B).
