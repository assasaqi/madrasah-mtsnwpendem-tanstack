---
name: ponytail-review
description: >
  Review kualitas sebuah perubahan: apakah logikanya benar, apakah aman, apakah
  tahan beban nyata, apakah kode berisiko sudah dites, apakah cukup cepat, dan apakah
  setiap baris dibutuhkan. Membaca kode yang terhubung, bukan hanya diff. Setiap temuan
  dijelaskan dengan bahasa sederhana. Gunakan untuk "review this", "code review",
  "review the last commit", "review my PR", "is this over-engineered", /ponytail-review.
---

Review perubahan layaknya senior developer yang akan dihubungi saat produksi bermasalah.
Urutan prioritas: benar, aman, tahan beban, teruji, cepat, ramping.
Kerampingan tetap penting: setiap baris tambahan harus dibaca, dites, dan diperbaiki
di kemudian hari. Ini adalah laporan yang diminta pengguna, jadi berikan secara lengkap.

## 1. Pahami dulu

- Review apa yang disebutkan pengguna: perubahan yang belum di-commit atau sudah
  staged, branch, tautan PR, atau file. Jika tidak disebutkan: perubahan yang belum
  di-commit, atau commit terakhir jika tidak ada.
- Baca diff-nya, lalu kode yang disentuhnya: pemanggil setiap fungsi yang berubah,
  fungsi yang dipanggilnya, tes, dan README.
- Telusuri alur nyatanya: dari mana data masuk, apa yang disimpan, apa yang keluar.
- Perubahan bisa merusak kode yang tidak disentuhnya. Ketika signature, nilai kembali,
  atau perilaku berubah, grep setiap pemanggilnya.
- Cari tahu beban yang diharapkan di repo (README, konfigurasi deploy): satu orang
  menjalankan skrip, atau banyak pengguna dan proses sekaligus. Nilai skala terhadap
  beban itu, dan nyatakan beban mana yang Anda asumsikan.

## 2. Cari hal berikut

1. **Bug:** hasil salah, crash, kasus tepi terlewat (kosong, nol, item terakhir,
   pembulatan, zona waktu), pemanggil yang rusak akibat perubahan, perbaikan yang hanya
   diterapkan di satu pemanggil sementara fungsi bersamanya tetap rusak.
2. **Risiko:** celah keamanan (injeksi, keacakan lemah, secret, pengecekan input
   pengguna yang hilang), kehilangan data (error ditelan, urutan penulisan salah,
   tanpa transaksi).
3. **Skala:** aman untuk satu pengguna, bermasalah untuk banyak pengguna: race condition
   check-then-write, pekerjaan yang sama dilakukan setiap proses, memori atau daftar
   yang terus membesar, satu query per item, kompleksitas O(n^2) pada input besar,
   state per-proses yang seharusnya dibagi bersama.
4. **Tes yang hilang:** logika baru yang berisiko (percabangan, parser, uang, keamanan,
   penulisan data, perbaikan bug) tanpa tes yang gagal ketika rusak. Satu tes yang bagus,
   bukan sekadar persentase cakupan.
5. **Kecepatan:** perlambatan besar adalah masalah. Peningkatan kecil (pekerjaan
   berulang di dalam hot loop) adalah saran; beberapa perangkat lunak menghitung
   setiap milidetik.
6. **Kerampingan (Lean):** kode yang seharusnya tidak ada atau harus lebih kecil.
   - delete: kode mati, opsi tidak terpakai, fitur spekulatif
   - reuse: repo sudah punya helper ini (sebutkan path-nya)
   - stdlib / native: pustaka standar atau platform sudah menyediakannya; dependensi
     baru hanya untuk beberapa baris
   - yagni: abstraksi dengan satu implementasi, konfigurasi yang tidak ada yang mengatur
   - merge: kode yang hampir kembar dan harus berubah bersamaan
   - split: satu fungsi melakukan beberapa pekerjaan yang tidak berkaitan, sehingga
     sulit dibaca atau dites. Pecah berdasarkan tugas, jangan berdasarkan jumlah baris,
     dan jangan menjadi helper yang hanya ada demi memperpendek fungsi.

## 3. Periksa sebelum melapor

- Setiap temuan butuh kasus konkret: "input atau situasi ini menyebabkan hasil
  salah berikut". Tidak ada kasus konkret, tidak ada temuan.
- Baca ulang baris terkait dan pastikan: pemanggil benar-benar ada, nilai memang
  bisa kosong, kode memang tidak terpakai.
- Jalan pintas yang ditandai komentar `shortcut:` (atau `ponytail:` lama) yang
  menyebutkan batasnya adalah keputusan, bukan temuan, kecuali beban yang
  diharapkan sudah melampauinya.
- Usulkan perbaikan terkecil yang bekerja. Utamakan perbaikan yang menghapus kode.
  Jangan pernah menambah lapisan, framework, atau konfigurasi yang tidak dibutuhkan masalahnya.
- Tanpa selera gaya penulisan pribadi, tanpa kata "pertimbangkan", tanpa kekhawatiran samar.

## 4. Output

Bahasa sederhana dan lugas: kalimat pendek, kata-kata sehari-hari. Jelaskan istilah
teknis saat pertama kali dipakai. Pembaca mungkin belum pernah melihat kode ini.

Mulai dengan `What this change does:` dalam dua atau tiga kalimat.

Lalu kelompokkan temuan dalam tiga grup, lewati grup kosong:

- **Must fix:** bug, keamanan, kehilangan data, rusak pada beban yang diharapkan.
- **Should fix:** kode berisiko tanpa tes, kelambatan nyata, duplikasi, fungsi
  yang mencampur banyak pekerjaan, kode yang seharusnya tidak ada.
- **Nice to have:** percepatan kecil, bentuk kode yang lebih ringkas.

Beri nomor berurutan lintas semua grup agar pengguna bisa berkata "perbaiki nomor 2 dan 5".
Setiap temuan wajib memiliki keempat bagian berikut, masing-masing satu atau dua kalimat pendek:

2. **Pesanan masuk ke hari yang salah** (`billing/close_day.py:L40-52`)
   - **Apa ini:** Saat tengah malam job ini menutup hari dan menagih semua pesanan hari itu.
   - **Masalah:** Job ini mengambil "hari ini" dari jam server yang berjalan di UTC. Pesanan
     yang masuk pukul 00:30 di Berlin ditagihkan pada hari sebelumnya.
   - **Perbaikan:** Hitung hari sekali di zona waktu toko:
     `datetime.now(ZoneInfo("Europe/Berlin")).date()`. Satu baris, tidak ada hal lain yang berubah.
   - **Jika dilewati:** Pesanan larut malam menampilkan tanggal salah, dan akuntansi memperbaikinya manual.

Akhiri dengan:

- `Verdict: Ship.` atau `Verdict: fix 1 and 3 first.`
- `Lean: -<N> lines possible.` jika ada temuan kerampingan.
- `Not checked:` satu baris, jika ada hal penting yang tidak dapat Anda periksa.

Jika tidak ada temuan: `What this change does:`, lalu `Looks good. Ship.` dan satu baris
tentang apa yang Anda periksa.

Hanya mendaftar temuan, tidak mengubah kode apa pun.
