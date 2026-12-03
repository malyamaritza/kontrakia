# design.md — Sistem Desain Frontend

Referensi gaya: <https://www.projectone.website/> (situs studio desain untuk usaha kecil).
Dokumen ini adalah **satu-satunya acuan tampilan**. Perilaku & alur tetap mengikuti `business-rules.md`.

## 1. Referensi: apa yang diambil, apa yang tidak

### Yang dibaca dari halaman referensi (struktur & pola)
| Pola di referensi | Dipakai di proyek ini sebagai |
|---|---|
| Navbar tetap di atas: logo + 4 tautan anchor + tombol CTA | `Navbar` publik: logo, Cara kerja / Kategori / Pekerjaan / FAQ, tombol Masuk & Daftar |
| Hero: headline besar + 1 kalimat penjelas + 1 CTA + lencana jaminan | Hero beranda: headline + penjelas + 2 CTA + 3 lencana singkat |
| Bagian "Sound familiar?" berisi keluhan pelanggan | "Pernah begini?" — keluhan mencari jasa (lihat §7.1) |
| Proses 3 langkah bernomor (Sign up / We design / Go live) | "Cara kerja" 3 langkah (ini memang urutan, penomoran sah dipakai) |
| Satu kartu harga besar + add-on | **Dua kartu skema pembayaran** (Pelunasan 100% / DP dengan persentase bebas) |
| Tabel perbandingan, kolom sendiri disorot | "Cara lama vs lewat lelang" (opsional) |
| Angka-angka pencapaian | Fakta nyata saja (9 kategori, 2 skema pembayaran) — **jangan mengarang statistik** |
| Akordeon FAQ | `Accordion` FAQ |
| Footer besar dengan wordmark raksasa | `Footer` dengan wordmark `APP_NAME` besar |
| Nada bahasa: pendek, percaya diri, bebas jargon | Panduan copywriting §9 |

### Yang TIDAK dibaca (jujur)
Pengambilan halaman hanya memuat **teks & struktur**, bukan CSS. Maka **kode warna hex, nama font, dan ukuran persis situs referensi tidak diketahui**. Token di §3 adalah **usulan yang dirancang untuk kebutuhan lelang**, terinspirasi dari nuansa referensi (bersih, ramah, banyak ruang napas, bentuk membulat), bukan salinan.

> Ingin lebih mirip? Ganti nilai di §3 (cukup file `src/index.css`) — semua komponen memakai token, jadi tampilan ikut berubah tanpa mengedit komponen.

Jangan menyalin gambar, teks, logo, atau mockup milik situs referensi.

## 2. Arah Desain

**Subjek:** pasar jasa sehari-hari (katering, jahit, laundry, desain, cetak). **Audiens:** warga biasa dan pemilik usaha kecil, banyak memakai ponsel, tidak paham istilah pengadaan. **Tugas utama halaman:** membuat orang paham dalam 5 detik bahwa *vendor saling menawar harga makin murah* — lalu membantu mereka menawar atau memilih dengan tenang.

**Konsep:** *label harga*. Lelang ini soal harga yang turun, jadi satu elemen khas — **PriceTag** (kartu seperti label/tiket harga dengan garis putus-putus) — menjadi satu-satunya "momen berani" di seluruh aplikasi. Sisanya sengaja tenang: bidang terang, garis tipis, tipografi jelas.

**Prinsip:**
1. **Harga adalah bintangnya.** Angka uang memakai font tampilan, `tabular-nums`, paling besar di halaman lelang.
2. **Satu hal mencolok per layar.** Warna `signal` (kuning label) hanya untuk harga terendah/penanda lelang. Jangan dipakai dekorasi.
3. **Tenang dan terbaca.** Kartu dan garis hanya bila mengelompokkan informasi; bukan memotong semuanya jadi kotak identik.
4. **Status selalu jelas.** Pengguna selalu tahu: status apa, giliran siapa, langkah berikutnya apa.
5. **Mobile dulu.** Alur bid dan pembayaran harus nyaman di layar 360px.

## 3. Design Tokens

### 3.1 Warna (6 warna dasar + turunan)

| Nama | Hex | Peran |
|---|---|---|
| Kertas | `#F6F7F4` | Latar halaman |
| Putih | `#FFFFFF` | Permukaan kartu, input |
| Tinta | `#10241A` | Teks utama (hitam kehijauan), footer |
| Hutan | `#1F7A4D` | Warna merek: tombol utama, tautan, fokus |
| Label | `#F2C14E` | **Signal**: PriceTag, penanda harga terendah |
| Garis | `#DDE3DC` | Border, pemisah |

Turunan: `ink-soft #4F5F56` (teks sekunder), `brand-50 #E7F3EC`, `brand-100 #CFE7D8`, `brand-700 #166039`, `signal-soft #FFF3D1`.

Semantik (latar lembut + teks kuat, rasio kontras ≥ 4.5:1):

| Tone | Latar | Teks |
|---|---|---|
| success | `#DDF3E4` | `#14532D` |
| warning | `#FFF3D1` | `#7A4B00` |
| danger | `#FDE8E6` | `#A3211A` |
| info | `#E6EEFB` | `#1E4A94` |
| neutral | `#EBEEEA` | `#4F5F56` |
| brand | `#E7F3EC` | `#166039` |

### 3.2 Tipografi

| Peran | Font | Catatan |
|---|---|---|
| Tampilan (judul, angka harga) | **Bricolage Grotesque** (variabel) | Berkarakter tapi tetap ramah; bobot 600–700 |
| Isi & UI | **Figtree** (variabel) | Bulat, terbaca di layar kecil; bobot 400/500/600 |

Skala (mobile → desktop):

| Token | Ukuran / tinggi baris | Dipakai untuk |
|---|---|---|
| `display` | 36/40 → 60/64, bobot 700, tracking −0.02em | Hero beranda saja |
| `h1` | 28/34 → 40/46 | Judul halaman |
| `h2` | 22/28 → 30/36 | Judul bagian |
| `h3` | 18/26 | Judul kartu |
| `body` | 16/26 | Teks isi |
| `small` | 14/22 | Teks sekunder, tabel |
| `caption` | 12/18 | Keterangan kecil |
| `price-xl` | 40/44 → 56/60, Bricolage, `tabular-nums` | Harga terendah di PriceTag |

Aturan: label & judul **sentence case** (tanpa HURUF KAPITAL SEMUA); panjang baris teks ≤ 65 karakter (`max-w-prose`); angka uang selalu `tabular-nums`.

### 3.3 Bentuk, jarak, bayangan

- **Hierarki radius** (jangan satu radius untuk semuanya): `chip 8px` (badge kecil, baris tabel) · `field 12px` (input, select, tombol segi) · `card 20px` (kartu, panel) · `hero 32px` (blok hero/CTA besar) · `pill` (tombol, badge, countdown).
- Spasi kelipatan 4px; jarak antar bagian halaman 64–96px (desktop), 40–56px (mobile).
- Container maks **1200px**, padding samping 20px (mobile) / 32px (desktop).
- Bayangan: **tidak ada** untuk kartu biasa (cukup border `line`). Satu bayangan "melayang" hanya untuk modal/dropdown: `0 12px 32px rgb(16 36 26 / 0.16)`.

### 3.4 Gerak
- Durasi 150–200ms, easing `ease-out`, **hanya** untuk respons aksi (buka dialog, expand akordeon, toast, tombol ditekan).
- **Satu** urutan animasi saat beranda dimuat (hero, lihat §7.1). Selebihnya tanpa animasi masuk per bagian, tanpa efek angkat pada setiap kartu.
- Hormati `prefers-reduced-motion` (matikan animasi hero).

### 3.5 Implementasi token (`src/index.css`, Tailwind v4)

```css
@import "tailwindcss";
@import "@fontsource-variable/bricolage-grotesque";
@import "@fontsource-variable/figtree";

@theme {
  --font-sans: "Figtree Variable", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Bricolage Grotesque Variable", "Figtree Variable", ui-sans-serif, system-ui, sans-serif;

  --color-paper: #F6F7F4;
  --color-surface: #FFFFFF;
  --color-ink: #10241A;
  --color-ink-soft: #4F5F56;
  --color-line: #DDE3DC;

  --color-brand-50: #E7F3EC;
  --color-brand-100: #CFE7D8;
  --color-brand-600: #1F7A4D;
  --color-brand-700: #166039;

  --color-signal: #F2C14E;
  --color-signal-soft: #FFF3D1;

  --color-success-bg: #DDF3E4;  --color-success-fg: #14532D;
  --color-warning-bg: #FFF3D1;  --color-warning-fg: #7A4B00;
  --color-danger-bg:  #FDE8E6;  --color-danger-fg:  #A3211A;
  --color-info-bg:    #E6EEFB;  --color-info-fg:    #1E4A94;
  --color-neutral-bg: #EBEEEA;  --color-neutral-fg: #4F5F56;

  --radius-chip: 0.5rem;
  --radius-field: 0.75rem;
  --radius-card: 1.25rem;
  --radius-hero: 2rem;

  --shadow-float: 0 12px 32px rgb(16 36 26 / 0.16);
}

html { background: var(--color-paper); color: var(--color-ink); font-family: var(--font-sans); }
.tabular { font-variant-numeric: tabular-nums; }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
```

`APP_NAME` (nama produk) adalah **Kontrakia** di `config/constants.ts`.

## 4. Layout

- **Publik** (`PublicLayout`): Navbar sticky (tinggi 64px, latar `paper` 90% + blur) → konten → Footer.
- **Dashboard** (`DashboardLayout`): sidebar kiri 264px (desktop) + topbar 64px; di mobile sidebar menjadi **drawer** dari kiri yang dibuka tombol menu.
- Grid: 12 kolom desktop, 4 kolom mobile; kartu daftar pekerjaan 3 kolom (≥1024px), 2 (≥640px), 1 (mobile).
- Alignment: konten **rata kiri**. Hanya hero CTA penutup dan empty state yang boleh rata tengah.

## 5. Komponen (spesifikasi)

| Komponen | Spesifikasi |
|---|---|
| **Button** | Pill, tinggi `sm 36 / md 44 / lg 52`. Varian: `primary` (latar `brand-600`, teks putih, hover `brand-700`), `secondary` (putih + border `ink/20`), `ghost`, `danger`. State: fokus ring 2px `brand-600` offset 2px; `disabled` 50% + `cursor-not-allowed`; `loading` = spinner + teks tetap. Label berupa kata kerja ("Ajukan penawaran"), **tanpa tanda panah di akhir**. |
| **Input / Textarea / Select** | Tinggi 44px, radius `field`, border `line`, latar putih; fokus: border `brand-600` + ring `brand-100`; error: border `danger-fg` + pesan di bawah (teks `danger-fg`, ikon). Label di atas, 14px bobot 600. Bantuan (hint) di bawah, `ink-soft`. |
| **MoneyInput** | Awalan "Rp" di dalam field, angka berpemisah titik saat diketik, `inputMode="numeric"`, nilai form integer. |
| **Card** | Putih, border `line`, radius `card`, padding 20–24px. Kartu yang bisa diklik: border berubah ke `brand-600` saat hover/fokus (tanpa efek angkat). |
| **Badge / StatusBadge** | Pill, 12px bobot 600, padding 4×10px, latar lembut + teks kuat sesuai tone (`business-rules.md` §2). Titik 6px di kiri opsional. |
| **Tabs** | Garis bawah 2px `brand-600` pada tab aktif; teks `ink-soft` → `ink`. Dipakai untuk filter status daftar. |
| **Table** | Wrapper radius `field` border `line`; header latar `paper`, 14px bobot 600; baris dipisah garis `line`. **Mobile (<768px): tiap baris menjadi kartu bertumpuk.** |
| **Pagination** | Tombol Sebelumnya/Berikutnya + "Halaman 2 dari 5". |
| **Modal / Dialog** | Overlay `ink/40`, panel putih radius `card`, bayangan `float`, lebar maks 480px (aksi) / 640px (form). Mobile: tampil sebagai panel dari bawah. Fokus terkunci, ESC menutup. |
| **ReasonDialog** | Dialog dengan textarea alasan (wajib, min. 10 karakter), tombol "Batal" + tombol aksi (danger bila destruktif). Dipakai: batalkan pekerjaan, minta perbaikan, tolak pembayaran, lewati bid termurah. |
| **ConfirmDialog** | Pertanyaan singkat + dua tombol. Dipakai: terima hasil, konfirmasi pembayaran. |
| **TypedConfirmDialog** | Dialog konfirmasi dengan ringkasan + ketik kalimat persetujuan (paste diblokir). Dipakai: terima vendor (award), setujui kontrak. |
| **FileUpload** | Area putus-putus radius `field`; tampilkan tipe & batas ("PDF, JPG, PNG — maks 5 MB"); setelah dipilih tampilkan nama file + ukuran + tombol hapus; error validasi di bawah. |
| **Toast (sonner)** | Pojok kanan atas (desktop) / atas tengah (mobile). Sukses & error. Tidak menutup otomatis untuk error 5 detik+. |
| **Accordion** | Satu pertanyaan per baris, ikon plus/minus, garis `line`. |
| **EmptyState** | Ikon lucide 32px di lingkaran `brand-50`, judul, satu kalimat arahan, tombol aksi. |
| **ErrorState** | Ikon peringatan, apa yang terjadi, tombol "Muat ulang". |
| **Skeleton** | Blok `neutral-bg` berdenyut halus (dimatikan saat reduced-motion). |
| **Countdown** | Pill dengan ikon jam + "2 hari 3 jam" / "00:12:45" (di bawah 1 jam tampilkan detik). Warna: ≥1 jam `brand`, <1 jam `warning`, <10 menit `danger`, selesai "Lelang ditutup" `neutral`. |
| **ContractStepper** | Garis horizontal (vertikal di mobile) berisi tahap: Persetujuan → Dikerjakan → Diterima → Pembayaran → Selesai; tahap saat ini diberi penanda `brand-600`, tahap lewat tercentang. Ini urutan sungguhan sehingga boleh bernomor. |
| **ModuleTile** | Ubin ikon berwarna lembut per modul (Pasir, Teluk, Karat, Kabut) untuk menu, header halaman, judul seksi, dan baris daftar (CR-08). |
| **UrgencyChip** | Kapsul berbobot (`calm` teks biasa → `soon` garis tipis → `today` isi oranye → `critical` isi merah) + waktu nyata. |
| **ImportanceMark** | Ikon jenis kepentingan (`money`, `commitment`, `progress`, `info`) + penanda aksen halus (tanpa outline tebal). |
| **SectionHeader** | Ubin modul + judul seksi + penjelasan satu kalimat + tautan "Lihat semua". |
| **Legend** | Popover "Arti warna dan ikon" memuat kamus 5 saluran visual CR-08. |
| **PipelineRail** | Jalur tahap pekerjaan Pencari Jasa (Draft → Lelang → Evaluasi → Kontrak → Selesai) berhitungan dan dapat diklik. |
| **PriceGapBar** | Batang selisih tawaran Vendor terhadap harga terendah saat ini. |
| **RichRow** | Baris daftar kaya (64–72px) berisi ubin modul, judul, meta satu baris, pil status, kapsul urgensi, dan aksi utama (kartu 2 baris di mobile). |
| **SummaryPanel** | Kolom kanan lengket di halaman detail berisi nilai, pihak, tenggat, dan aksi utama. |
| **StickyActionBar** | Bilah aksi lengket di bagian bawah layar mobile agar aksi utama tetap terjangkau. |
| **BottomTabBar** | Bar tab bawah mobile (4 tujuan utama + "Lainnya" dengan badge). |

## 6. PriceTag — elemen khas

Kartu label harga, dipakai di **Detail pekerjaan** (panel utama), **Evaluasi bid** (bid terendah), dan **ringkasan kontrak**.

```
┌──────────────────────────────────────┐
│ Harga terendah saat ini              │   latar: signal (#F2C14E), teks ink
│ Rp1.250.000                          │   price-xl, tabular-nums
│ dari 7 penawaran                     │
├ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┤   garis putus-putus ink/30
│ ⏱ 2 hari 3 jam    Batas atas Rp1,5jt │   countdown + info budget_max
└──────────────────────────────────────┘
```

- Radius `card`. **Takik setengah lingkaran** di kiri-kanan garis putus-putus (opsional; jika sulit, cukup garis putus-putus saja).
- Bila belum ada bid: judul "Belum ada penawaran", angka diganti `budget_max` ("Batas atas Rp1.500.000") atau "Jadilah penawar pertama".
- Versi kecil di `JobCard`: tulisan "Terendah" + angka dalam `chip` bergaris `signal`, bukan blok kuning penuh.
- Elemen ini **tidak** boleh dipakai untuk hal selain harga.

## 7. Pola Halaman

### 7.1 Beranda (`/`)

Urutan bagian & isi:

1. **Navbar.**
2. **Hero.** Kiri: headline *"Butuh jasa? Biar vendor yang bersaing harga."*, penjelas *"Tulis kebutuhan Anda, vendor menawar makin murah, Anda pilih yang paling cocok."*, tombol `Buat permintaan pekerjaan` (primary) dan `Lihat pekerjaan yang dibuka` (secondary), lalu tiga lencana teks kecil: *Perorangan & badan usaha*, *Harga terbuka dan bersaing*, *Pembayaran langsung, tercatat*. Kanan: **tumpukan bid contoh** (ilustrasi statis, diberi keterangan "Contoh tampilan") — tiga baris bid menurun, baris terendah bertanda `signal`. Animasi load tunggal: baris muncul berurutan, angka terakhir "turun" sekali. Selesai, tidak berulang.
3. **"Pernah begini?"** — empat keluhan (kartu tanpa ikon dekoratif, teks pendek): *"Tanya harga ke vendor satu per satu lewat chat."* · *"Sulit membandingkan penawaran yang formatnya beda-beda."* · *"Kesepakatan cuma di chat, lalu lupa isinya."* · *"Bingung kapan harus bayar DP dan kapan melunasi."*
4. **Cara kerja** — 3 langkah (bernomor, ini urutan sungguhan): *Tulis pekerjaan* → *Vendor saling menawar* → *Pilih, kerjakan, selesaikan*. Satu kalimat per langkah.
5. **Kategori** — 9 kategori sebagai grid ikon + nama, tautan ke `/jobs?category_id=…`.
6. **Pekerjaan terbaru** — 3–6 `JobCard` dari `GET /jobs` + tautan "Lihat semua pekerjaan".
7. **Dua cara membayar** — dua kartu besar bersisian (gaya kartu harga referensi): *Pelunasan 100% setelah selesai* dan *Uang Muka (DP) + pelunasan* (persentase DP 10%–90% ditentukan Pencari Jasa saat pemilihan vendor), masing-masing dengan contoh hitungan (Rp1.000.000 dengan DP 30% → Rp300.000 + Rp700.000). Catatan di bawah: *"Pembayaran dilakukan langsung antara Anda dan vendor. Aplikasi hanya mencatat bukti dan konfirmasinya."*
8. **Untuk siapa** — dua kolom: *Pencari Jasa* dan *Vendor*; masing-masing 3 butir manfaat + tombol daftar. Catatan: keduanya bisa perorangan atau badan usaha.
9. **FAQ** — 5–6 pertanyaan (lihat §9.4).
10. **CTA penutup** — blok `hero` radius 32px latar `brand-600`, teks putih, tombol putih "Daftar sekarang".
11. **Footer** — latar `ink`; wordmark `APP_NAME` raksasa terpotong di bagian bawah (Bricolage, `brand-100` pada 12% opasitas); dua kolom tautan (Jelajah, Akun); salin hak cipta `© {tahun berjalan} {APP_NAME}`.

### 7.2 Detail pekerjaan dengan panel bid (vendor, `/jobs/:id`)

Kolom kanan menampilkan `PriceTag`, `BidPanel`, lalu di bawahnya **`BidderLeaderboard`** (papan penawar urut harga terendah; baris milik sendiri ditandai latar `accent-soft`, badge "Anda", dan selisih dari terendah). Tamu hanya melihat ringkasan jumlah penawar dan ajakan masuk.

```
┌ Navbar ─────────────────────────────────────────────────────────┐
│ ‹ Kembali ke pekerjaan                                          │
│ Penyediaan 50 nasi kotak untuk rapat        [Lelang dibuka]     │
│ Makanan dan katering · Bandung · Selesai 10 Des 2026            │
│                                                                 │
│ ┌ Info pekerjaan (kolom 8) ──────────┐ ┌ Panel kanan (kol 4) ──┐│
│ │ Deskripsi                          │ │ [PriceTag]             ││
│ │ Ruang lingkup                      │ │ Penawaran Anda         ││
│ │ Jumlah · Lokasi · Tenggat          │ │ Rp1.300.000 (kedua)    ││
│ │ Lampiran referensi                 │ │ ─────────────────────  ││
│ │ Dibuat oleh: Kantor Contoh (usaha) │ │ Nominal penawaran      ││
│ └────────────────────────────────────┘ │ [Rp ____________]      ││
│                                        │ Harus < Rp1.250.000    ││
│                                        │ Pesan (opsional)       ││
│                                        │ [Ajukan penawaran]     ││
│                                        └────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```
Mobile: panel kanan pindah **di atas** info pekerjaan (PriceTag + form dulu).

### 7.3 Evaluasi bid (Pencari Jasa, `/requester/jobs/:id`, status `closed/evaluating`)

```
Header pekerjaan + [Sedang dievaluasi]
┌ Penawaran masuk (7) ─────────────────────────────────────────────┐
│ #  Vendor              Jenis     Harga          Waktu      Aksi   │
│ 1  Katering Bu Sari    Usaha     Rp1.250.000 ◀ PriceTag kecil     │
│                                  [Pilih vendor]                   │
│ 2  Budi                Perorangan Rp1.300.000                     │
│                                  [Pilih vendor]                   │
└───────────────────────────────────────────────────────────────────┘
"Pilih vendor" → AwardDialog: ringkasan bid, pilih skema pembayaran (2 kartu radio
 + perkiraan angka), alasan wajib jika bukan yang termurah, tombol [Pilih & buat kontrak].
```
Mobile: setiap bid = satu kartu; "Termurah" diberi chip `signal`.

### 7.4 Detail kontrak (kedua peran, `/requester|vendor/contracts/:id`)

```
Judul pekerjaan                                   [Menunggu persetujuan]
ContractStepper: Persetujuan ● ─ Dikerjakan ○ ─ Diterima ○ ─ Pembayaran ○ ─ Selesai ○

┌ Ringkasan kontrak ─────────────┐ ┌ Persetujuan ───────────────────┐
│ Pihak · Pekerjaan · Jadwal     │ │ Pencari Jasa ✔ 5 Des 10.12     │
│ Nilai Rp1.250.000              │ │ Vendor       ⏳ menunggu        │
│ Skema: DP 30% + pelunasan 70%  │ │ [Setujui kontrak]              │
└────────────────────────────────┘ └────────────────────────────────┘
┌ Pembayaran ───────────────────────────────────────────────────────┐
│ DP 30%       Rp375.000    [Terkonfirmasi]  bukti ▸ lihat          │
│ Pelunasan 70% Rp875.000   [Belum jatuh tempo]                     │
│ ⓘ Pembayaran dilakukan langsung di luar aplikasi; aplikasi hanya  │
│   mencatat bukti dan konfirmasi.                                  │
└───────────────────────────────────────────────────────────────────┘
┌ Pekerjaan & pembaruan ────────────────────────────────────────────┐
│ Timeline pembaruan (terbaru di atas) + form/aksi sesuai peran      │
└───────────────────────────────────────────────────────────────────┘
```

### 7.5 Dashboard

Baris atas: 4 kartu ringkasan (angka `h1` + label) — **bukan** gradien, cukup putih + border. Di bawahnya: daftar "Perlu tindakan Anda" (paling penting: persetujuan kontrak, hasil menunggu diterima, pembayaran menunggu konfirmasi, lelang akan ditutup), lalu "Kerja sama berjalan", lalu "Aktivitas terbaru".

## 8. Status & Warna (ringkas)

Pemetaan status → tone ada di `business-rules.md` §2. Implementasi satu komponen `StatusBadge` yang menerima `{ kind: 'job'|'contract'|'payment'|'bid', value }` dan memakai satu peta (`config/constants.ts`). Jangan membuat warna status ad hoc.

## 9. Copywriting

### 9.1 Nada
Bahasa Indonesia sehari-hari yang sopan, kalimat pendek, kata kerja aktif, **sentence case**. Sapaan "Anda". Tanpa jargon pengadaan ("tender", "vendor evaluation"). Tanpa filler & tanpa permintaan maaf berlebihan.

### 9.2 Kosakata baku (konsisten di seluruh alur)

| Aksi | Tombol | Toast sukses |
|---|---|---|
| Membuat draft | Simpan draft | Draft tersimpan. |
| Publikasi | Publikasikan | Pekerjaan dipublikasikan. |
| Batal pekerjaan | Batalkan pekerjaan | Pekerjaan dibatalkan. |
| Bid | Ajukan penawaran | Penawaran terkirim. |
| Pilih pemenang | Terima vendor | Vendor dipilih. Kontrak menunggu persetujuan. |
| Setujui kontrak | Setujui kontrak | Persetujuan Anda tercatat. |
| Pembaruan | Kirim pembaruan | Pembaruan terkirim. |
| Hasil selesai | Kirim hasil pekerjaan | Hasil terkirim untuk diperiksa. |
| Terima | Terima hasil | Hasil diterima. |
| Perbaikan | Minta perbaikan | Permintaan perbaikan terkirim. |
| Catat bayar | Catat pembayaran | Pembayaran dicatat. Menunggu konfirmasi vendor. |
| Konfirmasi | Konfirmasi sudah diterima | Pembayaran dikonfirmasi. |
| Tolak bayar | Tolak pembayaran | Pembayaran ditolak. |

### 9.3 Error & kosong
- Error: sebut **apa yang terjadi + cara memperbaiki**, tanpa "Maaf". Contoh: *"Penawaran harus lebih rendah dari Rp1.250.000. Turunkan nominal lalu kirim lagi."*
- Kosong = ajakan: *"Belum ada pekerjaan. Buat permintaan pertama Anda."* · *"Belum ada penawaran masuk. Penawaran akan muncul di sini."* · *"Belum ada pembaruan dari vendor."*
- Login diperlukan: *"Masuk dulu untuk mengajukan penawaran."*
- Lelang selesai: *"Lelang ditutup. Penawaran baru tidak dapat dikirim."*
- Pengingat pembayaran manual: *"Transfer dilakukan langsung ke vendor, di luar aplikasi. Setelah transfer, catat pembayaran dan unggah buktinya di sini."*

### 9.4 FAQ beranda
1. Apakah pembayaran lewat aplikasi? — Tidak. Anda transfer langsung ke vendor; aplikasi mencatat bukti dan konfirmasi.
2. Apa itu lelang harga terendah? — Vendor menawar, setiap penawaran baru harus lebih rendah dari yang sebelumnya.
3. Apakah saya harus memilih penawaran termurah? — Tidak wajib; jika memilih yang lain, Anda mencatat alasannya.
4. Apa bedanya skema DP dan pelunasan 100%? — Penjelasan pilihan persentase DP 10%–90% dan pelunasan penuh.
5. Bisakah perorangan mendaftar? — Bisa, sebagai Pencari Jasa maupun Vendor.

## 12. Brand & Logo

- **Versi:** `mark` (simbol K saja, untuk ruang sempit/ikon), `full` (simbol + wordmark "Kontrakia" horizontal untuk latar terang), `full-inverse` (simbol & teks putih dengan aksen `#F2C14E` untuk latar gelap seperti footer).
- **Ruang bebas:** minimal setengah tinggi simbol di semua sisi.
- **Ukuran minimum:** simbol 24px; logo penuh tinggi 24px (navbar 28–32px, sidebar 28px, auth 40px).
- **Warna:** hanya warna token (Hutan `#1F7A4D`, Tinta `#10241A`, aksen `#F2C14E`, putih untuk inverse). Satu warna (monokrom) diperbolehkan.
- **Dilarang:** meregangkan, memutar, menambah bayangan/gradien/outline, mengganti font wordmark (wajib Bricolage Grotesque bobot 700, sentence case), atau menaruh di latar yang kontrasnya rendah.
- **Selaras dengan sistem desain:** simbol K dengan langkah menurun melambangkan mekanisme *reverse auction* (penawaran harga turun) sekaligus kesepakatan kerja yang tegas.

## 13. Peran, Urgensi & Notifikasi (CR-05, diperbarui CR-08)

- **Identitas Peran:** `DashboardLayout` memasang `data-role="requester|vendor"`. Ruang Pencari Jasa menggunakan aksen Hutan (`#1F7A4D`); ruang Vendor menggunakan aksen Anggur (`#6B3FA0`, teks `#4B2A78`). Hanya dipakai pada kerangka (sidebar, chip peran, tombol utama, penanda judul halaman) dan tidak boleh dipakai pada badge status.
- **Urgensi × Kepentingan:**
  - *Urgensi* (seberapa cepat): `critical` ("Segera", kapsul isi merah + alarm + titik), `today` ("Hari ini", kapsul isi oranye `#EE7B30` + jam), `soon` ("Beberapa hari", kapsul garis tipis + kalender), `calm` ("Santai", teks `ink-soft`).
  - *Kepentingan* (dampak): `money` ("Menyangkut uang", koin), `commitment` ("Mengikat kerja sama", segel), `progress` ("Kemajuan pekerjaan", roda gigi), `info` ("Informasi", info). Item penting ditonjolkan lewat bobot judul + penanda halus (menghindari outline tebal sesuai preferensi pemilik).
- **Badge Notifikasi:** `CountBadge` merah (`danger`) pada item sidebar, ikon lonceng, tab bawah mobile, dan judul tab `(N) Kontrakia`. Berdenyut sekali saat jumlah naik (tanpa animasi pada `reduced-motion`).

## 16. Ruang Kerja (Dashboard) v2 (CR-08)

- **Lima Saluran Penyandi (tidak boleh tercampur):** Peran (Hutan/Anggur di kerangka), Modul (ubin Pasir `#F1E6CC`/`#6B4E12`, Teluk `#D5E8E6`/`#0F5C57`, Karat `#F3DACB`/`#8A3B12`, Kabut `#E7EAE6`/`#4F5F56`), Status (pil lembut), Urgensi (kapsul berbobot), dan Kepentingan (ikon jenis + bobot judul).
- **Bahasa Visual:** Tegas, rapi, ringan (kepadatan 2/5, lembar putih bergaris tipis `1px border-line` di atas `paper`, radius 20px, angka `tabular-nums`, tanpa HURUF KAPITAL SEMUA, tanpa outline tebal, tanpa overflow keluar garis, tanpa chart hiasan atau 4 kartu statistik identik).
- **Pola Khusus:** Dashboard Pencari Jasa menonjolkan `NeedsActionList` (memilih vendor & tindakan mendesak) + `PipelineRail` + kontrak berjalan; dashboard Vendor menonjolkan `NeedsActionList` + `PriceGapBar` (lelang yang diikuti) + kontrak aktif. Daftar memakai `RichRow`; detail memakai grid 8+4 dengan `NextStepBanner` + `SummaryPanel` lengket + `StickyActionBar` mobile.

## 14. Beranda Interaktif (CR-04)

- **Khusus beranda (`/`):** Setiap bagian memiliki koreografi gerak bermakna yang berbeda-beda (`IntersectionObserver` sekali + `useScrollProgress` rAF pasif), menghormati `prefers-reduced-motion` (menampilkan keadaan akhir tanpa gerak), dan menyediakan tombol **"Jeda animasi"** di Hero (WCAG 2.2.2).
- **Area dashboard:** Tetap tenang sesuai aturan standar.

## 15. Beranda: Scroll Storytelling (CR-07)

- **Konsep:** Satu pekerjaan contoh (50 nasi kotak) dari dibutuhkan hingga disepakati, diikat oleh **HUD Label Harga** di kiri-bawah yang turun dari Rp1.500.000 ke Rp1.250.000 mengikuti scroll, lalu dicap **"Sepakat"** di penutup.
- **Teknis:** GSAP + `ScrollTrigger` + Lenis khusus route `/` (`React.lazy`), dibersihkan saat unmount (`ctx.revert()`, `lenis.destroy()`), dipisahkan lewat `gsap.matchMedia()` (desktop pin/horizontal, mobile vertikal, reduced-motion statis).
6. Pekerjaan apa saja yang cocok? — Katering, jahit, laundry, desain, percetakan, kebersihan, dokumentasi, dan sejenisnya; bukan proyek konstruksi besar.

## 10. Aksesibilitas & Checklist QA Visual

- [ ] Kontras teks ≥ 4.5:1 (token di §3.1 sudah dipilih memenuhi ini).
- [ ] Fokus keyboard terlihat di semua elemen interaktif.
- [ ] Semua tombol ikon punya `aria-label`; gambar bermakna punya `alt`.
- [ ] Status tidak hanya dibedakan warna (selalu ada teks label).
- [ ] Layar 360px: tidak ada scroll horizontal pada body; tabel berubah jadi kartu.
- [ ] Target sentuh ≥ 44px.
- [ ] Hanya **satu** elemen berwarna `signal` yang menonjol per layar.
- [ ] Angka uang `tabular-nums`, format `Rp1.250.000`.
- [ ] Tidak ada animasi selain hero-load dan respons aksi; reduced-motion dihormati.
- [ ] Tidak ada tanda panah (`→`) di label tombol/tautan; tidak ada label HURUF KAPITAL SEMUA.

## 11. Daftar Larangan Visual

- Gradien dekoratif, glassmorphism berlebihan, bayangan abu-abu seragam di semua kartu.
- Satu radius untuk semua elemen.
- Menyorot satu kata di judul dengan warna/miring hanya sebagai hiasan.
- Ikon di lingkaran warna-warni pada setiap kartu fitur.
- Statistik buatan (mis. "10.000+ pengguna").
- Menyalin aset atau teks situs referensi.
