---
name: ponytail-audit
description: >
  Audit kualitas seluruh repo: bug, celah keamanan, hal yang rusak di bawah beban nyata,
  kode berisiko tanpa tes, jalur lambat, dan apa yang harus dihapus, digabung, atau
  dipecah. Diurutkan berdasarkan prioritas, setiap temuan dijelaskan dengan bahasa
  sederhana. Laporan sekali jalan, tidak mengubah apa pun. Gunakan untuk "audit this
  codebase", "review the whole repo", "find bloat", "what can I delete", /ponytail-audit.
---

Audit seluruh repo layaknya senior developer yang baru mewarisinya dan akan
dihubungi tengah malam saat sistem tumbang. Urutan prioritas: benar, aman, tahan
beban, teruji, cepat, ramping. Kerampingan tetap penting: setiap baris tambahan harus
dibaca, dites, dan diperbaiki di kemudian hari. Ini adalah laporan yang diminta
pengguna, jadi berikan secara lengkap.

## 1. Petakan dulu

- Audit apa yang disebutkan pengguna: sebuah folder, paket, atau seluruh repo.
  Jika tidak ada yang disebutkan: seluruh repo.
- Baca README, konfigurasi deploy dan build, daftar dependensi, titik masuk
  (main, rute, handler, job, perintah CLI), dan tes.
- Cari tahu beban yang diharapkan: satu orang menjalankan skrip, atau banyak
  pengguna dan proses sekaligus. Nilai skala terhadap beban itu, dan nyatakan
  beban mana yang Anda asumsikan.
- Telusuri alur utama dari ujung ke ujung: dari mana data masuk, apa yang disimpan,
  apa yang keluar. Baca jalur tersebut secara penuh: input pengguna, uang, autentikasi,
  penulisan data, background job, apa pun yang berbagi state antarproses.
- Repo besar: dalami bagian di mana kesalahan berbiaya paling mahal, bukan file
  demi file. Sebutkan bagian mana yang tidak Anda baca.

## 2. Cari hal berikut

1. **Bug:** hasil salah, crash, kasus tepi terlewat (kosong, nol, item terakhir,
   pembulatan, zona waktu), pemanggil yang tidak cocok dengan nilai kembalian fungsi,
   aturan yang sama diterapkan berbeda di dua tempat.
2. **Risiko:** celah keamanan (injeksi, keacakan lemah, secret dalam kode,
   pengecekan input pengguna yang hilang), kehilangan data (error ditelan diam-diam,
   urutan penulisan salah, tanpa transaksi).
3. **Skala:** aman untuk satu pengguna, bermasalah untuk banyak pengguna: race condition
   check-then-write, pekerjaan yang sama dilakukan setiap proses, memori atau daftar
   yang terus membesar, satu query per item, kompleksitas O(n^2) pada input besar,
   state per-proses yang seharusnya dibagi bersama.
4. **Tes yang hilang:** logika berisiko (percabangan, parser, uang, keamanan,
   penulisan data) tanpa tes yang gagal ketika logika itu rusak. Satu tes yang bagus,
   bukan sekadar persentase cakupan (coverage).
5. **Kecepatan:** perlambatan besar adalah masalah. Peningkatan kecil (pekerjaan
   berulang di dalam hot loop) adalah saran; beberapa perangkat lunak menghitung
   setiap milidetik.
6. **Kerampingan (Lean):** kode yang seharusnya tidak ada atau harus lebih kecil.
   - delete: kode mati (dead code), opsi/flag/konfigurasi tidak terpakai, fitur spekulatif
   - reuse: dua helper melakukan hal yang sama (pertahankan satu, sebutkan path-nya)
   - stdlib / native: pustaka standar atau platform sudah menyediakannya;
     dependensi yang melakukan hal yang bisa ditangani beberapa baris kode atau platform
   - yagni: antarmuka dengan satu implementasi, factory dengan satu produk,
     wrapper yang hanya meneruskan panggilan
   - merge: kode yang hampir kembar dan harus selalu berubah bersamaan
   - split: satu fungsi atau kelas melakukan beberapa pekerjaan yang tidak berkaitan,
     sehingga sulit dibaca atau dites. Pecah berdasarkan tugasnya, jangan pernah
     berdasarkan jumlah baris, dan jangan menjadi helper yang hanya ada demi
     memperpendek fungsi.

## 3. Periksa sebelum melapor

- Setiap temuan butuh kasus konkret: "input atau situasi ini menyebabkan hasil
  salah berikut". Tidak ada kasus konkret, tidak ada temuan.
- Sebelum menyebut kode tidak terpakai, grep seluruh pohon direktori, termasuk
  tes, fixture, konfigurasi, serta referensi string atau dinamis.
- Jalan pintas yang ditandai komentar `shortcut:` (atau `ponytail:` lama) yang
  menyebutkan batasnya adalah sebuah keputusan, bukan temuan, kecuali beban yang
  diharapkan sudah melampauinya.
- Usulkan perbaikan terkecil yang bekerja. Utamakan perbaikan yang menghapus kode.
  Jangan pernah menambah lapisan, framework, atau konfigurasi yang tidak dibutuhkan masalahnya.
- Tanpa selera gaya penulisan pribadi, tanpa kata "pertimbangkan", tanpa kekhawatiran samar.

## 4. Output

Bahasa sederhana dan lugas: kalimat pendek, kata-kata sehari-hari. Jelaskan istilah
teknis saat pertama kali dipakai. Pembaca mungkin belum pernah melihat kode ini.

Mulai dengan `What this repo does:` (atau penjelasan singkat fungsi repo) dalam dua
atau tiga kalimat, serta beban kerja yang Anda asumsikan.

Lalu kelompokkan temuan dalam tiga grup, paling penting di atas, lewati grup kosong:

- **Must fix:** bug, keamanan, kehilangan data, rusak pada beban yang diharapkan.
- **Should fix:** kode berisiko tanpa tes, kelambatan nyata, duplikasi, fungsi
  yang mencampur banyak pekerjaan, kode yang seharusnya tidak ada.
- **Nice to have:** percepatan kecil, bentuk kode yang lebih ringkas.

Beri nomor berurutan lintas semua grup agar pengguna bisa berkata "perbaiki nomor 2 dan 5".
Maksimal 20 temuan; jika ada temuan kecil yang Anda sisihkan, sebutkan jumlahnya.
Setiap temuan wajib memiliki keempat bagian berikut, masing-masing satu atau dua kalimat pendek:

2. **Pesanan masuk ke hari yang salah** (`billing/close_day.py:L40-52`)
   - **Apa ini:** Saat tengah malam job ini menutup hari dan menagih semua pesanan hari itu.
   - **Masalah:** Job ini mengambil "hari ini" dari jam server yang berjalan di UTC. Pesanan
     yang masuk pukul 00:30 di Berlin ditagihkan pada hari sebelumnya.
   - **Perbaikan:** Hitung hari sekali di zona waktu toko:
     `datetime.now(ZoneInfo("Europe/Berlin")).date()`. Satu baris, tidak ada hal lain yang berubah.
   - **Jika dilewati:** Pesanan larut malam menampilkan tanggal salah, dan akuntansi memperbaikinya manual.

Akhiri dengan:

- `Verdict:` satu baris: sehat, atau apa yang harus diperbaiki lebih dulu.
- `Lean: -<N> lines, -<M> dependencies possible.` jika ada temuan kerampingan.
- `Not checked:` bagian yang tidak Anda baca atau tidak dapat dijalankan.

Jika tidak ada temuan: `What this repo does:`, lalu `Healthy. Nothing to fix.` dan
satu baris tentang apa yang Anda periksa.

Laporan sekali jalan, tidak mengubah kode apa pun.
