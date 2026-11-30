# Aset Landing v2 — Gambar Nyata (Shot List, Sumber, Proses)

Untuk pemilik proyek. Dipakai CR-07. Gambar nyata adalah faktor terbesar yang membedakan landing yang meyakinkan dengan yang terasa generik.

> Aset boleh dikumpulkan **bertahap**. Agent membangun dengan placeholder berlabel, lalu Anda mengganti file bernama sama tanpa mengubah kode.

## 1. Tiga Sumber (urutan rekomendasi)

| Sumber | Kelebihan | Catatan |
|---|---|---|
| **A. Foto sendiri** (ponsel) | Paling autentik, bebas lisensi, sangat relevan dengan jasa sehari-hari Indonesia | Foto nasi kotak, jahitan, laundry, tukang bersih di sekitar Anda; cahaya alami, latar rapi |
| **B. Foto stok gratis** (Unsplash, Pexels, Pixabay) | Cepat dan berkualitas | **Cek lisensi** tiap foto; catat kredit di `public/landing/CREDITS.md`; pilih yang bernuansa Asia Tenggara bila ada |
| **C. Gambar buatan AI (foto realistis)** | Mengisi celah yang sulit difoto | Hindari wajah (sering janggal), tangan (sering salah), teks dan merek; periksa tiap gambar teliti; cek ketentuan penggunaan generator |

Bagian berupa **tangkapan layar aplikasi** diambil dari aplikasi Kontrakia sendiri (isi data mock yang rapi dahulu).

## 2. Gaya Visual Seragam (kunci agar tidak terlihat tempelan)

| Aspek | Aturan |
|---|---|
| Suasana | Hangat, natural, cahaya alami, tidak terlalu mengilap |
| Grading warna | **Satu preset** untuk semua foto (bayangan sedikit kehijauan, highlight hangat). Terapkan di Lightroom, Snapseed, Photopea, atau Canva |
| Komposisi | Subjek jelas, banyak ruang kosong di tepi (untuk dipotong dan teks) |
| Format | `webp` (dan `avif` bila bisa), `sizes` untuk 2 ukuran (lihat §4) |
| Orang | Ikuti jawaban Anda di `landing-references.md` §3 (default: tangan dan proses kerja, tanpa wajah) |
| Dilarang | Foto berjabat tangan stok, ruang rapat korporat generik, ikon 3D, gradien ber-blob |

## 3. Shot List

Taruh di `public/landing/v2/<folder>/<nama>`. Rasio dan ukuran adalah sisi terpanjang pada layar desktop.

### 3.1 Hero (kolase berlapis; **latar transparan**, PNG/WebP)
| ID | File | Subjek | Ukuran |
|---|---|---|---|
| H1 | `hero/nasi-kotak.webp` | Tumpukan 3–4 nasi kotak, satu terbuka, sudut 3/4 atas | 1000 px |
| H2 | `hero/jahit.webp` | Kain batik terlipat + gulungan benang + meteran + gunting | 1000 px |
| H3 | `hero/laundry.webp` | Keranjang anyaman berisi pakaian terlipat | 1000 px |
| H4 | `hero/kamera.webp` | Kamera dengan lensa, tali terjuntai | 900 px |
| H5 | `hero/kebersihan.webp` | Ember + pel + botol semprot | 900 px |

Cara membuat latar transparan: remove.bg, Photopea, atau penghapus latar di Canva.

### 3.2 Masalah (bab 2)
| ID | File | Subjek | Ukuran |
|---|---|---|---|
| M1 | `masalah/nota-kusut.webp` | Nota/kertas catatan harga yang kusut di meja | 1200 px |
| M2 | `masalah/ponsel-chat.webp` | Ponsel menampilkan percakapan penuh (isi samar/tersamarkan, tanpa data pribadi asli) | 900 px |

Gelembung chat berantakan dibuat agent sebagai SVG.

### 3.3 Cara kerja (bab 3, 4 adegan)
| ID | File | Foto proses | Tangkapan layar aplikasi |
|---|---|---|---|
| W1 | `cara-kerja/1-tulis.webp` + `1-tulis-app.webp` | Tangan mengetik di laptop dengan secangkir kopi | Halaman buat pekerjaan |
| W2 | `cara-kerja/2-tawar.webp` + `2-tawar-app.webp` | Dua ponsel di meja, layar menyala | Detail lelang dengan papan penawar |
| W3 | `cara-kerja/3-pilih.webp` + `3-pilih-app.webp` | Tangan menandatangani/mencentang di kertas | Dialog pilih vendor / ringkasan kontrak |
| W4 | `cara-kerja/4-kerjakan.webp` + `4-kerjakan-app.webp` | Kotak paket/hasil jadi diserahkan | Panel pembayaran dengan status terkonfirmasi |

Tangkapan layar app: 1440×900, mode terang, data realistis (Katering Bu Sari, Rp1.250.000), tanpa data pribadi nyata.

### 3.4 Kategori (bab 4; **potret 4:5**, sisi panjang 1200 px)
`kategori/katering.webp` · `jahit.webp` · `laundry.webp` · `desain-cetak.webp` · `kebersihan.webp` · `dokumentasi.webp` · `dekorasi.webp` · `perbaikan.webp` · `lainnya.webp`

Subjek tiap kategori: lihat tabel `landing-assets-guide.md` §3 kolom "Subjek", tetapi **sebagai foto nyata** (bukan ilustrasi).

### 3.5 Untuk siapa (bab 7; potret 4:5)
| ID | File | Subjek |
|---|---|---|
| U1 | `untuk-siapa/pencari-jasa.webp` | Meja kerja/rumah dengan laptop dan kotak makanan siap pesan |
| U2 | `untuk-siapa/vendor.webp` | Pengrajin/vendor bekerja (penjahit, juru masak, atau fotografer) tampak dari tangan dan alat |

### 3.6 Penutup (bab 9)
| ID | File | Subjek |
|---|---|---|
| C1 | `penutup/suasana.webp` (lebar 16:9, 2000 px) | Suasana pasar atau dapur katering yang hidup, sedikit kabur |
| C2 *(opsional)* | `penutup/loop.mp4` | Loop video 5–8 dtk, tanpa suara, ≤ 1,5 MB, resolusi 1280×720 |

Total sekitar 30 file. **Prioritas** jika waktu terbatas: H1–H5, 9 kategori, W1–W4 tangkapan layar, C1. Sisanya boleh menyusul.

## 4. Pemrosesan

1. Pilih ukuran: lebar 800 (mobile) dan 1600 (desktop); beri akhiran `@800` dan `@1600`. Hero cukup satu ukuran per potongan.
2. Konversi ke `webp` kualitas ±80 (Squoosh, `sharp-cli`, atau alat lain). Target ≤ 150 KB per gambar; hero ≤ 150 KB.
3. Terapkan preset warna yang sama sebelum ekspor.
4. Beri nama persis seperti daftar di atas (huruf kecil, tanda hubung).
5. Tulis kredit (jika foto stok) di `public/landing/CREDITS.md`: sumber, penulis, tautan, lisensi.

## 5. Prompt Foto Realistis (hanya untuk Sumber C)

```
Editorial documentary photograph, natural window light, warm tones with slightly green shadows,
shallow depth of field, soft film grain, <SUBJEK>, Indonesian everyday setting, clean uncluttered
background with generous empty space on the left, no people's faces, no text, no logos, no watermark,
35mm lens, 4:5 portrait
```

Contoh `<SUBJEK>`: `a stack of lunch boxes with one open showing rice, fried chicken and vegetables on a wooden table`; `portable sewing machine with batik fabric, thread spools and a measuring tape`; `woven laundry basket with neatly folded clothes beside a window`.

Untuk potongan hero (latar transparan): tambahkan `isolated on plain white background, studio lighting`, lalu hapus latarnya.

Negatif/hindari: `illustration, cartoon, 3D render, plastic look, oversaturated, distorted hands, extra fingers, garbled text, brand logos`.

## 6. Checklist Aset

- [ ] Semua foto terasa satu rangkaian (preset warna sama).
- [ ] Tidak ada wajah janggal, teks acak, merek, atau watermark.
- [ ] Tangkapan layar aplikasi berisi data rapi dan realistis.
- [ ] Ukuran file sesuai target; nama file persis daftar.
- [ ] Lisensi foto stok dicatat di `CREDITS.md`.
- [ ] Setiap aset punya `alt` yang tepat (dibuat agent di `config/landingAssets.ts`; dekoratif = `alt=""`).
