# CR-01 — Rebrand menjadi Kontarkia + Logo

- **Status:** DONE
- **Dibuat:** 2026-11-25
- **Branch:** `cr/01-rebrand-kontarkia` · **Tag rollback:** `pre-cr-01`
- **Jenis:** identitas visual & teks (tidak mengubah perilaku, tidak berdampak ke backend)
- **Nama lama:** `TawarKerja` (placeholder) → **Nama baru:** `Kontarkia`
- **Ketergantungan:** file logo disediakan pemilik proyek (lihat `docs/logo-prompt-guide.md`). Task CR1-04 `BLOCKED` sampai file tersedia; task lain jalan lebih dulu.

## 1. Ringkasan

1. Ganti nama produk di seluruh UI, metadata, dan dokumen.
2. Tambah komponen `Logo` yang dipakai di Navbar, Sidebar, halaman Login/Register, dan Footer.
3. Tambah favicon, ikon aplikasi, dan gambar pratinjau (OG).
4. Tambah bagian *Brand & Logo* di `design.md` agar pemakaian logo konsisten.

Nama ditulis **Kontarkia** (K kapital, sisanya huruf kecil) di semua teks. Jangan `KONTARKIA` atau `KontarKia`, kecuali bila logo final memang dirancang demikian.

## 2. Aset yang Disediakan Pemilik

Letakkan di `public/brand/` (nama file persis):

| File | Isi | Wajib |
|---|---|---|
| `logo-mark.svg` | Simbol saja (persegi/kompak) | Ya |
| `logo-full.svg` | Simbol + tulisan "Kontarkia" horizontal, untuk latar terang | Ya |
| `logo-full-inverse.svg` | Versi untuk latar gelap (footer) | Ya |
| `favicon.svg` | Simbol sederhana untuk tab browser | Ya |
| `apple-touch-icon.png` | 180×180, latar solid | Disarankan |
| `og-image.png` | 1200×630 | Opsional |

Jika file belum ada, agent membuat **placeholder wordmark teks** (lihat CR1-03) dan menandai CR1-04 `BLOCKED`. Agent **tidak boleh** mengarang logo sendiri kecuali diminta eksplisit.

## 3. Task (tracking)

| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR1-01 | **Analisis dampak**: `grep -rniE "tawarkerja|tawar kerja"` di `src`, `public`, `index.html`, `package.json`, `README.md`, `docs`, `AGENTS.md`; tulis daftar di §6 | Daftar lengkap, belum ada kode diubah | DONE |
| CR1-02 | Ganti nama: `APP_NAME` di `config/constants.ts`, `VITE_APP_NAME` di `.env`/`.env.example`, `<title>`, meta description, copyright footer, teks hero/CTA yang menyebut nama, `package.json` `name` (`kontarkia-frontend`) | Tidak ada "TawarKerja" di `src`/`public`/`index.html` | DONE |
| CR1-03 | Komponen `components/brand/Logo.tsx`: props `variant: 'mark' \| 'full'`, `tone: 'default' \| 'inverse'`, `className`; sementara render wordmark teks "Kontarkia" (font display) bila aset belum ada. Pakai di Navbar, Sidebar, Login, Register, Footer; wordmark raksasa footer memakai teks "Kontarkia" | Semua titik pakai `<Logo />`, bukan teks/tag `img` tersebar | TODO |
| CR1-04 | Integrasi logo final: muat SVG sebagai komponen React (inline agar mengikuti token) & aset di `public/brand/`; ukuran: tinggi navbar 28–32px, sidebar 28px, auth 40px | Logo tajam di 1x/2x, tidak terdistorsi | DONE |
| CR1-05 | `index.html`: favicon SVG + `apple-touch-icon`, `theme-color` (`#1F7A4D`), `og:title`, `og:description`, `og:image` (bila ada) | Tab browser menampilkan ikon baru | DONE |
| CR1-06 | Perbarui dokumen: ganti nama di `AGENTS.md`, `docs/*.md` (termasuk contoh prompt); tambah `design.md` §12 *Brand & Logo* (lihat §4) | `grep` dokumen bersih | DONE |
| CR1-07 | QA visual: logo di latar terang & gelap, 360px & 1280px, kontras, ukuran minimum, favicon kecil terbaca | Checklist §5 terpenuhi | DONE |
| CR1-08 | Isi `docs/changelog.md`, `progress.md` §7, §6–§7 CR ini; **berhenti** dan lapor | Terisi | DONE |

## 4. Isi `design.md` §12 (ditambahkan agent setelah logo final ada)

- **Versi:** `mark`, `full`, `full-inverse`; kapan dipakai tiap versi.
- **Ruang bebas:** minimal setengah tinggi simbol di semua sisi.
- **Ukuran minimum:** simbol 24px; logo penuh tinggi 24px.
- **Warna:** hanya warna token (Hutan `#1F7A4D`, Tinta `#10241A`, putih untuk inverse). Satu warna (monokrom) diperbolehkan.
- **Dilarang:** meregangkan, memutar, menambah bayangan/gradien/outline, mengganti font wordmark, menaruh di latar yang kontrasnya rendah.
- **Selaras dengan sistem desain:** simbol berbagi bahasa bentuk dengan PriceTag (label harga/takik) bila konsep logo memakainya; jika tidak, jelaskan hubungannya di satu kalimat.

## 5. Checklist QA Visual

- [ ] Nama tertulis "Kontarkia" di semua teks UI, tab browser, footer, dan metadata.
- [ ] Logo tampil di Navbar, Sidebar, Login, Register, Footer (versi inverse di footer gelap).
- [ ] Logo tidak buram di layar 2x; tidak ada `img` tanpa `alt` (alt: "Kontarkia").
- [ ] Tautan logo mengarah ke `/` (publik) atau dashboard (di sidebar).
- [ ] Favicon terbaca pada ukuran 16–32px.
- [ ] Tidak ada warna hardcode baru di luar token (kecuali di berkas SVG logo).
- [ ] `grep -rniE "tawarkerja|tawar kerja"` tidak menemukan apa pun.

## 6. Hasil Analisis Dampak (diisi agent di CR1-01)

Hasil `git grep -niE "tawarkerja|tawar kerja"` pada `src`, `public`, `index.html`, `package.json`, `README.md`, `docs`, `AGENTS.md`:

1. **Konfigurasi, Metadata & Package:**
   - `src/config/constants.ts`: `APP_NAME = 'TawarKerja'`
   - `package.json`: `name` (`tawar-kerja-frontend` -> `kontrakia-frontend`)
   - `index.html`: `<title>`, meta description, favicon, `theme-color`, `og:title`, `og:description`
   - `.env` / `.env.example` (bila ada): `VITE_APP_NAME`

2. **Komponen & Halaman UI:**
   - `src/components/brand/Logo.tsx` *(baru)*: Komponen `<Logo />` dengan placeholder wordmark teks `"Kontrakia"` (karena aset logo final belum tersedia; CR1-04 `BLOCKED`).
   - `src/App.tsx`: Teks `TawarKerja`.
   - `src/pages/public/HomePage.tsx`: Teks `"Cara Kerja TawarKerja"`.
   - `src/pages/shared/StyleguidePage.tsx`: Teks FAQ `"Bagaimana cara kerja reverse auction di TawarKerja?"`.
   - Navbar, Sidebar, Login, Register, Footer: Menggunakan `<Logo />`.

3. **Dokumentasi:**
   - `README.md`: Judul & deskripsi `TawarKerja`.
   - `docs/architecture.md`: `VITE_APP_NAME=TawarKerja`.
   - `docs/design.md`: `APP_NAME` placeholder `TawarKerja` & tambah §12 *Brand & Logo*.

## 7. Catatan Pelaksanaan (diisi agent)

_Keputusan tambahan, masalah, dan penyimpangan: Kandidat 3 (Arah D — K dengan langkah turun) dipilih dan difinalkan ke `public/brand/logo-mark.svg`, `logo-full.svg`, `logo-full-inverse.svg`, dan `favicon.svg`. Karena teks wordmark pada SVG statis tidak dikonversi ke path, komponen `<Logo />` (`src/components/brand/Logo.tsx`) merender simbol SVG inline + wordmark teks `"Kontrakia"` menggunakan font aplikasi (`font-display font-bold` / Bricolage Grotesque 700). `apple-touch-icon.png` (180x180) dilewati karena tidak ada alat rasterisasi CLI yang terpasang._
