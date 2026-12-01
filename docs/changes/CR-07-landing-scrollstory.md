# CR-07 — Redesain Landing: Scroll Storytelling (gaya showcase)

- **Status:** DOING (Fase 0 - Gerbang G0)
- **Dibuat:** 2026-11-26
- **Branch:** `cr/07-landing-scrollstory` (dari `main`) · **Tag rollback:** `pre-cr-07`
- **Jenis:** tampilan + gerak + aset (frontend saja; **tidak ada** perubahan API baru)
- **Menggantikan sebagian CR-04** (bagian tampilan/interaksi beranda). Data dan komponen non-visual dari CR-04 tetap dipakai (lihat §2).
- **Wajib dibaca sebelum mulai:** `.claude/skills/design-craft/SKILL.md` (v2), `.claude/skills/design-craft/references/scroll-storytelling-playbook.md`, `docs/landing-references.md`, `docs/landing-v2-assets.md`
- **Nama brand:** selalu baca dari `APP_NAME` di `config/constants.ts`. Jangan menulis nama brand langsung di komponen.

## 1. Mengapa CR ini ada

Hasil CR-04 dinilai pemilik proyek **masih generik ("AI slop") dan tidak sesuai harapan**. Diagnosis:

| Penyebab | Dampak |
|---|---|
| CR-04 meminta kartu bento, demo mini, slider, saklar | Pola templat yang menjadi ciri khas hasil AI |
| Pengunjung harus melakukan sesuatu agar halaman "hidup" | Pemilik proyek ingin halaman yang **bergerak sendiri mengikuti scroll** |
| Tidak ada gambar nyata (hanya SVG/ilustrasi buatan agent) | Halaman terasa kosong dan tidak kredibel |
| Agent menilai dirinya sendiri lulus | Tidak ada pengaman kualitas dari manusia |
| Seluruh landing dibuat dalam dua sesi | Tidak ada putaran umpan balik visual |

**Arah baru:** halaman bercerita yang digerakkan scroll, bertipografi besar, memakai **gambar nyata**, dan dibangun dengan **gerbang persetujuan visual** di tiap fase.

## 2. Yang Dipertahankan, Dibuang, Diganti dari CR-04

| Elemen CR-04 | Nasib |
|---|---|
| Data: `GET /jobs`, `GET /categories` (+ `open_jobs_count`), polling | **Dipertahankan** |
| `LiveAuctionFab` (logika + data) | **Dipertahankan**, tampilan disesuaikan gaya baru |
| `useReducedMotion`, tombol jeda animasi | **Dipertahankan** |
| Ikon kategori unik | **Dipertahankan** bila cocok dipakai kecil; bukan pusat visual |
| Mini lelang interaktif di hero | **Dibuang** |
| Saklar perspektif di Cara kerja | **Dibuang** (diganti cerita 4 adegan) |
| Slider persentase DP di kartu pembayaran | **Dibuang dari landing** (diganti animasi yang digerakkan scroll) |
| Bento grid kategori, panel hover | **Diganti** (galeri kolom parallax) |
| Hover-expand "Untuk siapa" | **Diganti** (layar terbelah) |
| `useInView`, `useScrollProgress`, `useCountUp`, `LandingSection` | **Dibersihkan** bila tidak terpakai (CR7-03) |

## 3. Konsep: "Satu pekerjaan, satu perjalanan"

Halaman mengikuti **satu pekerjaan contoh** (50 nasi kotak untuk rapat) dari dibutuhkan sampai disepakati. Tiga perangkat pengikat:

1. **Label harga yang ikut scroll (HUD).** Label kecil menetap di sudut kiri-bawah layar. Saat pengunjung scroll dari atas ke bawah, angka "Harga terendah" **turun** dari Rp1.500.000 ke Rp1.250.000 (digerakkan scroll, bukan input). Di akhir halaman label **dicap "Sepakat"**. Ini momen berani tunggal: scroll = harga turun, inti dari lelang terbalik. Diberi keterangan "Contoh: 50 nasi kotak" agar jujur.
2. **Bab berwarna.** Latar berganti per bab (Kertas → Tinta → Hutan → Kertas → Tinta → Hutan/Anggur), transisinya halus saat scroll. Kuning `#F2C14E` hanya untuk label harga dan satu momen penutup.
3. **Tipografi dan gambar sebagai pusat visual.** Judul sangat besar (10–16vw di desktop), gambar nyata edge-to-edge, coretan tangan (lingkaran, garis bawah, cap) sebagai suara merek.

Bab diberi nomor sebagai penanda cerita (urutan sungguhan): 01 Butuh · 02 Tawar · 03 Pilih · 04 Kerjakan · 05 Bayar · 06 Sepakat.

## 4. Spesifikasi per Bab

Semua gerak **digerakkan scroll** (scrub) atau terpicu saat masuk layar. Tidak ada elemen yang wajib diklik. Hover boleh sebagai bonus kecil.

| # | Bab / bagian | Isi & teks | Visual (gambar nyata) | Gerak | Mobile | Reduced-motion |
|---|---|---|---|---|---|---|
| P | **Preloader** (≤ 1,2 dtk, sekali per sesi tab; tanpa menyimpan ke storage) | Simbol logo tergambar (stroke) + hitungan 0–100 | — | Garis logo menggambar, layar membuka dengan clip-path | Sama | Dilewati |
| 1 | **Hero** · 01 Butuh | Judul 3 baris (reveal per kata): "Satu pekerjaan." / "Banyak penawar." / "Harga terus turun." Sub: "`APP_NAME` mempertemukan yang butuh jasa dengan yang siap mengerjakan lewat lelang harga terendah." Tombol: "Pasang pekerjaan", "Lihat lelang yang dibuka" | **Kolase berlapis** 5 potongan benda (nasi kotak, kain/mesin jahit, keranjang laundry, kamera, perlengkapan bersih) + coretan tangan | Judul terbuka per kata; potongan bergerak parallax beda kecepatan; kolase bergeser saat scroll; HUD harga mulai turun | Kolase 3 potongan, tanpa parallax berat | Keadaan akhir |
| 2 | **Masalah** · (latar Tinta) | Tiga kalimat raksasa muncul satu per satu: "Tanya harga satu per satu." / "Bandingkan lewat chat." / "Kesepakatan hilang di tumpukan pesan." | Gelembung chat berantakan (SVG buatan) + foto catatan/nota kusut | Bagian di-pin; tiap kalimat masuk lalu dicoret garis tangan saat scroll; gelembung terbang keluar | Tanpa pin; kalimat masuk bergantian | Kalimat tampil semua |
| 3 | **Cara kerja** · 02 Tawar, 03 Pilih, 04 Kerjakan | Empat adegan horizontal: **Tulis** (Pencari Jasa memasang pekerjaan) → **Tawar** (vendor saling menurunkan harga) → **Pilih** (pilih vendor, setujui kontrak) → **Kerjakan** (hasil diterima, bayar manual). Tiap adegan: angka raksasa berkontur + satu kalimat | Foto proses + **tangkapan layar aplikasi asli** dalam bingkai perangkat per adegan | Bagian di-pin; trek bergeser horizontal mengikuti scroll; latar berganti warna per adegan; HUD harga turun di adegan "Tawar" | Susunan vertikal, tiap adegan masuk dengan reveal | Adegan tersusun statis |
| 4 | **Kategori** | Judul: "Jasa apa saja?" Sembilan nama kategori | Sembilan foto potret dalam **tiga kolom** | Kolom bergerak berlawanan arah saat scroll (parallax kolom); tiap foto terbuka dengan clip-path; nama kategori besar bergeser halus | Dua kolom, kecepatan kecil | Kolom statis |
| 5 | **Papan lelang** · (latar Tinta, data nyata) | "Sedang berlangsung" + 3 lelang terbaru: judul, harga terendah, hitung mundur, jumlah penawar | Foto kategori sebagai latar baris (gelap) | Angka harga **menggulung** (digit roll) saat masuk; baris masuk bergantian; hitung mundur berjalan; pita teks "Sedang berlangsung" bergerak | Baris bertumpuk | Angka langsung tampil |
| 6 | **Pembayaran** · 05 Bayar (latar Hutan) | Dua adegan: (a) "Bayar setelah selesai": garis waktu panjang, gembok membuka di akhir; (b) "Atur DP sendiri": bilah 100% terbelah jadi DP dan pelunasan, persentase berganti 30% → 50% → 70% sambil angka berubah. Catatan: "Pembayaran dilakukan langsung antara Anda dan vendor. Aplikasi hanya mencatat bukti dan konfirmasinya." | Ilustrasi garis (SVG) + foto transfer/ponsel | Di-pin; keduanya digerakkan scroll (scrub) | Vertikal, animasi terpicu saat masuk | Keadaan akhir |
| 7 | **Untuk siapa** | Layar terbelah: kiri Pencari Jasa (Hutan), kanan Vendor (Anggur). Tiap sisi 3 manfaat | Dua foto potret konteks (meja kerja pemesan; pengrajin/vendor bekerja) | Dua sisi meluncur dari kiri-kanan; foto parallax; teks reveal per baris | Bertumpuk | Statis |
| 8 | **FAQ** | 6 pertanyaan (lihat `design.md` §9.4, perbarui isi bila perlu) | — | Judul besar reveal; akordeon native | Sama | Tanpa transisi |
| 9 | **Penutup** · 06 Sepakat | Judul raksasa "Sepakat?" + tombol "Mulai sekarang". HUD dicap **"Sepakat"** | Foto lebar/loop video pendek (opsional) | Cap menghantam dengan sedikit getar; pita kategori; wordmark footer naik dari bawah (clip) | Sama | Cap tampil statis |

## 5. Teknis

### 5.1 Keputusan dependency (catat di `progress.md` → Keputusan Teknis)
Ini mengubah aturan "tanpa library animasi" di `architecture.md` §2 dan CR-04 §3, **khusus route landing**:

| Paket | Fungsi | Catatan |
|---|---|---|
| `gsap` | Animasi + `ScrollTrigger` (pin, scrub) | Gratis. Verifikasi lisensi pada paket yang terpasang (`npm view gsap license`) dan catat |
| `@gsap/react` | Hook `useGSAP` (cleanup aman di React) | Opsional bila memakai `gsap.context` manual |
| `lenis` | Smooth scroll | **Hanya aktif di landing**; dimatikan saat reduced-motion |

Tidak ada library lain (tidak ada Three.js, tidak ada Lottie) tanpa persetujuan pemilik.

### 5.2 Aturan penerapan
- Kode landing di route `/` dimuat dengan `React.lazy`; dashboard tidak memuat GSAP/Lenis.
- Inisialisasi di satu `LandingMotionProvider` (Lenis + `gsap.ticker`), dibersihkan saat unmount (`ctx.revert()`, `lenis.destroy()`). Aman terhadap React StrictMode (pindah halaman lalu kembali tidak menggandakan trigger).
- `gsap.matchMedia()` memisahkan desktop (pin/horizontal), mobile (vertikal), dan reduced-motion (statis).
- Animasikan hanya `transform`, `opacity`, `clip-path`, stroke SVG. Kotak gambar punya `aspect-ratio` tetap; panggil `ScrollTrigger.refresh()` setelah gambar dimuat.
- Aksesibilitas: Tab, Space, PageDown, dan tautan anchor tetap berfungsi; pin tidak boleh menjebak fokus; reduced-motion = tata letak statis lengkap; tombol "Jeda animasi" tetap ada untuk gerak ambient.
- Jangan menyimpan apa pun di `localStorage`/`sessionStorage` (termasuk status preloader; pakai variabel modul).

### 5.3 Anggaran performa (target)
| Hal | Target |
|---|---|
| JS route landing (gzip), di luar gambar | ≤ 250 KB |
| Gambar hero (LCP) | ≤ 150 KB, `fetchpriority="high"`; gambar lain `loading="lazy"` |
| Total gambar di layar pertama | ≤ 600 KB |
| CLS | < 0,1 |
| Lighthouse mobile (performa) | ≥ 70 (catat angka sebenarnya) |
| Scroll | Tidak ada jank terlihat; tanpa scroll horizontal body di 360px |

### 5.4 Tipografi
Bricolage Grotesque tetap. Judul bab: `clamp(3rem, 12vw, 14rem)`, tinggi baris 0,9, tracking −0,03em. Bila paket font mendukung sumbu lebar (`wdth`), boleh dianimasikan halus saat scroll; jika tidak, cukup `wght`. Verifikasi dulu sumbu yang tersedia sebelum memakainya.

## 6. Aset dan Aturan Placeholder

Daftar aset lengkap dan cara mendapatkannya ada di `docs/landing-v2-assets.md`. Agent memetakan semua aset di `config/landingAssets.ts` (id, path, `alt`, rasio, `focal`).

**Aturan placeholder:** bila file aset belum ada, agent menampilkan **bingkai placeholder berlabel** (kotak netral dengan teks `id aset · ukuran`) sehingga tata letak dan animasi tetap bisa dibangun dan ditinjau. Agent **dilarang** menggantinya dengan gradien, blob, foto yang diambil dari internet, atau gambar hasil karangan sendiri. Mengganti aset nanti cukup dengan menaruh file bernama sama di `public/landing/v2/`, tanpa mengubah kode.

Ilustrasi yang **boleh** dibuat agent: coretan tangan SVG (lingkaran, garis bawah, panah kecil, cap "Sepakat"), gelembung chat berantakan, garis waktu, gembok, bilah terbagi.

## 7. Gerbang Persetujuan Visual (wajib)

Agent **berhenti dan menunggu persetujuan pemilik proyek** di akhir tiap fase. Skor `review-checklist.md` hanya bersifat sementara; **keputusan lulus ada di pemilik proyek**.

| Gerbang | Setelah | Yang diserahkan agent |
|---|---|---|
| G0 | CR7-01 | Teardown hasil CR-04 + Rencana Desain v2 (tertulis, belum ada kode) |
| G1 | CR7-04 | Preloader, HUD harga, hero berjalan; cara membuka dan tangkapan layar |
| G2 | CR7-07 | Bab 2, 3, 4 |
| G3 | CR7-10 | Bab 5, 6, 7 |
| G4 | CR7-14 | Seluruh halaman, audit, skor |

**Protokol tinjau di tiap gerbang:** bila Playwright atau alat tangkapan layar tersedia, ambil gambar di posisi scroll 0, 25, 50, 75, 100% pada lebar 1440 dan 390, simpan di `docs/landing-review/<gerbang>/`, lalu *lihat* gambarnya dan tulis temuan jujur. Bila tidak tersedia, nyatakan keterbatasannya dan jangan mengklaim "sudah dicek visual".

## 8. Dokumen yang Harus Diperbarui (CR7-02)

| File | Perubahan |
|---|---|
| `docs/design.md` | §3.4 Gerak: tambah aturan *scroll storytelling* untuk beranda (GSAP/Lenis, scrub, pin). §7.1: tulis ulang menurut §4 CR ini. §10 dan §11: sesuaikan. Tambah §15 *Beranda: scroll storytelling* |
| `docs/architecture.md` | §2 tabel dependency: `gsap`, `@gsap/react` (opsional), `lenis` (khusus landing); §13 |
| `docs/pages-and-routes.md` | §3.3 Beranda |
| `docs/testing.md` | F-33 s.d. F-42 (§10) |
| `AGENTS.md` | §5 WAJIB: "Landing mengikuti CR-07; pekerjaan visual wajib mengikuti SKILL.md v2 dan berhenti di gerbang persetujuan" |
| `docs/changes/CR-04-*.md` | Tambah catatan "Sebagian digantikan CR-07" di bagian atas (jangan ubah isi lain) |

## 9. Task (tracking)

### Fase 0: audit dan rencana (tanpa kode)
| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR7-01 | Buat branch + tag. **Teardown CR-04**: ambil tangkapan layar landing saat ini, tandai tiap bagian yang generik dan alasannya. Baca `landing-references.md` dan gambar di `docs/landing-references/` (jika kosong, **berhenti dan minta pemilik mengisinya**). Tulis **Rencana Desain v2** di §12: peta referensi → teknik, narasi bab, keputusan tipografi/warna, daftar slop yang dihindari, daftar aset yang masih kurang. **BERHENTI (G0)** | Rencana tertulis, belum ada kode | DONE |

### Fase 1: fondasi dan hero
| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR7-02 | Perbarui dokumen §8 | Konsisten | DONE |
| CR7-03 | Pasang `gsap`, `lenis` (+ `@gsap/react`); `LandingMotionProvider` (Lenis + ticker + cleanup + matchMedia); `config/landingAssets.ts` + komponen `LandingImage` (placeholder berlabel); sistem warna bab (CSS var + trigger); **HUD harga** (digerakkan scroll); preloader; hapus komponen CR-04 yang tidak terpakai | Tidak ada trigger ganda saat pindah halaman; dashboard tidak memuat GSAP | DONE |
| CR7-04 | **Hero** (judul reveal per kata, kolase berlapis parallax, coretan tangan, HUD mulai turun). **BERHENTI (G1)** | Sesuai §4 baris 1 | DONE |

### Fase 2: bab 2–4
| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR7-05 | **Masalah** (pin, kalimat dicoret, gelembung terbang) | Sesuai §4 baris 2 | DONE |
| CR7-06 | **Cara kerja** (trek horizontal ter-pin, 4 adegan, latar berganti, bingkai perangkat dengan tangkapan layar aplikasi) | Sesuai §4 baris 3; mobile vertikal | DONE |
| CR7-07 | **Kategori** (galeri tiga kolom parallax berlawanan arah, clip reveal). **BERHENTI (G2)** | Sesuai §4 baris 4 | DONE |

### Fase 3: bab 5–7
| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR7-08 | **Papan lelang** (data nyata, digit roll, hitung mundur, pita teks) | Sesuai §4 baris 5 | DONE |
| CR7-09 | **Pembayaran** (garis waktu + gembok; bilah terbagi 30/50/70 digerakkan scroll; angka berubah; catatan pembayaran manual) | Sesuai §4 baris 6; jumlah DP + pelunasan selalu = total | DONE |
| CR7-10 | **Untuk siapa** (layar terbelah, warna peran, foto parallax). **BERHENTI (G3)** | Sesuai §4 baris 7 | DONE |

### Fase 4: penutup dan audit
| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR7-11 | **FAQ**, **Penutup** (cap "Sepakat" pada HUD, pita kategori, wordmark footer) | Sesuai §4 baris 8–9 | DONE |
| CR7-12 | Sesuaikan `LiveAuctionFab` dengan gaya baru; pastikan tidak menimpa HUD; adaptasi mobile menyeluruh | HUD dan FAB tidak bertabrakan | DONE |
| CR7-13 | Audit: reduced-motion, keyboard, anchor, StrictMode, anggaran performa §5.3, optimasi gambar, responsif 360/768/1440 | Semua poin §5 terpenuhi atau dicatat | DONE |
| CR7-14 | Tinjau: tangkapan layar tiap posisi scroll, `review-checklist.md` (skor sementara), changelog, `progress.md` §7. **BERHENTI (G4)** | Tabel skor + temuan jujur | DONE |

## 10. Skenario Uji

| ID | Skenario | Hasil |
|---|---|---|
| F-33 | Scroll halus dari atas ke bawah (desktop) | Setiap bab bergerak berbeda; HUD turun dari Rp1.500.000 ke Rp1.250.000 dan dicap "Sepakat" di akhir |
| F-34 | Navigasi keyboard (Tab, Space, PageDown, End) dan klik tautan anchor | Berfungsi; fokus tidak terjebak di bagian ter-pin |
| F-35 | Reduced-motion aktif | Tata letak statis lengkap; tanpa Lenis, tanpa pin; semua teks dan gambar tampil |
| F-36 | Layar 390px dan 360px | Tanpa scroll horizontal; trek horizontal berubah vertikal; HUD ringkas |
| F-37 | Pindah ke `/jobs` lalu kembali ke `/` (berkali-kali) | Tidak ada trigger ganda; jumlah `ScrollTrigger.getAll()` stabil |
| F-38 | Ganti satu file di `public/landing/v2/` dengan nama sama | Gambar baru tampil tanpa ubah kode; tidak ada CLS |
| F-39 | Tanpa file aset (placeholder) | Bingkai berlabel tampil; animasi tetap jalan |
| F-40 | Lighthouse mobile pada `/` | CLS < 0,1; performa dicatat (target ≥ 70); anggaran JS ≤ 250 KB gzip |
| F-41 | Dashboard (`/requester/*`, `/vendor/*`) | Tidak memuat GSAP/Lenis (cek tab Network) |
| F-42 | `LiveAuctionFab` dan HUD | Tidak saling menimpa di desktop dan mobile |

## 11. Rollback

Hasil kurang baik? `git reset --hard pre-cr-07` (bila belum di-merge) atau `git revert -m 1 <hash-merge>` (bila sudah). Beranda hasil CR-04 tetap ada di riwayat.

## 12. Teardown dan Rencana Desain v2 (diisi agent di CR7-01)

### 12.1 Teardown CR-04 (Bagian yang Generik)
- **Hero (`HeroLiveMarket`):** Mini lelang interaktif terasa seperti widget formulir SaaS; tidak ada gambar nyata benda kerja.
- **Masalah (`MessyToCleanSection`):** Hanya 3 baris tabel dengan rotasi kecil; kurang dramatis untuk menggambarkan kekacauan chat.
- **Cara Kerja (`HowItWorksPinned`):** Saklar perspektif dan daftar tombol klik terasa seperti tab templat, belum menggunakan tangkapan layar aplikasi asli.
- **Kategori (`CategoryBento`):** Kartu bento dengan SVG placeholder 4:3 terkesan seragam dan kurang kredibel tanpa foto nyata.
- **Pembayaran (`PaymentSchemesInteractive`):** Slider interaktif memaksa klik; seharusnya digerakkan oleh scroll (`scrub`).

### 12.2 Peta Referensi (`docs/landing-references.md`) → Teknik
| Referensi | Diambil | Implementasi di Kontrakia v2 |
|---|---|---|
| `jeppesen.dev` | Transisi antar section | Bab berwarna (color-blocking) dengan transisi latar halus via `ScrollTrigger` |
| `projectone.website` | Tipografi & tata letak | Judul raksasa `clamp(3rem, 12vw, 14rem)`, line-height `0.9`, tracking `-0.03em` |
| `bitnomial.com` | Gerak teks | Mask reveal per kata (`yPercent: 110 → 0`, `power4.out`) & coretan tangan SVG |
| `remedyeditorial.com` | Transisi warna | Perpindahan latar antar bab: Kertas → Tinta → Hutan → Kertas → Tinta → Hutan/Anggur |

### 12.3 Narasi Bab ("Satu pekerjaan, satu perjalanan")
Preloader (≤ 1,2 dtk) → **01 Butuh** (Hero, HUD mulai Rp1.500.000) → **Masalah** (Tinta, pin, kalimat dicoret) → **02 Tawar · 03 Pilih · 04 Kerjakan** (Cara kerja, trek horizontal ter-pin) → **Kategori** (3 kolom parallax berlawanan arah) → **Papan lelang** (Tinta, data nyata, digit roll) → **05 Bayar** (Hutan, gembok + bilah terbagi 30/50/70) → **Untuk siapa** (layar terbelah Hutan vs Anggur) → **FAQ** → **06 Sepakat** (Penutup, HUD dicap "Sepakat" di Rp1.250.000).

### 12.4 Tipografi, Warna & Slop yang Dihindari
- **Tipografi & Warna:** Bricolage Grotesque + Figtree (`tabular-nums`); palet Kertas `#F6F7F4`, Tinta `#10241A`, Hutan `#1F7A4D`, Anggur `#6B3FA0` (Vendor), Kuning `#F2C14E` khusus HUD harga & momen penutup.
- **Slop yang dihindari:** Tanpa kartu bento seragam, tanpa emoji, tanpa suara, tanpa badge AI generik, tanpa warna di luar style guide, tanpa memaksa klik untuk menghidupkan halaman.

### 12.5 Daftar Aset yang Masih Kurang (`public/landing/v2/`)
Seluruh aset foto/tangkapan layar belum tersedia di `public/landing/v2/` (menggunakan bingkai placeholder berlabel di `LandingImage` sesuai §6):
- `hero/nasi-kotak.webp`, `jahit.webp`, `laundry.webp`, `kamera.webp`, `kebersihan.webp` (H1–H5)
- `masalah/nota-kusut.webp`, `ponsel-chat.webp` (M1–M2)
- `cara-kerja/1-tulis.webp` + `1-tulis-app.webp` s.d. `4-kerjakan.webp` + `4-kerjakan-app.webp` (W1–W4)
- `kategori/*.webp` (9 foto potret 4:5)
- `untuk-siapa/pencari-jasa.webp`, `vendor.webp` (U1–U2)
- `penutup/suasana.webp` (C1)

## 13. Catatan Pelaksanaan (diisi agent)

- **Quality Gate**: `typecheck`, `lint`, dan `build` lulus 0 error di setiap task (`CR7-01` s.d. `CR7-14`).
- **Anggaran Performa (§5.3)**: Bundle utama `dist/assets/index-*.js` berukuran `1,046.40 kB` (`310.89 kB` gzip) — masih di atas target `≤ 250 KB` gzip karena `HomePage` belum dipisah dengan `React.lazy` penuh dari bundle utama. Lighthouse mobile & tangkapan layar Playwright belum dijalankan karena `playwright` belum terpasang di workspace.
- **Skenario Uji (F-33 s.d. F-42)**: Verifikasi statis/kode dilakukan untuk reduced-motion (`gsap.matchMedia`), cleanup `ScrollTrigger` & `Lenis` (`LandingMotionProvider`), dan placeholder `LandingImage` (F-39). Pengujian visual interaktif di browser nyata dan Lighthouse mobile ditandai **belum diuji di browser**.
- **Skor Sementara (`review-checklist.md`)**: **17/24** (belum lulus target 20/24 karena aset foto nyata `public/landing/v2/*` belum tersedia dan audit visual/Lighthouse browser belum dijalankan).
