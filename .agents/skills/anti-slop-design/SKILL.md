---
name: anti-slop-design
description: Buat antarmuka frontend yang berkarakter dan siap produksi serta menghindari estetika AI yang generik. Gunakan saat membangun komponen web, UI game, landing page, dashboard, atau antarmuka web visual apa pun. Mencegah sindrom gradien ungu, sudut membulat seragam, dan font Inter bawaan.
metadata:
  author: misskim
  version: "1.0"
  origin: Konsep terinspirasi dari skill frontend-design Anthropic, ditulis ulang untuk lingkungan kami
---

# Anti-Slop Design

Di seluruh pekerjaan frontend, mutlak hindari desain klise yang terlihat "seperti buatan AI".

## Tanda-tanda AI Slop (Dilarang Keras)

- Menggunakan font bawaan Inter/Roboto/Arial/system font secara default
- Gradien ungu di atas latar belakang putih
- Sudut membulat (rounded corners) yang seragam di semua elemen
- Layout yang seluruhnya rata tengah (centered)
- Hero section klise + 3 kolom fitur yang seragam
- Bayangan (shadow) yang sama persis di setiap kartu
- Ilustrasi hambar tanpa karakter/emosi

## Proses Desain

### 1. Pahami Konteks

- **Tujuan:** Masalah apa yang diselesaikan antarmuka ini?
- **Pengguna:** Siapa yang memakainya? (Gamer? Developer? Pengguna umum?)
- **Nada (Tone):** Pilih secara ekstrem — salah satu dari berikut:
  - Brutalisme / Minimal / Retrofuturisme / Organik Alami
  - Mewah (Luxury) / Mainan (Playful/Toy-like) / Editorial / Art Deco
  - Industrial / Soft Pastel / Neon 80-an / Minimalis Jepang
- **Pembeda:** Apa satu elemen unik yang akan diingat pengguna?

### 2. Prinsip Inti

**Tipografi:**

- Pilih font yang unik dan indah (eksplorasi dari Google Fonts)
- Pasangkan display font + body font
- Gunakan kombinasi font yang berbeda setiap kali (dilarang mengulang font yang sama)

**Warna:**

- Jaga konsistensi dengan variabel CSS
- Warna dominan + aksen tegas (jangan dibagi rata secara merata)
- Gunakan palet warna yang berbeda setiap kali

**Gerakan (Motion):**

- Utamakan CSS-only (jika berupa file HTML tunggal)
- Staggered reveal saat halaman dimuat adalah kesan pertama yang krusial
- Interaksi tak terduga berbasis hover/scroll

**Komposisi Ruang:**

- Layout asimetris, elemen bertumpuk (overlap), alur diagonal
- Elemen yang berani keluar dari garis grid
- Ruang kosong (whitespace) yang lega atau kepadatan yang disengaja

**Latar Belakang / Detail:**

- Dilarang memakai latar belakang warna solid polos bawaan
- Mesh gradien, tekstur noise, pola geometris
- Layer, bayangan, dan transparansi untuk menghadirkan kedalaman

### 3. Prinsip Khusus UI Aplikasi Web & Mobile-First

Saat membangun antarmuka produk interaktif atau tampilan mobile-first:

- **Fokus Kecepatan & Kejelasan:** Pengguna harus langsung menangkap hierarki informasi, status, dan aksi utama dalam sekali pandang
- **Aset Visual Nyata:** Gunakan fotografi asli atau ilustrasi/gambar berkualitas yang konsisten (hindari kotak placeholder generik)
- **Animasi Ringan:** Utamakan transisi CSS & properti compositor (`transform`, `opacity`) agar tetap mulus 60fps di perangkat mobile maupun desktop
- **Umpan Balik Jelas:** Berikan respons taktil/visual langsung untuk setiap aksi pengguna (hover, tekan, memuat, sukses, error)
- **Responsif Satu Tangan:** Pastikan target sentuh >= 44x44px, gunakan `min-h-[100dvh]` dengan `safe-area`, dan letakkan aksi utama agar mudah dijangkau di layar ponsel

## Daftar Periksa Kualitas

- [ ] Apakah tidak menggunakan Inter/Roboto/Arial?
- [ ] Apakah bebas dari gradien ungu generik?
- [ ] Apakah tidak semua elemen memakai `border-radius` yang sama?
- [ ] Apakah ada elemen asimetris dalam layout?
- [ ] Apakah menggunakan font/warna yang berbeda dari proyek sebelumnya?
- [ ] Apakah kualitasnya cukup tinggi sehingga tidak ada yang bilang "Ini buatan AI ya?"?
