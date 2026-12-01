# Panduan Aset Landing Page (Gambar, Ilustrasi, Ikon)
> **Catatan (CR-07):** untuk landing versi baru pakai `docs/landing-v2-assets.md`. Panduan ini kini hanya untuk ikon kategori.

Untuk pemilik proyek (manusia) dan agent. Dipakai oleh CR-04.

## 1. Prinsip Gaya (satu keluarga visual)

Semua gambar harus terlihat dibuat oleh satu ilustrator.

| Aspek | Aturan |
|---|---|
| Gaya | Ilustrasi datar (flat) berlapis, bentuk geometris, tekstur kertas/grain **sangat** halus boleh |
| Fokus | **Benda dan suasana kerja** (nasi kotak, mesin jahit, keranjang laundry, tablet desain), bukan wajah. Tangan boleh, wajah tidak |
| Palet | Hutan `#1F7A4D`, Tinta `#10241A`, Label `#F2C14E`, Kertas `#F6F7F4`, putih; satu warna pendukung hangat per gambar (terakota `#C8643C` atau biru muda `#8FB8DE`) agar tiap kategori mudah dibedakan |
| Latar | Satu bidang warna solid atau bentuk geometris besar; **bukan** gradien, bukan blob melayang, bukan bokeh |
| Sudut pandang | 3/4 atas, benda utama di tengah, ruang kosong di tepi untuk pemotongan |
| Rasio | **4:3**, 1200×900 (diekspor ke `webp` 800×600 dan 1600×1200 untuk layar tajam) |
| Konsistensi | Ketebalan garis/bentuk, sudut, dan arah cahaya sama di semua gambar |

## 2. Kata Kunci Gaya (tempel di awal semua prompt)

```
Flat vector editorial illustration, layered geometric shapes, limited palette of
deep green #1F7A4D, dark forest #10241A, warm yellow #F2C14E, off-white #F6F7F4
plus one warm accent, subtle paper grain, no gradients, no glow, no 3D, no text,
no faces, objects-focused still life with hands only if needed, 3/4 top view,
centered subject, solid color background shape, consistent line weight,
4:3 aspect ratio
```

Tambahkan di akhir: `negative: gradient, photo realistic, face, text, logo, watermark, blurry, neon, glassmorphism, generic blob shapes, stock photo`.

## 3. Prompt per Kategori

Format: `[kata kunci gaya] + [subjek] + [warna pendukung]`.

| Slug (nama file) | Kategori | Subjek | Warna pendukung |
|---|---|---|---|
| `katering.webp` | Makanan dan katering | tumpukan nasi kotak dengan tutup terbuka sebagian memperlihatkan lauk, sendok garpu terbungkus tisu, tas pengantar | terakota |
| `jahit.webp` | Jahit dan pakaian | mesin jahit portabel dengan kain batik terulur, gulungan benang, pita ukur, gunting | terakota |
| `laundry.webp` | Laundry dan perawatan | keranjang anyaman berisi pakaian terlipat, botol detergen, jemuran kecil, gelembung sabun datar | biru muda |
| `desain-cetak.webp` | Desain dan percetakan | tablet grafis dengan pena, lembar poster cetak, palet warna CMYK, penggaris | biru muda |
| `kebersihan.webp` | Kebersihan | ember, tongkat pel, semprotan, sarung tangan karet, handuk lipat | biru muda |
| `dokumentasi.webp` | Dokumentasi | kamera mirrorless, tripod kecil, lampu ring, beberapa foto cetak | terakota |
| `dekorasi.webp` | Dekorasi sederhana | vas bunga kertas, rangkaian lampu kecil, kain backdrop, pita | terakota |
| `perbaikan.webp` | Perbaikan ringan | kotak perkakas terbuka, obeng, kursi kecil sedang diperbaiki, lem | biru muda |
| `lainnya.webp` | Jasa lainnya | papan tulis kecil bertanda centang, kotak paket, kunci pas dan kuas bersilang | terakota |

Cara memakai: buat 3–4 variasi per kategori, pilih yang paling konsisten satu sama lain. Untuk menjaga konsistensi, pakai gambar pertama yang disukai sebagai **referensi gaya** pada generator yang mendukungnya, atau ulangi blok kata kunci gaya persis.

## 4. Hero

Hero dibangun sebagai **ilustrasi SVG berlapis dan beranimasi oleh agent** (bukan satu gambar utuh), supaya bagiannya bisa bergerak.

Lapisan yang dibutuhkan (agent menggambar dengan bentuk dasar; atau Anda sediakan potongan terpisah):

| Lapisan | Isi |
|---|---|
| Latar | Bidang kertas + bentuk geometris besar |
| Kios/meja | Meja pasar dengan kanopi bergaris |
| Label harga besar | Menggantung dari atas (tempat angka harga turun) |
| Tokoh vendor (3–4) | Siluet sederhana tanpa wajah, masing-masing membawa benda khas (kotak nasi, kain/jarum, keranjang, tablet) |
| Gelembung tawaran | Bentuk kartu kecil yang muncul berurutan |
| Benda per kategori | Satu set objek yang bertukar saat chip kategori dipilih (lihat §3) |

Prompt bila ingin dibantu generator gambar (hanya untuk inspirasi komposisi, bukan produk akhir):
```
[kata kunci gaya] open-air service marketplace stall with striped canopy, a large
hanging price tag in the center, four faceless vendor silhouettes each holding a
different object (lunch box, fabric roll, laundry basket, tablet), small bid cards
floating above, wide 16:10 composition, empty space on the left for headline
```

## 5. Ikon Kategori (dibuat agent sebagai SVG)

| Aturan | Nilai |
|---|---|
| Grid | 48×48, margin dalam 4px |
| Goresan | 2px, ujung bulat, sambungan bulat |
| Warna | Goresan Tinta; satu bidang isi dengan `brand-100` atau `signal-soft` (duotone) |
| Bentuk | **Sembilan siluet berbeda** — bukan variasi satu bentuk. Setiap ikon bisa dikenali tanpa label |
| Arti | Katering = kotak makan terbuka · Jahit = mesin jahit/jarum+benang · Laundry = keranjang + gelembung · Desain & cetak = pena + lembar · Kebersihan = ember + pel · Dokumentasi = kamera · Dekorasi = lampu hias/pita · Perbaikan = kunci pas + obeng · Lainnya = papan centang |
| Implementasi | Komponen React per ikon di `components/icons/categories/`, mewarisi `currentColor` untuk goresan |
| Larangan | Ikon generik dari pustaka untuk momen merek ini; emoji; ikon dalam lingkaran berwarna |

## 6. Nama File & Lokasi

```
public/landing/
  categories/
    katering.webp  jahit.webp  laundry.webp  desain-cetak.webp  kebersihan.webp
    dokumentasi.webp  dekorasi.webp  perbaikan.webp  lainnya.webp   (800×600)
    *@2x.webp                                                         (1600×1200, opsional)
  hero/   (opsional bila Anda menyediakan potongan lapisan SVG)
```

Pemetaan slug ↔ kategori disimpan di `config/categoryAssets.ts` (slug, nama kategori, nama file, teks alt, warna pendukung).

**Teks alt:** deskriptif singkat, mis. "Tumpukan nasi kotak siap antar". Gambar dekoratif murni memakai `alt=""`.

## 7. Jika Gambar Belum Ada

Agent membuat **sampul SVG sederhana** per kategori (bentuk geometris + objek ikonik, mengikuti §1) agar landing tetap utuh, lalu menandai penggantian gambar sebagai tugas lanjutan. Agent **tidak** memakai foto stok, gradien acak, atau gambar dari internet.

## 8. Checklist Aset

- [ ] Sembilan gambar terlihat satu keluarga (bandingkan berdampingan).
- [ ] Tiap kategori bisa dibedakan dari 2 meter (siluet dan warna pendukung).
- [ ] Tidak ada teks, wajah, logo, atau watermark.
- [ ] Ukuran file ≤ 120 KB per gambar (`webp`, kualitas ~80).
- [ ] Semua gambar punya `alt` yang tepat.
- [ ] Hak penggunaan generator dipahami dan dicatat bila diminta dosen.
