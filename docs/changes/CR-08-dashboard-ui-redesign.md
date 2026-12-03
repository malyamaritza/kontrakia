# CR-08 — Redesain Tampilan Ruang Pencari Jasa & Vendor (DESAIN SAJA)

- **Status:** TODO
- **Dibuat:** 2026-11-27
- **Branch:** `cr/08-dashboard-ui` (dari `main` yang sudah memuat CR-07) · **Tag rollback:** `pre-cr-08`
- **Jenis:** tampilan dan tata letak. **Tidak ada perubahan logika, API, rute, hook, izin, mock, atau tipe data.**
- **Membangun di atas CR-05:** perilaku (prioritas, badge, giliran siapa) tetap. Hanya **tampilannya** yang didesain ulang. Catatan "sebagian digantikan CR-08" ditambahkan ke CR-05.
- **Wajib dibaca sebelum mulai:** `.claude/skills/design-craft/SKILL.md`, `.claude/skills/design-craft/references/dashboard-playbook.md`, `docs/dashboard-references.md` (diisi pemilik proyek), `docs/changes/CR-05-*.md`

## 1. Tujuan

Ruang kerja Pencari Jasa dan Vendor harus terasa **dirancang**, bukan templat dashboard. Empat sasaran:

1. **Mudah dipahami:** pengguna baru langsung tahu apa yang harus dikerjakan sekarang.
2. **Navigasi jelas:** selalu tahu "saya di mana" dan "ke mana berikutnya".
3. **Pembeda warna jelas:** peran, bagian (modul), status, dan urgensi tidak saling tertukar.
4. **Tidak generik:** punya struktur dan visual khas untuk lelang dan kesepakatan kerja.

## 2. Batas Pekerjaan (aturan keras)

| Boleh | Dilarang |
|---|---|
| Mengubah markup, kelas CSS/Tailwind, token, tata letak, ikon, ilustrasi garis, teks mikro | Mengubah `services/*`, `mocks/*`, `types/*`, `lib/priority.ts`, `features/contracts/permissions.ts`, `config/typedConfirm.ts`, rute, guard, kunci query, isi API |
| Membuat komponen **presentasi** baru (tanpa logika bisnis) | Menambah/menghapus endpoint, field data, atau aturan bisnis |
| Memecah/menggabung komponen visual | Mengubah perilaku dialog (termasuk `TypedConfirmDialog`), urutan prioritas, ambang urgensi |
| Menata ulang urutan elemen dalam halaman | Menambah dependency |
| Mengubah label menu dan teks mikro sesuai kosakata `design.md` §9.2 | Mengubah istilah aturan bisnis |

**Bila data yang dibutuhkan desain tidak tersedia** di payload yang ada: jangan menambah logika/API. Sembunyikan elemen itu dan catat di laporan sebagai "butuh data baru" (usulan untuk CR berikutnya).

**Pemeriksaan wajib di akhir** (hasilnya harus kosong atau dibenarkan satu per satu di laporan):

```powershell
git diff --name-only main...HEAD | Select-String -Pattern "src/(services|mocks|types)/|lib/priority|permissions|typedConfirm|router|guards|hooks"
```

## 3. Kamus Visual: lima "saluran" yang tidak boleh tercampur

Tiap jenis informasi punya **penyandi sendiri**, supaya mata bisa membedakannya sekilas. Warna tidak boleh dipakai di saluran lain.

| Saluran | Pertanyaan yang dijawab | Penyandi | Di mana muncul |
|---|---|---|---|
| **Peran** | "Saya di ruang apa?" | Warna aksen: Hutan (Pencari Jasa) / Anggur (Vendor) | Kerangka saja: sidebar, chip peran, tombol utama, garis judul halaman |
| **Bagian (modul)** | "Ini bagian apa?" | **Ubin ikon** berwarna lembut + nama bagian | Menu, judul halaman, judul seksi, baris daftar |
| **Status** | "Keadaannya sekarang apa?" | **Pil lembut** (latar tint + titik + label) dengan warna semantik | Badge di judul, baris, panel |
| **Urgensi** | "Seberapa cepat harus dikerjakan?" | **Kapsul berbobot** (makin mendesak makin tebal) + teks waktu | Hanya pada item yang perlu tindakan |
| **Kepentingan** | "Seberapa besar dampaknya?" | **Ikon jenis + ketebalan kartu** (uang dan komitmen = tepi tebal) | Item yang perlu tindakan |

### 3.1 Bagian (modul): palet lembut, tidak ramai

| Modul | Nama warna | Ubin | Ikon | Dipakai di |
|---|---|---|---|---|
| Lelang & pekerjaan (Pekerjaan saya, Jelajah, Penawaran saya) | Pasir | `#F1E6CC` | `#6B4E12` | Menu, judul halaman, seksi |
| Kontrak & pekerjaan berjalan | Teluk | `#D5E8E6` | `#0F5C57` | idem |
| Pembayaran | Karat | `#F3DACB` | `#8A3B12` | idem |
| Aktivitas, Notifikasi, Riwayat, Profil | Kabut | `#E7EAE6` | `#4F5F56` | idem |

Aturan: warna modul **hanya** pada ubin ikon (menu, judul halaman, judul seksi) dan baris daftar sebagai ubin kecil. **Dilarang** untuk latar kartu, tombol, badge status, atau garis tepi kartu.

### 3.2 Status: pil lembut (jangan diubah, hanya dirapikan)
Latar tint + titik 6px + label (peta di `business-rules.md` §2). Tidak pernah solid.

### 3.3 Urgensi: kapsul berbobot (solid vs lembut = pembeda dari status)

| Level | Label | Tampilan | Warna |
|---|---|---|---|
| `calm` | Santai | Hanya teks `ink-soft` + ikon kecil, tanpa kapsul | — |
| `soon` | Beberapa hari | Kapsul **garis** (outline 1,5px Tinta), ikon kalender | Tinta |
| `today` | Hari ini | Kapsul **isi** oranye `#EE7B30`, teks Tinta, ikon jam | Oranye |
| `critical` | Segera | Kapsul **isi** merah `#C0261B`, teks putih, ikon alarm, titik berdenyut sekali | Merah |

Selalu disertai teks waktu nyata ("Tutup dalam 45 menit", "Menunggu 2 hari"). Kontras teks ≥ 4.5:1 sudah dihitung untuk pasangan di atas.

### 3.4 Kepentingan
| Jenis | Ikon | Perlakuan kartu |
|---|---|---|
| Uang | koin | Tepi 2px Tinta + judul bobot 600 + label "Menyangkut uang" |
| Komitmen | segel | Tepi 2px Tinta + judul bobot 600 + label "Mengikat kerja sama" |
| Kemajuan pekerjaan | roda gigi | Tepi 1px `line` |
| Informasi | info | Tepi 1px `line`, teks sekunder |

### 3.5 Larangan lintas saluran
Warna status tidak dipakai untuk modul. Warna modul tidak dipakai untuk status/urgensi. Warna peran tidak dipakai di badge status. Jangan membuat kombinasi warna baru di luar tabel ini.

## 4. Struktur dan Pola yang Menggantikan "Kartu Dashboard Generik"

Prinsip: **lembar kerja**, bukan tumpukan kartu. Halaman = lembar putih di atas kertas; seksi dipisah ruang kosong dan garis tipis; kartu hanya untuk hal yang bisa ditindaklanjuti.

| Pola | Fungsi | Menggantikan |
|---|---|---|
| **Jalur pekerjaan (`PipelineRail`)** | Pencari Jasa: Draft → Lelang → Evaluasi → Kontrak → Selesai, dengan jumlah di tiap tahap, bisa diklik | 4 kartu statistik identik |
| **Tangga harga (`PriceGapBar`)** | Vendor: tiap lelang diikuti menampilkan batang selisih antara tawaran saya dan harga terendah ("Rp50.000 di atas terendah" / "Anda memimpin") | Sparkline/donat hiasan |
| **Baris kaya (`RichRow`)** | Daftar: ubin modul · judul · info sekunder · pil status · kapsul urgensi · aksi utama | Tabel zebra berteks kecil |
| **Panel ringkasan (`SummaryPanel`)** | Detail: kolom kanan lengket berisi nilai, pihak, tenggat, aksi utama | Kartu informasi berserak |
| **Bilah aksi lengket (`StickyActionBar`)** | Mobile: aksi utama selalu terjangkau di bawah layar | Tombol tersembunyi di dasar halaman |
| **Bar tab bawah (`BottomTabBar`)** | Mobile: 4 tujuan utama + "Lainnya", dengan badge | Hanya menu hamburger |
| **Judul seksi (`SectionHeader`)** | Ubin modul + judul + penjelasan satu kalimat + tautan "Lihat semua" | Judul polos |
| **Legenda (`Legend`)** | Popover "Arti warna dan ikon" memuat kamus §3 | Tebak-tebakan |

## 5. Navigasi

### 5.1 Sidebar (desktop, lebar 248px)
```
[logo]
Ruang Pencari Jasa  (judul kecil, warna peran)
─────────────
Lelang
  [Pasir] Pekerjaan saya        (2)
Kerja sama
  [Teluk] Kontrak & berjalan    (1)
Keuangan
  [Karat] Pembayaran
Lainnya
  [Kabut] Riwayat · Profil · Notifikasi
─────────────
[ + Buat pekerjaan ]            (tombol utama warna peran)
[ Arti warna dan ikon ]
[ avatar · nama · jenis profil ]
```
Item: tinggi 44px; aktif = latar `accent-soft` + teks bobot 600 + ubin ikon penuh; badge hitungan di kanan; label seksi 12px sentence case. Vendor memakai pola sama dengan grup "Cari & tawar", "Kerja sama", "Keuangan", "Lainnya" dan tombol utama **Cari pekerjaan**.

### 5.2 Topbar
Kiri: **breadcrumb** (Dashboard / Kontrak / 50 nasi kotak). Kanan: chip peran (ikon + teks), lonceng (badge), menu avatar. Tinggi 64px; garis bawah `line`.

### 5.3 Judul halaman (`PageHeader`)
Ubin modul 40px + judul (font tampilan) + pil status (jika ada) + baris meta (chip kecil) + aksi utama di kanan (satu tombol dominan, sisanya sekunder/menu "Lainnya").

### 5.4 Mobile
Bar tab bawah: Pencari Jasa = Beranda · Pekerjaan · Kontrak · Pembayaran · Lainnya. Vendor = Beranda · Penawaran · Kontrak · Pembayaran · Lainnya. "Lainnya" membuka laci berisi Riwayat, Profil, Notifikasi, Legenda. Badge tampil di tab.

### 5.5 Penanda ruang di halaman publik
Saat pengguna login dan membuka `/jobs` atau `/jobs/:id`, navbar publik menampilkan **chip peran** + tautan "Kembali ke dashboard" agar tidak merasa keluar dari ruangnya.

## 6. Wireframe

### 6.1 Dashboard Pencari Jasa (fokus: jalur pekerjaan)
```
Selamat siang, Rina.
Ada 2 hal yang perlu Anda kerjakan hari ini.

┌ Perlu tindakan ──────────────────────────────┐   ┌ Uang ─────────────────┐
│ [Segera ●] Setujui kontrak                    │   │ Kontrak aktif      3   │
│   50 nasi kotak · Katering Bu Sari · 2 hari   │   │ Sudah dibayar  Rp…     │
│   [koin] Mengikat kerja sama     [Setujui]    │   │ Sisa tagihan   Rp…     │
│ ─────────────────────────────────────────── │   └────────────────────────┘
│ [Hari ini] Konfirmasi ... (dst., diurutkan)   │   ┌ Aktivitas terbaru ─────┐
└───────────────────────────────────────────────┘   │ …                      │
                                                    └────────────────────────┘
Jalur pekerjaan
 Draft 1 ─── Lelang 2 ─── Evaluasi 1 ─── Kontrak 3 ─── Selesai 8     (tiap tahap bisa diklik)

Lelang berjalan   [Pasir]                                      Lihat semua
 ┃ Nasi kotak rapat   Terendah Rp1.250.000   5 penawar   Tutup 3 jam
```
Widget "Uang" **hanya** bila angkanya sudah tersedia di payload (`payments_summary`); jangan menambah perhitungan baru.

### 6.2 Dashboard Vendor (fokus: posisi tawaran)
```
Halo, Budi.  1 lelang Anda terlampaui, 1 pembayaran menunggu konfirmasi.

┌ Perlu tindakan ─────────────────────────────┐   ┌ Pembayaran menunggu ┐
│ [Segera ●] Konfirmasi pembayaran DP ...      │   └─────────────────────┘
└──────────────────────────────────────────────┘
Posisi tawaran saya   [Pasir]
 Nasi kotak rapat    Anda: Rp1.300.000   Terendah: Rp1.250.000
 ▕██████████████░░▏ Rp50.000 di atas terendah        Tutup 3 jam
 Jahit seragam       Anda: Rp820.000     Anda memimpin
 ▕████████████████▏

Kontrak berjalan  [Teluk]    …
```

### 6.3 Detail kontrak
```
Dashboard / Kontrak / 50 nasi kotak
[Teluk] 50 nasi kotak untuk rapat   (Sedang dikerjakan)            [Kirim hasil]
Giliran Anda: kirim hasil pekerjaan sebelum 10 Des             ← NextStepBanner
Persetujuan ─ Dikerjakan ─ Diterima ─ Pembayaran ─ Selesai     ← ContractStepper
┌ Konten (kolom 8) ───────────────────┐ ┌ Ringkasan (kolom 4, lengket) ──┐
│ [Teluk] Pekerjaan & pembaruan       │ │ Nilai Rp1.250.000              │
│ [Karat] Pembayaran                  │ │ Pihak: Katering Bu Sari        │
└─────────────────────────────────────┘ │ Tenggat 10 Des · DP 30%        │
                                        │ [Aksi utama]                   │
                                        └────────────────────────────────┘
```

### 6.4 Baris kaya (daftar)
```
[ubin]  Judul pekerjaan                                  [Pil status]   [Kapsul urgensi]   [Aksi utama]
        Katering · Bandung · 5 penawar · Terendah Rp1.250.000
```

## 7. Bahasa Visual Aplikasi (bukan landing)

- **Tenang dan padat informasi.** Gerak hanya umpan balik 150–200ms. Tanpa animasi scroll di dashboard.
- **Tipografi:** judul halaman dan angka uang besar memakai font tampilan; selebihnya Figtree. Angka `tabular-nums`. Tanpa HURUF KAPITAL SEMUA.
- **Lembar:** latar halaman `paper`; konten dalam lembar putih bergaris `line`, radius 20px; antarseksi jarak 32–40px. Bayangan hanya pada modal/dropdown.
- **Ikon:** ubin modul memakai ikon khusus buatan (8 ikon: Lelang, Kontrak, Pembayaran, Aktivitas, Notifikasi, Riwayat, Profil, Cari). Ikon antarmuka lain boleh `lucide-react`.
- **Ilustrasi:** keadaan kosong memakai ilustrasi garis SVG kecil per modul (bukan emoji, bukan blob).
- **Teks mikro:** satu kalimat, kata kerja aktif, pakai kosakata baku `design.md` §9.2.
- **Kerapatan:** baris daftar 64–72px; target sentuh ≥ 44px.

## 8. Cakupan Halaman

| Ruang | Halaman |
|---|---|
| Pencari Jasa | Dashboard · Pekerjaan saya · Buat/Edit pekerjaan · Detail pekerjaan (evaluasi bid) · Kontrak & berjalan · Detail kontrak · Pembayaran · Riwayat · Profil · Notifikasi |
| Vendor | Dashboard · Penawaran saya · Kontrak saya · Detail kontrak · Pembayaran · Riwayat · Profil · Notifikasi · (`/jobs/:id` bagian panel bid dan papan penawar) |
| Bersama | Dialog (AwardDialog, TypedConfirmDialog, ReasonDialog, RecordPaymentDialog; **tampilan saja**), keadaan kosong/memuat/error |

## 9. Dokumen yang Harus Diperbarui (CR8-02)

| File | Perubahan |
|---|---|
| `docs/design.md` | Revisi §13 (peran, urgensi, notifikasi) sesuai kamus §3 CR ini; tambah **§16 Ruang kerja (dashboard) v2**; §5 daftar komponen baru |
| `docs/pages-and-routes.md` | §2 Navigasi (sidebar, breadcrumb, tab bawah mobile), §3.14 Dashboard |
| `docs/architecture.md` | §3 folder: komponen presentasi baru |
| `docs/testing.md` | V-01 s.d. V-14 (§12) |
| `AGENTS.md` | §5 WAJIB: "Tampilan ruang kerja mengikuti `dashboard-playbook.md` dan kamus visual CR-08" |
| `docs/changes/CR-05-*.md` | Sisipkan catatan "sebagian digantikan CR-08 (tampilan)" di bagian atas |

## 10. Gerbang Persetujuan Visual

Agent berhenti dan menunggu persetujuan pemilik proyek di tiap gerbang. Skor agent hanya sementara.

| Gerbang | Setelah | Diserahkan |
|---|---|---|
| G0 | CR8-01 | Teardown + Rencana Desain + wireframe (tanpa kode) |
| G1 | CR8-05 | Token, komponen penyandi, kerangka (sidebar, topbar, header, tab bawah) |
| G2 | CR8-07 | Dua dashboard |
| G3 | CR8-10 | Daftar, detail, dialog |
| G4 | CR8-14 | Seluruh ruang kerja + audit |

Protokol tinjau: bila Playwright tersedia, tangkap setiap halaman × peran × (1440, 768, 390) × keadaan (normal, kosong, memuat, error) ke `docs/dashboard-review/<gerbang>/` dan **lihat** gambarnya. Jika tidak tersedia, katakan terus terang.

## 11. Task (tracking)

### Fase 0: audit dan rencana (tanpa kode)
| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR8-01 | Buat branch + tag. **Teardown**: tangkap semua halaman kedua ruang, tandai yang generik/membingungkan dan alasannya; baca `dashboard-references.md` + gambarnya (kosong = **berhenti dan minta**); tulis **Rencana Desain** di §13 (peta referensi → pola, keputusan tata letak per halaman, wireframe tiap halaman utama). **BERHENTI (G0)** | Rencana tertulis, tanpa kode | DONE |

### Fase 1: fondasi dan kerangka
| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR8-02 | Perbarui dokumen §9 | Konsisten | DONE |
| CR8-03 | Token: ubin modul, kapsul urgensi, netral, spasi; perbarui `/__styleguide`; pastikan **landing tidak berubah** | Token terpakai, landing identik | DONE |
| CR8-04 | Komponen penyandi: `ModuleTile`, `StatusBadge` (pil lembut), `UrgencyChip` (berbobot), `ImportanceMark`, `SectionHeader`, `Legend` | Sesuai §3, tanpa mengubah logika | DONE |
| CR8-05 | Kerangka: `Sidebar` (grup, ubin, badge), `Topbar` (breadcrumb, chip peran), `PageHeader`, `BottomTabBar` + laci mobile, chip ruang di navbar publik. **BERHENTI (G1)** | Sesuai §5 | DONE |

### Fase 2: dashboard
| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR8-06 | Dashboard Pencari Jasa: sapaan, `NeedsActionList` ber-desain baru, `PipelineRail`, lelang berjalan, widget Uang (bila data ada), aktivitas | Sesuai §6.1 | DONE |
| CR8-07 | Dashboard Vendor: sapaan, perlu tindakan, `PriceGapBar` posisi tawaran, kontrak berjalan, pembayaran menunggu. **BERHENTI (G2)** | Sesuai §6.2 | DONE |

### Fase 3: daftar, detail, dialog
| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR8-08 | `RichRow` + semua halaman daftar (Pekerjaan saya, Penawaran saya, Kontrak, Pembayaran, Riwayat), tab berhitungan, kartu di mobile | Sesuai §6.4 | DONE |
| CR8-09 | Detail: pekerjaan pemilik (evaluasi bid), kontrak (`SummaryPanel`, `NextStepBanner`, stepper, `PaymentPanel`, timeline), panel bid vendor + papan penawar, `StickyActionBar` mobile | Sesuai §6.3 | DONE |
| CR8-10 | Tampilan dialog (Award, TypedConfirm, Reason, RecordPayment): tata letak, hierarki, ringkasan. **Perilaku tidak berubah.** **BERHENTI (G3)** | Perilaku identik | DONE |

### Fase 4: pelengkap dan audit
| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR8-11 | Form pekerjaan berseksi (Pekerjaan · Lokasi & waktu · Harga & lelang · Lampiran) dengan pratinjau "tampilan di katalog" (memakai `JobCard` yang ada); Profil; Notifikasi; Riwayat; keadaan kosong/memuat/error per modul dengan ilustrasi garis | Konsisten antar halaman | DONE |
| CR8-12 | Audit konsistensi: tidak ada hex di komponen, semua status lewat `StatusBadge`, semua urgensi lewat `UrgencyChip`, warna modul hanya di tempat yang diizinkan (§3.5) | `grep` bersih | DONE |
| CR8-13 | Audit: kontras, simulasi buta warna (DevTools → Rendering → Emulate vision deficiencies), 360/768/1440, keyboard, pemeriksaan batas logika (§2), unit test + `typecheck`/`lint`/`build`, landing tidak berubah | Semua poin terpenuhi atau dicatat | DONE |
| CR8-14 | Tinjau: tangkapan layar matriks, `references/review-checklist.md` (skor sementara), changelog, `progress.md` §7. **BERHENTI (G4)** | Skor + temuan jujur | DONE |

## 12. Skenario Uji Visual (dilakukan pemilik proyek)

| ID | Skenario | Hasil yang diharapkan |
|---|---|---|
| V-01 | Buka dashboard, lihat 5 detik, tutup mata, tanya: "apa yang paling mendesak?" | Bisa menjawab dari "Perlu tindakan" |
| V-02 | Temukan pembayaran yang harus dikonfirmasi (Vendor) | < 10 detik |
| V-03 | Ruang Pencari Jasa vs Vendor | Beda terasa dari kerangka (warna, chip, judul menu) tanpa membaca isi |
| V-04 | Bedakan **status** dan **urgensi** pada satu baris | Pil lembut = status; kapsul isi/garis = urgensi |
| V-05 | Simulasi buta warna (protanopia, deuteranopia) | Status dan urgensi tetap terbedakan lewat teks, ikon, bentuk |
| V-06 | Lihat menu | Tiap bagian (Lelang, Kontrak, Pembayaran) punya warna ubin berbeda dan konsisten di judul halaman |
| V-07 | Baris daftar | Ubin modul, status, urgensi, dan aksi utama terlihat jelas tanpa membaca teks kecil |
| V-08 | Detail kontrak | "Giliran siapa" dan aksi utama langsung terlihat; ringkasan tetap terlihat saat scroll (desktop) |
| V-09 | Layar 360px | Bar tab bawah, bilah aksi lengket, baris jadi kartu; tanpa scroll horizontal |
| V-10 | Keyboard (Tab) | Fokus terlihat; sidebar, tab bawah, dialog dapat dioperasikan |
| V-11 | Keadaan kosong, memuat, error | Konsisten dan membantu |
| V-12 | Bandingkan perilaku sebelum/sesudah (alur T-xx utama di mock) | Identik |
| V-13 | `git diff` pemeriksaan §2 | Kosong atau dibenarkan |
| V-14 | Landing `/` | Tidak berubah |

## 13. Teardown dan Rencana Desain (diisi agent di CR8-01)

### 13.1 Teardown Tampilan Saat Ini (`docs/dashboard-references/sebelum/` & Keluhan Pemilik)
Berdasarkan inspeksi 8 tangkapan layar (`Screenshot (446)` s.d. `(453)`) dan catatan di `docs/dashboard-references.md` §4:
1. **Dashboard Pencari Jasa (`Screenshot (446)`, `/requester/dashboard`):**
   - **Duplikasi "Perlu tindakan Anda":** tampil dua kali (blok CR-05 di atas + blok lama berlabel `AUCTION` huruf kapital semua & panah `→` di bawah).
   - **4 kartu statistik identik:** `PEKERJAAN AKTIF`, `PERLU EVALUASI`, `KONTRAK BERJALAN`, dan `PERLU TINDAKAN` berukuran & berbobot sama, sehingga hal yang paling mendesak (memilih vendor & kontrak berjalan) tidak langsung menonjol.
   - **Aksi ganda & topbar kosong:** tombol `+ Buat pekerjaan` muncul dobel (sidebar + header), sedangkan topbar kiri belum memiliki breadcrumb.
   - **Desain keluar garis (*overflow*):** beberapa elemen/teks padat dan tepi kartu rawan terpotong atau meluber di lebar sempit.
2. **Daftar Pekerjaan (`Screenshot (447)`, `/requester/jobs`):**
   - Tabel datar generik tanpa ubin modul (Pasir), tanpa pembeda hierarki baris, dan tab belum menampilkan jumlah item.
3. **Daftar Kontrak (`Screenshot (448)`, `/requester/contracts`):**
   - Status (`Menunggu persetujuan`, `Aktif`) dan urgensi (`Beberapa hari`, `Santai`) memakai bentuk pil serupa sehingga pembedanya kabur.
   - Label `HURUF KAPITAL SEMUA` (`VENDOR PELAKSANA`, `NILAI KONTRAK`) membuat tipografi kaku; tombol memakai panah `→`.
4. **Ringkasan Pembayaran (`Screenshot (449)`, `/requester/payments`):**
   - 3 kartu metrik berborder warna-warni (abu-abu, toska, oranye) yang berbenturan dengan saluran warna status; baris kontrak mencampur pil status, urgensi, dan badge skema DP sejajar.
5. **Notifikasi (`Screenshot (450)`, `/requester/notifications`):**
   - Timestamp tampil sebagai string ISO mentah (`2026-12-03T04:56:46.212Z`), kartu datar dengan tombol `Lihat →`.
6. **Detail Kontrak (`Screenshot (451)`–`(452)`, `/requester/contracts/301`):**
   - Seksi menumpuk vertikal memanjang (Persetujuan, Pihak Pertama/Kedua, Spesifikasi, Pelaksanaan, Pembayaran); belum ada `NextStepBanner` tegas di atas dan belum ada `SummaryPanel` lengket di kolom kanan.
7. **Halaman Publik saat Login (`Screenshot (453)`, `/jobs`):**
   - Navbar publik hanya menampilkan `Dashboard` tanpa penanda ruang (`Vendor` / `Pencari Jasa`).
8. **Ruang Vendor (`/vendor/dashboard`, `/vendor/bids`, `/vendor/contracts`, `/vendor/payments`):**
   - Menggunakan 4 kartu statistik identik yang sama dengan Pencari Jasa dan belum menampilkan posisi tawaran (`PriceGapBar`) vs harga terendah maupun fokus langsung ke kontrak aktif & lelang yang diikuti.

### 13.2 Peta Referensi (`docs/dashboard-references.md`) → Pola CR-08
| Referensi | Ingin Diambil | Ditolak / Dihindari (sesuai §5) | Implementasi di Kontrakia v2 |
|---|---|---|---|
| Shot #1 (`Modern Fintech Payment`, `ref2-layout.png`) | Status jelas, detail halaman dua kolom bersih, warna semantik rapi | Style fintech generik / bayangan tebal | Grid 8+4 halaman detail (`SummaryPanel` lengket + `NextStepBanner`) & daftar `RichRow` bersih |
| Shot #2 (`Health Monitoring`, `ref1-sidebar.png`) | Struktur sidebar rapi & navigasi berbadge jelas | Warna gelap/neon & chart hiasan | Sidebar 248px bergrup berlabel, ubin modul lembut, tinggi 44px, `CountBadge` kanan |
| Shot #3 (`Management Dashboard`, `ref2-style.png`) | Tata letak rapi & ritme antar bagian | Style promo/AI | Lembar putih di atas `paper`, garis tipis `1px border-line` (**tanpa outline tebal**), jarak seksi 32–40px |
| Shot #4 (`AI Dashboard`, `ref1-style.png`) | Kartu ringan & ruang kosong lega (kepadatan 2/5) | Gradien ungu-biru & glassmorphism | Kepadatan lega (`ruang kosong` cukup), angka `tabular-nums`, tanpa emoji, tanpa chart hiasan |

### 13.3 Keputusan Tata Letak & Visual per Halaman
- **Suasana & Prinsip Keras Pemilik:** **Tegas, rapi, ringan** (kepadatan 2/5, fokus laptop). **Tanpa emoji, chart hiasan, animasi berlebihan, maupun outline tebal** (garis tepi tetap ringan `1px` dengan aksen halus/ikon `ImportanceMark` sebagai penanda kepentingan agar tetap terasa ringan dan tidak kaku). Semua container memakai `min-w-0` dan `truncate`/`wrap` yang benar agar **tidak ada desain yang keluar garis**.
- **Kerangka (`Sidebar` 248px, `Topbar` 64px, `BottomTabBar`, `Navbar` publik):**
  - Sidebar dengan 4 grup berlabel, ubin modul 28px (Pasir/Teluk/Karat/Kabut), badge hitungan, tombol aksi utama peran, `Legend`, serta blok profil solid warna peran.
  - Topbar menampilkan breadcrumb dinamis di kiri; chip peran + lonceng berbadge + avatar + keluar di kanan.
  - Mobile: `BottomTabBar` 4 tujuan + `Lainnya`; `Navbar` publik menampilkan chip peran + `"Kembali ke dashboard"` saat login.
- **Dashboard Pencari Jasa (`/requester/dashboard`):**
  - Sapaan personal + ringkasan → **Perlu tindakan Anda** (tunggal, menonjolkan **lelang yang perlu memilih vendor** & tindakan mendesak) → **`PipelineRail`** (`Draft → Lelang dibuka → Evaluasi → Kontrak berjalan → Selesai`, menggantikan 4 kartu statistik) → **Kontrak berjalan** & **Lelang berjalan** berdampingan; Widget "Uang" hanya tampil bila data tersedia di payload.
- **Dashboard Vendor (`/vendor/dashboard`):**
  - Sapaan personal + ringkasan → **Perlu tindakan Anda** → **Lelang yang diikuti (`PriceGapBar`)** menampilkan selisih harga tawaran vs terendah → **Kontrak aktif** & **Pembayaran menunggu**.
- **Halaman Daftar (`/requester/jobs`, `/vendor/bids`, `/contracts`, `/payments`, `/history`):**
  - `PageHeader` berubin modul + tab berhitungan + daftar `RichRow` (64–72px desktop, kartu 2 baris di mobile) dengan pemisahan tegas: **Pil lembut** (`StatusBadge`) vs **Kapsul berbobot** (`UrgencyChip`) vs `ImportanceMark`.
- **Halaman Detail (`/requester/jobs/:id`, `/contracts/:id`, `/jobs/:id`):**
  - Breadcrumb → `PageHeader` → `NextStepBanner` → `ContractStepper` (kontrak) → Grid 8+4: konten di kolom 8, `SummaryPanel` lengket di kolom 4 (tampil pertama di mobile) + `StickyActionBar` di bawah pada mobile.
- **Pelengkap & Dialog:**
  - `JobForm` dibagi 4 seksi bernomor + pratinjau kanan **"Tampilan di katalog"** (`JobCard`); `NotificationsPage` memakai `DateText` (bukan ISO mentah); `EmptyState` memakai ilustrasi garis SVG per modul; 4 dialog (`Award`, `TypedConfirm`, `Reason`, `RecordPayment`) dirapikan hierarkinya tanpa mengubah logika/validasi.

### 13.4 Wireframe Halaman Utama
_(Mengacu pada wireframe §6.1 Dashboard Pencari Jasa, §6.2 Dashboard Vendor, §6.3 Detail Kontrak, dan §6.4 Baris Kaya, dengan tambahan Detail Pekerjaan Pemilik & Mobile `StickyActionBar` + `BottomTabBar`:)_
```
Detail Pekerjaan Pemilik (/requester/jobs/:id)
Breadcrumb → [Pasir] PageHeader (Judul · StatusBadge) → NextStepBanner
┌ Konten (kolom 8) ───────────────────┐ ┌ SummaryPanel (kolom 4, lengket) ─┐
│ Deskripsi & Ruang Lingkup           │ │ Terendah / Anggaran atas (besar) │
│ Evaluasi Penawaran (BidList)        │ │ Floor · Skema · Batas · Tenggat  │
└─────────────────────────────────────┘ │ [Publikasikan / Pilih / Kontrak] │
                                        └──────────────────────────────────┘
```

### 13.5 Slop yang Dihindari & Catatan Data
- **Dihindari:** 0 kartu statistik 4-kotak identik, 0 duplikasi blok tindakan, 0 chart hiasan, 0 emoji, 0 huruf kapital semua di label, 0 outline tebal yang mengganggu, 0 elemen overflow keluar garis.
- **Catatan data potensial:** jika `payments_summary` total atau hitungan `draft_jobs_count` / `completed_contracts_count` belum tersedia di payload dashboard saat implementasi, elemen terkait disembunyikan/diberi `—` tanpa menghitung ulang di frontend.

## 14. Catatan Pelaksanaan & Hasil Audit (CR8-12 s.d. CR8-14)

### 14.1 Audit Konsistensi (CR8-12)
- **Hex di komponen:** `CategoryImage.tsx` dibersihkan dari hex (`#F8EFEA`/`#EBF2F8`) menjadi token `bg-mod-sand-bg` / `bg-mod-bay-bg`. Sisa hex hanya pada SVG brand/ilustrasi statis (`Logo.tsx`, `CategoryIcons.tsx`). Komponen ruang kerja bersih 100%.
- **Status & Urgensi:** Seluruh status memakai `StatusBadge` (42 pemakaian), seluruh urgensi memakai `UrgencyChip` (0 teks urgensi manual di luar `UrgencyChip.tsx`).
- **Warna modul (`bg-mod-*`/`text-mod-*`):** Hanya digunakan di `ModuleTile`, `StateComponents` (ilustrasi empty state per modul), dan `StyleguidePage`.

### 14.2 Audit Aksesibilitas, Responsif, dan Batas (CR8-13)
- **Batas §2 & Landing `/`:** `git diff --name-only main...HEAD` pada `src/services/`, `src/mocks/`, `src/types/`, `lib/priority`, `permissions`, `config/typedConfirm`, `router`, `guards`, `hooks`, serta `src/features/landing` dan `HomePage.tsx` menghasilkan **0 perubahan**.
- **Unit test & build:** `npx vitest run src` (**7 file, 25 test lulus**), `npm run typecheck`, `npm run lint`, `npm run build` semuanya lulus.
- **Responsif (`360px`, `768px`, `1440px`) & Keyboard:** Seluruh halaman kedua ruang pada `360px` dan `1440px` memiliki **0 horizontal overflow** dan **0 page error**. Fokus keyboard `Tab` terlihat jelas di sidebar/aksi. Temuan jujur: halaman publik `/jobs/101` (`Navbar`) mengalami horizontal overflow `42px` pada lebar `768px` (`scrollW: 810, innerW: 768`).
- **Simulasi buta warna:** Diverifikasi lewat CDP `Emulation.setEmulatedVisionDeficiency` (`deuteranopia` & `protanopia` pada `docs/dashboard-review/G4/audit-*.png`); `StatusBadge`, `UrgencyChip`, dan `ImportanceMark` tetap terbedakan lewat teks, ikon, dan bentuk.

### 14.3 Skor Sementara (`references/review-checklist.md`)

| # | Kriteria | Skor | Bukti / perbaikan |
|---|---|---|---|
| 1 | **Tes tukar** | 2 | Metafora lelang (`PipelineRail`, `PriceGapBar`, `BidderLeaderboard`, `ContractStepper`) khas Kontrakia |
| 2 | **Hierarki** | 2 | Satu fokus utama per layar (`NeedsActionList`, `SummaryPanel`, 1 CTA utama per halaman detail) |
| 3 | **Momen berani tunggal** | 2 | `PipelineRail` Pencari Jasa & `PriceGapBar` posisi tawar Vendor |
| 4 | **Palet & token** | 2 | Token CSS peran (`--accent`), modul (`mod-*`), dan sinyal terpisah; `CategoryImage` dibersihkan dari hex |
| 5 | **Tipografi** | 2 | `Bricolage Grotesque` + `Figtree` + `tabular-nums` pada angka Rupiah, sentence case konsisten |
| 6 | **Tata letak & ritme** | 2 | Grid `8+4` di detail & form pekerjaan, kartu `RichRow` adaptif mobile, kepadatan ringan |
| 7 | **Ilustrasi, gambar & ikon** | 2 | Ilustrasi garis SVG kecil per modul di `StateComponents`, ikon Lucide konsisten, tanpa emoji |
| 8 | **Gerak bermakna** | 1 | Transisi fokus/hover halus dan menghormati `motion-reduce`; animasi minimal sesuai preferensi ringan |
| 9 | **Interaksi** | 2 | Tab berhitungan, pratinjau `JobCard` langsung di `JobForm`, state loading/kosong/error lengkap |
| 10 | **Copy & data realistis** | 2 | Bahasa Indonesia ramah, `DateText` relatif di notifikasi (menggantikan ISO mentah) |
| 11 ★ | **Aksesibilitas** | 2 | Kontras rank #1 `BidderLeaderboard` diperbaiki (`text-ink`), `Tab` fokus jelas, aman buta warna |
| 12 ★ | **Performa & responsif** | 1 | `360px` & `1440px` bersih (0 overflow), `ContractStepper` 360px diperbaiki; catatan kecil: `Navbar` publik overflow `42px` di `768px` |

**Total sementara: 22 / 24** — Diajukan ke pemilik: **YA** (menunggu Gerbang G4).

### 14.4 Status Uji Visual (V-01 s.d. V-14)
- **Terverifikasi otomatis / inspeksi screenshot G1–G4:** **V-03** (identitas visual Pencari Jasa hijau vs Vendor nila), **V-04** (`StatusBadge` pil lembut vs `UrgencyChip` kapsul berbobot), **V-05** (simulasi deuteranopia & protanopia di `G4/audit-*.png`), **V-06** (ubin modul Pasir/Teluk/Karat/Kabut konsisten di sidebar & judul), **V-07** (`RichRow` di daftar), **V-08** (`NextStepBanner` + `SummaryPanel` lengket di `/requester/contracts/301`), **V-09** (360px `BottomTabBar`, `StickyActionBar`, kartu mobile tanpa scroll horizontal), **V-10** (jejak `Tab` keyboard), **V-11** (empty/error SVG per modul), **V-13** (`git diff` batas §2 kosong), **V-14** (landing `/` tidak berubah).
- **Perlu diuji langsung oleh pemilik proyek (interaksi & waktu nyata):** **V-01** (uji lihat 5 detik lalu tutup mata), **V-02** (uji waktu < 10 detik temukan pembayaran Vendor dengan data pembayaran aktif), **V-12** (perbandingan alur T-xx interaktif penuh sebelum/sesudah).

### 14.5 Usulan Data Baru untuk CR Berikutnya
Dicatat di `docs/backend-sync.md` sebagai **Q-31** (`meta.counts_by_status` pada endpoint daftar), **Q-32** (`payments_summary` pada endpoint dashboard), dan **Q-33** (`draft_jobs_count` & `completed_contracts_count` untuk `PipelineRail`).
