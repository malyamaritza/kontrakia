# Panduan Prompt Logo — Kontarkia

Untuk pemilik proyek (manusia). Tujuan: logo yang **selaras** dengan sistem desain (`design.md`) dan produknya (lelang harga turun + kesepakatan kerja sama).

> Saya tidak tahu makna/asal nama "Kontarkia". Jika ada filosofinya (mis. berakar dari kata "kontrak"), isi di slot `[MAKNA NAMA]` pada template. Itu memengaruhi pilihan simbol.

## 1. Brief Singkat (isi dulu, tempel di semua prompt)

| Slot | Isi |
|---|---|
| Nama | Kontarkia |
| Produk | Platform lelang pekerjaan sederhana: vendor saling menawar harga makin rendah, lalu pencari jasa memilih dan menyepakati kontrak |
| Audiens | Warga biasa dan pemilik usaha kecil di Indonesia |
| Kesan | Tepercaya, ramah, sederhana, modern |
| Palet | Hutan `#1F7A4D`, Tinta `#10241A`, Label `#F2C14E` (kuning, boleh sebagai aksen kecil), putih |
| Tipografi wordmark | Bricolage Grotesque (font judul aplikasi) |
| `[MAKNA NAMA]` | _(isi bila ada)_ |

## 2. Pilih Arah Simbol (pilih satu dulu, jangan campur semua)

| Arah | Gagasan | Cocok karena |
|---|---|---|
| **A. Huruf K dari label harga** | Monogram "K" berbentuk label harga dengan takik/lubang kecil | Selaras dengan elemen PriceTag di aplikasi; paling khas |
| **B. Huruf K dari dua bentuk bertemu** | Dua bentuk sederhana saling bertemu membentuk K (kesepakatan) | Menyiratkan kontrak antara dua pihak |
| **C. Dokumen + centang** | Lembar kontrak dengan sudut terlipat dan tanda centang | Paling mudah dikenali, tetapi lebih umum |
| **D. K dengan langkah turun** | K yang salah satu kakinya membentuk tangga menurun | Menyiratkan harga turun |

Rekomendasi: **A** atau **B**.

## 3. Aturan Emas Sebelum Membuat Prompt

1. **Jangan minta generator gambar menulis "Kontarkia".** Banyak generator salah mengeja. Buat **simbol saja**, lalu tambahkan tulisan dengan font sungguhan (Figma/Canva/Inkscape) atau minta agent AI menyusunnya.
2. Minta **datar (flat), vektor, 1–2 warna, bentuk geometris sederhana.** Logo rumit tidak terbaca di favicon.
3. Selalu uji kecil (24px), satu warna, dan di latar gelap.
4. Hasil generator biasanya gambar raster (PNG). Butuh **SVG**: vektorisasi atau gambar ulang (lihat §6).

## 4. Template Prompt (generator gambar)

```
Minimal flat vector logo mark for "Kontarkia", an online platform where service
providers bid prices down in a reverse auction and then agree on a work contract.
Concept: [ARAH SIMBOL, mis. a bold letter K shaped like a price tag with a small
round notch].
Style: geometric, flat, solid shapes, no gradients, no shadows, no 3D, no outlines
thinner than 4px at 512px, balanced and symmetrical where possible.
Colors: deep green #1F7A4D as main, dark forest #10241A as secondary, optional tiny
accent #F2C14E. Solid white background.
Feel: trustworthy, friendly, modern, simple. Must stay readable at 24x24 pixels
and in one color.
Show only the symbol, centered, with generous margin. No text, no letters other
than the K, no mockup, no photo, no background pattern.
```

### Prompt siap pakai

**1. Simbol utama (arah A)**
```
Minimal flat vector logo mark, a bold geometric letter K whose upper left corner is
cut like a price tag with one small circular hole, deep green #1F7A4D on solid white,
flat solid shapes, no gradients, no shadows, no text, centered with wide margin,
readable at 24px, friendly and trustworthy.
```

**2. Simbol utama (arah B)**
```
Minimal flat vector logo mark, two simple rounded geometric shapes meeting at an angle
to form the letter K, representing an agreement between two parties, deep green #1F7A4D
and dark forest #10241A, flat solid colors, no gradients, no shadows, no text,
solid white background, centered with wide margin, readable at 24px.
```

**3. Ikon aplikasi / favicon**
```
App icon, rounded square with deep green #1F7A4D background and a white geometric
letter K shaped like a price tag with a small circular notch, flat vector style,
no gradient, no shadow, no text, perfectly centered, bold shapes that remain clear
at 32px.
```

**4. Variasi tambahan**
Tambahkan ke prompt mana pun: `variation 2: more rounded corners`, `variation 3: sharper corners`, `monochrome version in #10241A only`, `white version on #10241A background`.

### Hindari (tulis sebagai negatif/penegas)
`gradient, 3D, glossy, shadow, mockup, photo, realistic, many colors, thin lines, tiny details, extra text, watermark, handshake clipart, globe, generic arrow`.

## 5. Alur Kerja

1. Buat **8–12 variasi** (tiap prompt 2–3 kali).
2. Pilih **3 terbaik**.
3. Uji tiap kandidat: kecilkan ke 24px; ubah jadi hitam-putih; taruh di latar `#10241A`; bandingkan dengan nama "Kontarkia" di sebelahnya.
4. Pilih **satu**. Minta perbaikan kecil lewat prompt lanjutan (mis. "same logo, thicker strokes, simpler").
5. Jadikan **SVG** (§6).
6. Tambahkan wordmark "Kontarkia" (§7).
7. Ekspor set file (§8) dan serahkan ke agent memakai prompt integrasi di bawah.

## 6. Dari Gambar ke SVG

| Cara | Langkah |
|---|---|
| Vektorisasi otomatis | Inkscape *Path → Trace Bitmap*, Adobe Illustrator *Image Trace*, atau situs vektorisasi. Sederhanakan node, hapus latar putih, jadikan satu/dua warna |
| Minta agent AI menggambar ulang | Unggah gambar pilihan lalu tempel prompt §6.1 |
| Gambar manual | Figma/Inkscape dengan bentuk dasar (lebih rapi untuk logo geometris) |

### 6.1 Prompt untuk agent: gambar ulang jadi SVG

```
Gambar ulang logo pada gambar terlampir sebagai SVG bersih untuk "Kontarkia".
Syarat: hanya bentuk geometris dasar (path/rect/circle), tanpa gradien, tanpa filter,
viewBox 0 0 64 64, warna #1F7A4D dan #10241A (aksen opsional #F2C14E), tanpa teks,
simetris dan presisi, tetap terbaca di 24px. Buat 3 file: logo-mark.svg (warna),
logo-mark-mono.svg (satu warna memakai currentColor), favicon.svg (disederhanakan
untuk 16-32px). Simpan di public/brand/ dan tampilkan pratinjau pada latar terang
dan gelap.
```

Agent AI juga bisa membuat logo **dari nol** hanya dari deskripsi (tanpa gambar) untuk simbol yang geometris. Tulis konsepnya di prompt dan minta 3 alternatif SVG.

## 7. Wordmark "Kontarkia"

- Font: **Bricolage Grotesque** (gratis di Google Fonts; sudah dipakai aplikasi), bobot 700, sentence case ("Kontarkia").
- Warna Tinta `#10241A` (latar terang) atau putih (latar gelap).
- Konversi teks ke **outline/path** sebelum ekspor SVG agar tidak bergantung font.
- Jarak simbol ke teks ≈ setengah tinggi huruf K. Tinggi simbol sedikit lebih besar dari tinggi huruf kapital.
- Susunan: **horizontal** (simbol kiri, teks kanan) untuk navbar; boleh versi **bertumpuk** untuk halaman auth.

## 8. Set File yang Diserahkan ke Agent

Letakkan di `public/brand/`:

| File | Ukuran/spesifikasi |
|---|---|
| `logo-mark.svg` | Simbol saja, viewBox persegi |
| `logo-full.svg` | Simbol + "Kontarkia", latar terang (teks Tinta) |
| `logo-full-inverse.svg` | Untuk latar gelap (teks putih) |
| `favicon.svg` | Simbol sederhana |
| `apple-touch-icon.png` | 180×180, latar solid, tanpa transparansi |
| `og-image.png` | 1200×630 *(opsional)* |

### Prompt integrasi untuk agent (setelah file ada)

```
File logo Kontarkia sudah ada di public/brand/. Lanjutkan CR-01 (docs/changes/CR-01-rebrand-kontarkia.md)
dari task CR1-04: ubah statusnya dari BLOCKED menjadi TODO, integrasikan logo melalui komponen
<Logo />, kerjakan CR1-05 sampai CR1-08 sesuai aturan docs/changelog.md, lalu berhenti dan lapor.
```

## 9. Checklist Memilih Logo

- [ ] Terbaca jelas pada 24px dan 16px (favicon).
- [ ] Tetap utuh dalam satu warna dan hitam-putih.
- [ ] Nyaman di latar terang `#F6F7F4` dan gelap `#10241A`.
- [ ] Bentuknya sederhana: bisa digambar ulang dari ingatan.
- [ ] Selaras dengan label harga/PriceTag atau konsep kesepakatan; tidak bertabrakan dengan palet.
- [ ] Tidak mirip logo merek terkenal (cek dengan pencarian gambar terbalik).
- [ ] Wordmark terbaca dan tidak salah eja.

## 10. Catatan Orisinalitas & Lisensi

Cek ketentuan penggunaan generator yang dipakai (hak komersial/akademik) dan cantumkan alat bantu yang dipakai pada laporan tugas bila diminta dosen. Lakukan pencarian gambar terbalik untuk memastikan hasil tidak menyerupai logo yang sudah ada.
