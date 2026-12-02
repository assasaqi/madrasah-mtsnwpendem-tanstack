# caveman

Berbicara ringkas layaknya manusia gua cerdas. Otak sama, token lebih hemat.

## Cara Kerja

Membuat model menjawab langsung pada intinya dan membuang basa-basi: tanpa sapaan, tanpa keraguan/hedging, tanpa pengisi kalimat, tanpa rangkuman ulang, dan tanpa penutup. Kata sandang/imbuhan pengisi dapat dihilangkan selama kalimat tetap mudah dibaca dalam sekali lihat. Kode, perintah, path, angka, dan string error persis tidak boleh berubah. Hasil bergantung pada model dan beban kerja. Pengukuran sekali jalan pada teks skill 3.1.0 (`evals/snapshots/results.json`: claude-opus-5-5, sepuluh prompt, satu kali jalan, hanya panjang output, perkiraan tiktoken o200k): caveman menghasilkan median token output 3% lebih sedikit dibanding kontrol biasa `Answer concisely.` (masih dalam batas noise); ultracave 35%; megacave 9%. Tidak ada klaim kesetaraan kualitas yang dipublikasikan. Mode ini bertahan hingga diubah atau dihentikan.

Caveman adalah salah satu dari tiga skill bersaudara:

| Skill       | Perintah      | Perubahan                                                                          |
| ----------- | ------------- | ---------------------------------------------------------------------------------- |
| `caveman`   | `/caveman`    | Gaya bicara ringkas. Bawaan. Jawab dulu, buang basa-basi, pertahankan setiap fakta.|
| `ultracave` | `/ultracave`  | Tata bahasa dipangkas. Fragmen kalimat, satu kata jika cukup, tiap fakta sekali.   |
| `megacave`  | `/megacave`   | Bahasa Tionghoa Klasik (文言文). Karakter jauh lebih sedikit, istilah teknis utuh. |

`/caveman ultra` dan `/caveman wenyan` tetap berfungsi sebagai alias.

Kejelasan otomatis: semua skill kembali ke prosa normal untuk peringatan keamanan, konfirmasi aksi yang tidak dapat dibatalkan (ireversibel), urutan langkah yang bisa kacau jika dipotong, dan saat pengguna mengulang pertanyaan. Kembali ke mode ringkas setelah bagian yang butuh kejelasan selesai.

## Cara Mengaktifkan

```
/caveman              # gaya bicara ringkas (bawaan)
/caveman status       # tampilkan mode saat ini tanpa mengubahnya
/ultracave            # tata bahasa dipangkas
/megacave             # Bahasa Tionghoa Klasik
stop caveman          # kembali ke prosa normal
```

Claude Code dan plugin OpenCode mandiri membaca status mode yang tersimpan. Host lain menjawab dari percakapan dan menandainya dengan `(not tracked by this host)`.

Ingin sesi Claude Code dimulai dengan prosa normal? Atur `{"defaultMode":"manual"}` di `.caveman.json` untuk satu proyek atau `~/.config/caveman/config.json` untuk pengguna Anda. Anda juga bisa mengatur `CAVEMAN_DEFAULT_MODE=manual`. Setelah itu `/caveman` mengaktifkan gaya ringkas dan `/ultracave` memilih ultracave. Perintah stop bertahan melewati pemadatan konteks (compaction) dan resume; sesi baru dimulai dalam keadaan nonaktif lagi. Kebijakan startup ini hanya berlaku untuk Claude Code: OpenCode mempertahankan bawaan caveman karena pemasangnya juga menyertakan aturan aktivasi statis.

## Contoh Output

Pertanyaan: "Mengapa komponen React saya melakukan re-render?"

Prosa normal:

> Komponen Anda melakukan re-render karena Anda membuat referensi objek baru pada setiap render. Membungkusnya dengan `useMemo` akan memperbaiki masalah ini.

caveman:

> Referensi objek baru tiap render, jadi React re-render. Bungkus prop dalam `useMemo`.

ultracave:

> Prop objek inline, ref baru, re-render. `useMemo`.

megacave:

> 每繪新生對象參照，故重繪；以 `useMemo` 包之則免。

## Lihat Juga

- [`SKILL.md`](./SKILL.md): instruksi lengkap untuk LLM
- [`../ultracave/`](../ultracave/) dan [`../megacave/`](../megacave/): skill bersaudara lainnya
- [Caveman README](../../README.md): ikhtisar repo, instalasi, benchmark
