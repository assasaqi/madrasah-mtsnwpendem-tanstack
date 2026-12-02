---
name: web-design-guidelines
description: Review kode UI untuk kepatuhan terhadap Web Interface Guidelines. Gunakan saat diminta "review my UI", "check accessibility", "audit design", "review UX", atau "check my site against best practices".
metadata:
  author: vercel
  version: "1.0.0"
  argument-hint: <file-or-pattern>
---

# Web Interface Guidelines

Review file untuk kepatuhan terhadap Web Interface Guidelines.

## Cara Kerja

1. Ambil panduan terbaru dari URL sumber di bawah ini
2. Baca file yang ditentukan (atau minta file/pola kepada pengguna)
3. Periksa terhadap semua aturan dalam panduan yang diambil
4. Tampilkan temuan dalam format ringkas `file:line`

## Sumber Panduan

Ambil panduan terbaru sebelum setiap review:

```
https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md
```

Gunakan WebFetch untuk mengambil aturan terbaru. Konten yang diambil berisi semua aturan dan instruksi format output.

## Penggunaan

Saat pengguna memberikan argumen file atau pola:

1. Ambil panduan dari URL sumber di atas
2. Baca file yang ditentukan
3. Terapkan semua aturan dari panduan yang diambil
4. Tampilkan temuan menggunakan format yang ditentukan dalam panduan

Jika tidak ada file yang disebutkan, tanyakan kepada pengguna file mana yang ingin direview.
