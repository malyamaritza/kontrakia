# CR-04 — Landing Page Interaktif & Beranimasi

> **Catatan:** Sebagian tampilan/interaksi beranda pada CR-04 digantikan oleh **CR-07** (*Scroll Storytelling*). Data (`GET /jobs`, `GET /categories`) dan `LiveAuctionFab` tetap dipertahankan.

- **Status:** DONE
- **Catatan:** bagian tampilan dan interaksi beranda digantikan sebagian oleh CR-07. Data, FAB, dan hook non-visual tetap dipakai.
- **Dibuat:** 2026-11-25
- **Branch:** `cr/04-landing-interactive` · **Tag rollback:** `pre-cr-04`
- **Jenis:** tampilan + interaksi (frontend; satu usulan field kecil ke backend)
- **Wajib membaca dulu:** `.claude/skills/design-craft/SKILL.md` dan `docs/landing-assets-guide.md`
- **Urutan:** kerjakan **setelah** CR-02 (slider DP), CR-01 (nama & logo), dan idealnya CR-05 (warna peran). Jika CR-05 belum ada, pakai token peran sementara dan catat.
- **Dua fase (dua sesi):** Fase A = CR4-01–CR4-09. Fase B = CR4-10–CR4-16. Berhenti dan lapor di akhir tiap fase.

## 1. Tujuan

Beranda menjadi pengalaman yang **hidup**: tiap bagian punya ide visual dan gerak sendiri, bisa dicoba pengunjung, dan membawa mereka ke daftar lelang. Bukan sekadar gambar simulasi.

## 2. Perubahan Aturan Desain (menimpa `design.md`)

`design.md` awalnya membatasi animasi (§3.4, §10, §11). Permintaan pemilik proyek: animasi dan interaksi **di setiap bagian saat di-scroll**. Aturan baru **khusus beranda**:

| Aturan lama | Aturan baru (beranda) |
|---|---|
| Satu urutan animasi hero saja | Tiap bagian punya koreografi **berbeda dan bermakna** (tabel §4) |
| Tanpa animasi masuk per bagian | Animasi masuk diperbolehkan **asal berbeda per bagian dan punya alasan** (bukan fade-up seragam di semuanya) |
| Tanpa efek di setiap kartu | Efek hanya pada elemen yang membawa makna (harga turun, kartu dibagikan, kunci terbuka, bilah terbagi) |
| — | Wajib: `prefers-reduced-motion` menampilkan keadaan akhir tanpa gerak; animasi berulang bisa dijeda; hanya animasi `transform`/`opacity`/`clip-path`/stroke SVG |

Area dashboard **tetap** tenang (aturan lama berlaku).

Perbarui `design.md` §3.4, §7.1 (tulis ulang), §10, §11 pada CR4-02.

## 3. Prinsip Gerak & Teknis

- Pemicu: `IntersectionObserver` (`useInView`, sekali per elemen); gerak terhubung scroll memakai `useScrollProgress` (rAF, pasif).
- Durasi 400–800ms; easing `cubic-bezier(.2,.7,.2,1)`; stagger ≤ 80ms; token gerak di `index.css`.
- Animasi berulang (ambient) **berhenti** saat di luar layar dan saat tab tersembunyi; tombol **"Jeda animasi"** di hero (WCAG 2.2.2).
- Tanpa library animasi baru. Bila benar-benar perlu, boleh **satu**: `motion`; catat di `progress.md` → Keputusan Teknis beserta alasannya.
- Bagian berat di-`React.lazy`; gambar: `loading="lazy"`, `decoding="async"`, atribut `width`/`height` (cegah CLS), format `webp`.
- Target: CLS < 0.1; skor performa Lighthouse mobile ≥ 80 (usahakan); tidak ada scroll horizontal body di 360px.

## 4. Spesifikasi per Bagian

| # | Bagian | Ide | Interaksi | Koreografi scroll | Reduced-motion |
|---|---|---|---|---|---|
| 0 | Navbar | Mengecil saat scroll, sorot bagian aktif (scrollspy), garis progres scroll tipis di atas | Klik tautan = scroll halus | Tinggi 64→52px | Tanpa transisi |
| 1 | **Hero** | **"Pasar jasa hidup"**: ilustrasi SVG berlapis (kios/meja pasar, label harga besar menggantung, 3–4 tokoh vendor tanpa wajah dengan benda khas) | Chip kategori (Katering, Jahit, Laundry, Desain, Kebersihan) mengganti adegan + contoh pekerjaan. **Mini lelang yang bisa dicoba**: geser/ketik tawaran di bawah harga saat ini, label harga ikut turun, muncul "Anda jadi yang terendah". Miring halus mengikuti kursor (desktop) | Muat: judul masuk per baris, label harga berayun sekali; ambient: tawaran vendor datang tiap ±3 dtk sampai pengguna berinteraksi | Adegan statis, demo tetap bisa dicoba |
| 2 | **Pernah begini?** | Percakapan chat berantakan (gelembung miring, tumpang tindih) → **tertata** menjadi satu tabel perbandingan rapi | Hover/tap gelembung menyorot keluhan | Terhubung scroll: posisi/rotasi gelembung menyatu ke baris tabel | Tampil langsung tertata |
| 3 | **Cara kerja** | Bagian **pinned**: kiri daftar langkah, kanan panel visual per langkah | **Saklar perspektif** "Saya Pencari Jasa / Saya Vendor" (aksen hijau / anggur), klik langkah untuk melompat | Scroll memajukan langkah; garis progres terisi; panel visual berganti (formulir terisi → harga-harga turun → cap kontrak → centang pembayaran) | Langkah tampil berurutan tanpa pin |
| 4 | **Kategori jasa** | **Bento** tidak seragam (kartu Makanan & Katering besar, lainnya bervariasi) dengan **ikon unik per kategori** + **gambar pembeda** | Hover/tap membuka panel: "N pekerjaan dibuka, mulai Rp…" + contoh judul + tautan | Kartu "dibagikan" satu per satu dari tumpukan (clip-path + translasi), urut grid | Tampil langsung |
| 5 | **Pekerjaan dibuka** | **Papan lelang**: bagian gelap (Tinta), 3 pekerjaan terbaru sebagai baris papan; harga terendah memakai angka **membalik** (flip) saat berubah; hitung mundur berjalan; titik "sedang berlangsung" berdenyut | Klik baris = detail; polling 15 dtk | Baris papan membalik masuk berurutan | Angka berganti tanpa flip |
| 6 | **Tombol melayang** | `LiveAuctionFab` (§5) | Buka panel 3 lelang terbaru | Muncul setelah lewat 60% hero atau 4 dtk | Tanpa denyut |
| 7 | **Skema pembayaran** | **Dua kartu yang sengaja berbeda** (§6) | Kartu B: slider persentase DP | Kartu A: gembok terbuka; Kartu B: bilah terbagi mengisi | Keadaan akhir |
| 8 | **Untuk siapa** | Dua panel horizontal yang **melebar saat di-hover/tap**: Pencari Jasa (hijau) vs Vendor (anggur) — memperkenalkan warna peran dashboard | Hover/tap/fokus melebarkan panel; mobile: tab | Panel terbelah dari tengah saat masuk | Tab statis |
| 9 | **FAQ** | Akordeon dengan tinggi halus, jawaban berisi contoh nyata | Buka/tutup, hanya satu terbuka | Daftar masuk berurutan | Tanpa transisi |
| 10 | **CTA + footer** | Pita ikon kategori bergulir pelan; wordmark raksasa bergeser paralaks halus | Jeda saat hover | Wordmark naik perlahan | Statis |

## 5. Tombol Melayang `LiveAuctionFab`

**Tujuan:** menarik pengunjung membuka daftar lelang yang sedang berlangsung.

- **Tampil:** hanya di `/`; muncul setelah pengguna melewati 60% hero **atau** 4 detik. **Disembunyikan** untuk Pencari Jasa login, saat bagian CTA/footer terlihat, dan bila tidak ada lelang terbuka.
- **Posisi:** kanan-bawah (desktop); mobile: tengah-bawah dengan `bottom: calc(16px + env(safe-area-inset-bottom))`. Tidak menutup konten penting.
- **Tampilan:** pil dengan titik berdenyut, teks "Lelang dibuka sekarang", angka total lelang terbuka. Cincin perhatian berdenyut **maksimal 3 kali** lalu berhenti.
- **Panel (klik):** popover 360px (desktop) / bottom sheet (mobile) berisi **3 lelang terbaru** dari `GET /jobs?status=open&sort=-created_at&per_page=3`: ikon kategori, judul, "Terendah Rp…", hitung mundur, tautan "Tawar" ke `/jobs/:id`; di bawahnya "Lihat semua lelang" ke `/jobs`. Data diperbarui tiap 30 dtk.
- **Perilaku:** ESC/klik di luar menutup; tombol tutup (X) menyembunyikan FAB selama sesi halaman (status di memori saja, tanpa menyimpan ke storage); fokus terkunci di panel; `aria-expanded`, `aria-controls`.
- **State:** skeleton 3 baris saat memuat; gagal → sembunyikan FAB (jangan tampilkan error ke pengunjung).
- **Teks sesuai peran:** tamu "Lihat lelang yang dibuka", Vendor "Tawar sekarang".

## 6. Skema Pembayaran: Dua Kartu yang Sengaja Berbeda

| | Kartu A: Bayar setelah selesai | Kartu B: DP + pelunasan |
|---|---|---|
| Karakter | Tenang, terang, horizontal rendah | Padat, gelap/hijau penuh, lebih tinggi, interaktif |
| Metafora | **Gembok**: dana baru "terbuka" saat pekerjaan diterima | **Bilah terbagi**: dua tahap dengan titik cek |
| Visual | Garis waktu panjang dengan satu titik akhir; gembok tertutup → terbuka saat masuk layar | Bilah satu garis yang terbelah menjadi DP dan pelunasan |
| Interaksi | Pilih contoh nilai (Rp500 rb / 1 jt / 2,5 jt) | **Slider persentase DP** (`MIN_DP_PERCENT`–`MAX_DP_PERCENT` dari CR-02) + pilih contoh nilai; angka DP dan pelunasan berubah langsung dengan hitung naik (`floor`, jumlah selalu = total) |
| Teks | "Tanpa uang muka. Anda membayar setelah hasil diterima." | "Anda yang menentukan besar DP. Sisanya dibayar setelah hasil diterima." |
| Catatan bersama | "Pembayaran dilakukan langsung antara Anda dan vendor. Aplikasi hanya mencatat bukti dan konfirmasinya." |

## 7. Data

- Hero/papan/FAB memakai `GET /jobs` yang sudah ada.
- **Kategori:** butuh jumlah pekerjaan dibuka dan harga terendah per kategori. **[USULAN Q-30]** `GET /categories` menambah `open_jobs_count: number` dan `lowest_current_amount: number | null` (opsional). Jika belum ada, kartu menyembunyikan angkanya.
- Mock mengikuti usulan ini.

## 8. Aset

Lihat `docs/landing-assets-guide.md`: gaya ilustrasi, prompt gambar 9 kategori, spesifikasi ikon, nama file di `public/landing/`. Jika gambar belum tersedia, agent membuat **ilustrasi SVG sederhana** pengganti (bukan gradien/blob generik) dan menandai CR4-05 sebagian `DEFERRED`.

## 9. Dokumen yang Harus Diperbarui (CR4-02)

| File | Bagian |
|---|---|
| `docs/design.md` | §3.4 Gerak, §7.1 (tulis ulang sesuai §4 CR ini), §10 checklist, §11 larangan, tambah §14 *Beranda interaktif* |
| `docs/pages-and-routes.md` | §3.3 Beranda |
| `docs/api-contract.md` | §3.2 `Category` + `open_jobs_count`, `lowest_current_amount` |
| `docs/testing.md` | F-24 s.d. F-31 (§11) |
| `docs/backend-sync.md` | Q-30 |
| `AGENTS.md` | §5 WAJIB: "Pekerjaan visual wajib mengikuti `.claude/skills/design-craft/SKILL.md`" |

## 10. Task (tracking)

### Fase A
| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR4-01 | **Analisis dampak + Rencana Desain** (sesuai skill: ide khas tiap bagian, palet, tipografi, daftar *slop* yang dihindari). Isi §12 | Rencana tertulis sebelum kode | DONE |
| CR4-02 | Perbarui dokumen §9 | Konsisten | DONE |
| CR4-03 | Infrastruktur gerak: `useInView`, `useScrollProgress`, `useReducedMotion`, `useCountUp`, token gerak CSS, `LandingSection`, garis progres scroll, scrollspy navbar | Dipakai semua bagian | DONE |
| CR4-04 | Set **ikon unik 9 kategori** (SVG duotone, grid 48px, goresan konsisten) + ikon pendukung (gembok, bilah terbagi, jam, lonceng) di `components/icons/` | Sembilan ikon berbeda bentuk, satu keluarga gaya | DONE |
| CR4-05 | Aset gambar kategori dari `public/landing/categories/` + komponen `CategoryImage` (lazy, rasio tetap); SVG pengganti bila belum ada | Tanpa CLS | DONE (SVG pengganti) |
| CR4-06 | **Hero**: ilustrasi berlapis + chip kategori + mini lelang interaktif + ambient + tombol jeda | Bisa dicoba; berhenti di luar layar | DONE |
| CR4-07 | **Pernah begini?**: morph berantakan → tertata (terhubung scroll) | Sesuai §4 | DONE |
| CR4-08 | **Cara kerja** pinned + saklar perspektif + panel visual per langkah; mobile = swipe + titik | Dua perspektif × 4 langkah | DONE |
| CR4-09 | **Kategori bento** + panel hover/tap (data `open_jobs_count`) ; **berhenti dan lapor Fase A** | Sesuai §4 | DONE |

### Fase B
| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR4-10 | **Papan lelang** (3 pekerjaan terbaru, flip angka, hitung mundur, polling 15 dtk) | Sesuai §4 baris 5 | DONE |
| CR4-11 | `LiveAuctionFab` + panel | Sesuai §5 | DONE |
| CR4-12 | **Skema pembayaran**: dua kartu berbeda + slider DP | Sesuai §6; jumlah = total | DONE |
| CR4-13 | **Untuk siapa**: panel melebar, warna peran | Hover/fokus/tap bekerja | DONE |
| CR4-14 | FAQ akordeon halus, CTA, pita kategori, footer paralaks | Sesuai §4 baris 9–10 | DONE |
| CR4-15 | Audit: reduced-motion, a11y (fokus, `aria`, jeda animasi), performa (CLS, Lighthouse mobile), responsif 360/768/1280 | Checklist §11 | DONE |
| CR4-16 | **Tinjau slop** memakai `references/review-checklist.md` (skor ≥ 20/24, tidak ada nilai 0 pada a11y/performa), changelog, `progress.md` §7; **berhenti** dan lapor | Tabel skor terisi | DONE |

## 11. Skenario Uji

| ID | Skenario | Hasil |
|---|---|---|
| F-24 | Mini lelang di hero: ketik tawaran lebih tinggi / lebih rendah | Lebih tinggi ditolak dengan alasan; lebih rendah menurunkan label harga |
| F-25 | Scroll beranda dari atas ke bawah | Tiap bagian punya gerak berbeda; tidak ada lonjakan tata letak |
| F-26 | Reduced-motion aktif | Semua bagian tampil dalam keadaan akhir; tidak ada gerak; semua fungsi tetap ada |
| F-27 | Tombol "Jeda animasi" | Ambient berhenti; demo tetap bisa dipakai |
| F-28 | FAB: buka panel | 3 lelang terbaru + tautan benar; ESC menutup; fokus kembali ke FAB |
| F-29 | FAB sebagai Pencari Jasa / saat footer terlihat / tanpa lelang | Tersembunyi |
| F-30 | Slider DP pada kartu B (10 → 90, total ganjil) | DP + pelunasan selalu = total; nilai batas sesuai konstanta |
| F-31 | Layar 360px | Tanpa scroll horizontal; cara kerja berubah jadi swipe; bento berubah jadi carousel |
| F-32 | Lighthouse mobile | CLS < 0.1; performa dicatat (target ≥ 80) |

## 12. Rencana Desain (diisi agent di CR4-01)

1. **Ide khas tiap bagian:**
   - **Navbar:** Mengecil halus (64px → 52px), scrollspy bagian aktif, garis progres scroll tipis di atas.
   - **Hero ("Pasar jasa hidup"):** Ilustrasi SVG berlapis (kios pasar, label harga menggantung, 3 figur benda kerja) + chip kategori (Katering, Jahit, Laundry, Desain, Kebersihan) + **mini lelang interaktif** (ketik/geser tawaran di bawah harga saat ini → label harga turun real-time) + tombol "Jeda animasi" (WCAG 2.2.2).
   - **Pernah begini?:** Gelembung chat berantakan (miring/tumpang tindih) yang menyatu menjadi tabel perbandingan rapi saat di-scroll.
   - **Cara kerja:** Bagian pinned (kiri daftar langkah, kanan panel visual per langkah) + **saklar perspektif** ("Saya Pencari Jasa" aksen Hutan vs "Saya Vendor" aksen Anggur); mobile menjadi swipe + indikator titik.
   - **Kategori bento:** Grid bento asimetris (Makanan & Katering besar, lainnya bervariasi) dengan **9 ikon SVG duotone unik** + `CategoryImage` + panel hover/tap menampilkan jumlah pekerjaan dibuka & harga terendah.
2. **Momen berani:** Mini lelang interaktif di Hero (pengunjung langsung merasakan sensasi menawar harga turun) dan saklar perspektif Pencari Jasa vs Vendor di Cara Kerja.
3. **Palet & tipografi:** Kertas `#F6F7F4`, Tinta `#10241A`, Hutan `#1F7A4D`, Label `#F2C14E` khusus harga terendah, Anggur `#6B3FA0` khusus perspektif Vendor. Font Bricolage Grotesque (judul & angka `tabular-nums`) + Figtree (isi).
4. **Koreografi gerak:** `IntersectionObserver` (`useInView`, sekali) + `useScrollProgress` (rAF pasif). Setiap bagian punya gerak bermakna (bukan fade-up seragam). Semua gerak menghormati `prefers-reduced-motion` dan ambient berhenti saat di luar layar / dijeda.
5. **Daftar slop yang dihindari:** Tanpa gradien ungu-biru/aurora, tanpa 3 kartu fitur identik, tanpa emoji/✨, tanpa glassmorphism, tanpa angka statistik palsu, tanpa efek angkat+bayangan seragam di setiap kartu.

## 13. Hasil Analisis Dampak & Catatan (diisi agent)

Daftar file terdampak (Fase A):
- `src/index.css` (token gerak CSS)
- `src/hooks/useInView.ts`, `src/hooks/useScrollProgress.ts`, `src/hooks/useReducedMotion.ts`, `src/hooks/useCountUp.ts` *(baru)*
- `src/components/shared/LandingSection.tsx`, `src/components/layout/Navbar.tsx` (scrollspy, progress bar, shrink)
- `src/components/icons/CategoryIcons.tsx` *(baru: 9 ikon kategori duotone + ikon pendukung)*
- `src/components/shared/CategoryImage.tsx` *(baru: SVG editorial pengganti 4:3 tanpa CLS)*
- `src/features/landing/*` *(baru: HeroLiveMarket, MessyToCleanSection, HowItWorksPinned, CategoryBento)*
- `src/pages/public/HomePage.tsx`
- `src/types/api.ts`, `src/mocks/handlers/jobs.ts` / `categories` (`open_jobs_count`, `lowest_current_amount`)
### Tinjau Desain (`references/review-checklist.md`)

| # | Kriteria | Skor | Bukti / Perbaikan |
|---|---|---|---|
| 1 | Tes tukar | 2 | Mini lelang Hero, Papan Lelang, dan Slider DP khas Kontrakia |
| 2 | Hierarki | 2 | Satu elemen dominan per layar; PriceTag & CTA jelas |
| 3 | Momen berani tunggal | 2 | Mini lelang interaktif di Hero + Saklar perspektif di Cara Kerja |
| 4 | Palet & token | 2 | Token Kertas/Tinta/Hutan/Anggur; `#F2C14E` khusus harga terendah |
| 5 | Tipografi | 2 | Bricolage Grotesque + Figtree; angka uang `tabular-nums` |
| 6 | Tata letak & ritme | 2 | Variasi bento, papan gelap Tinta, dua kartu pembayaran berbeda |
| 7 | Ilustrasi, gambar & ikon | 1 | 9 ikon SVG duotone unik ada; aset `.webp` kategori masih memakai SVG pengganti |
| 8 | Gerak bermakna | 2 | Koreografi berbeda per bagian (`MessyToClean`, `HowItWorksPinned`, `LiveAuctionBoard`) |
| 9 | Interaksi | 2 | Mini lelang, saklar perspektif, slider DP, FAB popover berfungsi penuh |
| 10 | Copy & data realistis | 2 | Copy Bahasa Indonesia sehari-hari dan nominal Rupiah wajar |
| 11 ★ | Aksesibilitas | 2 | `prefers-reduced-motion`, tombol Jeda animasi, `aria-expanded`/`aria-controls`, ESC tutup FAB |
| 12 ★ | Performa & responsif | 1 | Tanpa scroll horizontal 360px, `aspect-[4/3]` cegah CLS; bundle JS perlu code-splitting lanjutan |

**Total: 22 / 24** — Keputusan: **LULUS** (≥ 20/24, tanpa nilai 0 pada kriteria ★).
