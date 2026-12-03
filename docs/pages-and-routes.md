# Halaman, Route & Navigasi

Sumber: dokumen spesifikasi §6, §7, §8. Tampilan: `design.md`. Aturan tampil/sembunyi aksi: `business-rules.md` §6.

## 1. Daftar Route

**Guard:** `Publik` = siapa saja · `Tamu` = hanya yang belum login (`GuestOnly`) · `Login` = `RequireAuth` · `R` = `RequireRole('requester')` · `V` = `RequireRole('vendor')`.

### Publik (layout: `PublicLayout`)

| Route | Halaman | Guard | API |
|---|---|---|---|
| `/` | Beranda | Publik | `GET /categories`, `GET /jobs?per_page=6` |
| `/jobs` | Katalog pekerjaan | Publik | `GET /jobs`, `GET /categories` |
| `/jobs/:id` | Detail pekerjaan (+ panel bid untuk vendor) | Publik | `GET /jobs/{id}`, `POST /jobs/{id}/bids` |
| `/login` | Login | Tamu | `POST /auth/login` |
| `/register` | Registrasi | Tamu | `POST /auth/register` |
| `*` | 404 | Publik | — |

`/forgot-password` **tidak dibuat** (endpoint belum ada di kontrak; `api-contract.md` U-5).

### Pencari Jasa (layout: `DashboardLayout role="requester"`, guard `Login + R`)

| Route | Halaman | API |
|---|---|---|
| `/requester/dashboard` | Dashboard | `GET /requester/dashboard` |
| `/requester/jobs` | Pekerjaan saya (tab status) | `GET /jobs?mine=1` *(lihat catatan)* |
| `/requester/jobs/new` | Buat pekerjaan | `POST /jobs`, `POST /jobs/{id}/publish` |
| `/requester/jobs/:id` | Detail & evaluasi bid | `GET /jobs/{id}`, `GET /jobs/{id}/bids`, `POST /jobs/{id}/cancel`, `POST /jobs/{id}/award` |
| `/requester/jobs/:id/edit` | Edit draft | `PUT /jobs/{id}` |
| `/requester/contracts` | Kontrak & pekerjaan berjalan (tab) | `GET /contracts` |
| `/requester/contracts/:id` | Detail kontrak | `GET /contracts/{id}`, aksi kontrak & pembayaran |
| `/requester/payments` | Pembayaran (lintas kontrak) | `GET /contracts` (+ `payments_summary`) |
| `/requester/history` | Riwayat kerja sama | `GET /contracts?status=closed,cancelled` |
| `/requester/profile` | Profil | `GET /me`, `PUT /me/profile` |
| `/requester/notifications` | Notifikasi *(opsional)* | `GET /notifications` |

> **Catatan "Pekerjaan saya":** kontrak API di dokumen tidak menyebut filter milik sendiri. Diusulkan `GET /jobs?mine=1` (hanya untuk Pencari Jasa login; mengembalikan semua status termasuk `draft`). Catat sebagai Q-01 di `backend-sync.md`. Mock mengikuti usulan ini.

### Vendor (layout: `DashboardLayout role="vendor"`, guard `Login + V`)

| Route | Halaman | API |
|---|---|---|
| `/vendor/dashboard` | Dashboard | `GET /vendor/dashboard` |
| `/vendor/bids` | Penawaran saya | `GET /my/bids` |
| `/vendor/contracts` | Kontrak saya & pekerjaan berjalan (tab) | `GET /contracts` |
| `/vendor/contracts/:id` | Detail kontrak | `GET /contracts/{id}`, aksi kontrak & pembayaran |
| `/vendor/payments` | Pembayaran | `GET /contracts` |
| `/vendor/history` | Riwayat pekerjaan | `GET /contracts?status=closed,cancelled` |
| `/vendor/profile` | Profil vendor | `GET /me`, `PUT /me/profile` |
| `/vendor/notifications` | Notifikasi *(opsional)* | `GET /notifications` |

"Jelajah Pekerjaan" di menu vendor = tautan ke `/jobs` (katalog publik; saat login, Navbar menampilkan tombol "Dashboard").

### Perilaku guard
- Belum login membuka `/requester/*` atau `/vendor/*` → `/login?redirect=<path>`.
- Login tetapi beda peran → arahkan ke dashboard perannya sendiri.
- Sudah login membuka `/login` atau `/register` → ke dashboard perannya.
- Data milik orang lain (403/404 dari API) → `ForbiddenState`/`NotFoundState`, bukan crash.

## 2. Navigasi

### Navbar publik
Logo `APP_NAME` · Cara kerja (`/#cara-kerja`) · Kategori (`/#kategori`) · Pekerjaan (`/jobs`) · FAQ (`/#faq`) · [Masuk] [Daftar] — atau, jika login: **chip peran** + tautan **"Kembali ke dashboard"** + menu pengguna (Profil, Keluar).
Mobile: tombol menu → panel penuh.

### Sidebar & Navigasi Ruang Kerja (`config/navigation.ts`, CR-08)
- **Desktop Sidebar (248px):** judul ruang beraksen peran, item berubin modul (Pasir/Teluk/Karat/Kabut), tinggi 44px, badge hitungan kanan, tombol aksi utama peran (**+ Buat pekerjaan** untuk Pencari Jasa / **Cari pekerjaan** untuk Vendor), dan tombol **Arti warna dan ikon** (`Legend`).
  - *Pencari Jasa:* Lelang (Dashboard · Pekerjaan saya) · Kerja sama (Kontrak & berjalan) · Keuangan (Pembayaran) · Lainnya (Riwayat · Profil · Notifikasi).
  - *Vendor:* Cari & tawar (Dashboard · Jelajah pekerjaan · Penawaran saya) · Kerja sama (Kontrak saya) · Keuangan (Pembayaran) · Lainnya (Riwayat · Profil · Notifikasi).
- **Topbar (64px):** breadcrumb di kiri; chip peran, lonceng notifikasi berbadge, dan menu avatar di kanan.
- **Mobile (`BottomTabBar`):** 4 tujuan utama + tab **Lainnya** (membuka laci berisi Riwayat, Profil, Notifikasi, dan Legenda). Badge tampil di tab.

## 3. Spesifikasi Halaman

### 3.1 Registrasi `/register`
Langkah dalam satu halaman (bukan wizard rumit):
1. **Pilih peran** — dua kartu pilih: *Pencari Jasa* ("Saya butuh pekerjaan dikerjakan") / *Vendor* ("Saya menawarkan jasa").
2. **Pilih jenis profil** — dua opsi segmen: *Perorangan* / *Badan usaha*.
3. **Form:**

| Field | Wajib | Aturan Zod |
|---|---|---|
| `name` (nama pengguna) | Ya | min 3, maks 100 |
| `email` | Ya | format email |
| `password` | Ya | min 8 |
| `password_confirmation` | Ya | harus sama |
| `display_name` | Ya | label menyesuaikan jenis: "Nama lengkap" / "Nama usaha"; vendor boleh nama brand |
| `phone` | Ya | angka, 9–15 digit (boleh diawali `+`/`0`) |
| `address` | Ya | label "Kota/area pekerjaan" (Pencari Jasa) / "Kota/area layanan" (Vendor) |
| `description` | Opsional (Pencari Jasa) / dianjurkan (Vendor) | maks 500; placeholder vendor: "Ringkasan jasa & pengalaman" |

Sukses → ke dashboard sesuai peran. Dokumen pendukung **tidak** ada di MVP (tidak ada verifikasi legal).

### 3.2 Login `/login`
Email + kata sandi. Gagal → pesan generik dari server tanpa membocorkan detail (T-03). Dukung param `redirect`.

### 3.3 Beranda `/` — lihat `design.md` §7.1.

### 3.4 Katalog `/jobs`
- Filter: pencarian `q` (opsional), kategori, lokasi (teks), status (Dibuka/Ditutup), urutan (Segera ditutup / Terbaru / Harga terendah).
- State filter disinkronkan ke **query string** (bisa dibagikan/di-refresh).
- `JobCard`: judul, kategori, lokasi, tenggat selesai, `Countdown`, jumlah bid, harga terendah (versi kecil PriceTag), status.
- Paginasi 12 per halaman. Kosong: "Tidak ada pekerjaan yang cocok. Ubah filter Anda."

### 3.5 Detail pekerjaan `/jobs/:id`
Konten: judul, status, kategori, lokasi/metode kerja, jumlah, tenggat selesai, deskripsi, ruang lingkup, lampiran, pembuat (nama tampilan + jenis profil), `bid_count`. Panel kanan bergantung peran:

| Pengguna | Panel kanan |
|---|---|
| Tamu | PriceTag + ajakan *"Masuk dulu untuk mengajukan penawaran"* (tombol Masuk/Daftar) + ringkasan jumlah penawar (tanpa nama) |
| Vendor, lelang `open` | PriceTag + **BidPanel** (form bid, posisi bid sendiri) + **BidderLeaderboard** (papan penawar polling 10 dtk) |
| Vendor, lelang tidak `open` | PriceTag + status bid sendiri jika ada ("Lelang ditutup") + **BidderLeaderboard** (read-only) |
| Pencari Jasa pemilik | PriceTag + tombol "Kelola pekerjaan" → `/requester/jobs/:id` |
| Pencari Jasa lain | PriceTag saja + info "Hanya Vendor yang dapat mengajukan penawaran" |

Polling tiap 10 dtk saat `open`. Harga batas bawah ditampilkan **hanya bila** `price_floor` non-null.

**BidPanel:** `MoneyInput` nominal + textarea pesan (opsional, maks 300). Petunjuk di bawah nominal dihitung dari `getBidHints` ("Harus lebih rendah dari Rp…"). Submit → `POST /jobs/{id}/bids`. Sukses: toast + refetch + panel "Penawaran Anda: Rp… (posisi terendah / belum terendah)". Error 422: tampilkan `message` + error di field `amount`.

### 3.6 Form pekerjaan `/requester/jobs/new` & `/:id/edit`

| Field | Wajib | Aturan (sumber: dokumen §7.5) |
|---|---|---|
| `title` | Ya | maks 150 |
| `category_id` | Ya | dari `GET /categories` (aktif) |
| `description` | Ya | min 20; tuliskan juga persyaratan khusus di sini |
| `scope_of_work` | Ya | min 20 |
| `quantity` | Bila relevan | integer > 0 |
| `location` | Ya | kota/area atau "Online"/"Pengiriman" |
| `deadline` | Ya | tanggal setelah hari ini |
| `budget_max` | Opsional | integer ≥ `price_floor` bila diisi |
| `price_floor` | Ya | integer **> 0** |
| `ends_at` | Ya | tanggal+jam **setelah sekarang** |
| `reference_file` | Opsional | PDF/JPG/PNG ≤ 5 MB |

Tombol: **Simpan draft** (`POST /jobs`) dan **Publikasikan** (simpan lalu `POST /jobs/{id}/publish`, dengan `ConfirmDialog` ringkasan: "Setelah dipublikasikan, ruang lingkup dan harga tidak dapat diubah."). Teks bantuan kategori: tampilkan "Informasi yang sebaiknya diisi" per kategori (dari dokumen §3) sebagai hint statis di bawah field deskripsi — peta kategori → hint ada di `features/jobs/categoryHints.ts`.

### 3.7 Daftar pekerjaan saya `/requester/jobs`
Tab status: Semua · Draft · Dibuka · Ditutup/Evaluasi · Mendapat vendor (`awarded`+`contracted`) · Tanpa pemenang · Dibatalkan. Kolom: judul, kategori, status, `ends_at`, jumlah bid, harga terendah. Aksi baris: buka detail; draft → Edit.

### 3.8 Detail pekerjaan (pemilik) `/requester/jobs/:id`
- Header + status + `Countdown` bila `open`.
- Panel info pekerjaan (read-only) + tombol sesuai status (`business-rules.md` §6.1): Edit (draft), Publikasikan (draft), Batalkan (open, `ReasonDialog`).
- Bagian **Penawaran**: daftar bid urut termurah (polling saat `open`; read-only). Saat `closed/evaluating`: tombol **Pilih vendor** per baris → `AwardDialog`.
- `AwardDialog`: 2 langkah — (1) ringkasan vendor + harga, pilihan **skema pembayaran** (2 kartu radio: Pelunasan 100% atau DP dengan input persentase 10%–90%, chip cepat 30 / 50 / 70, angka *perkiraan* DP & pelunasan dinamis), bila bid bukan valid termurah → textarea **alasan wajib**; (2) `TypedConfirmDialog` (`award_vendor`) dengan ringkasan vendor, nilai, skema, dan ketik `saya menerima vendor ini` → tombol "Terima vendor". Sukses → ke `/requester/contracts/:id`.
- `no_award`: EmptyState + tombol "Buat pekerjaan baru".
- `awarded`/`contracted`: kartu tautan ke kontrak.
- `cancelled`: tampilkan alasan.

### 3.9 Penawaran saya `/vendor/bids`
Tabel/kartu: pekerjaan (tautan), bid terendah saya, harga terendah saat ini, sisa waktu, **status hasil**: `Memimpin` / `Terlampaui` (lelang `open`); `Menang`/`Tidak menang` (setelah `awarded`/`contracted`, via `is_winner`); `Lelang berakhir` (`cancelled`/`no_award`). Riwayat bid per pekerjaan dapat dibuka (accordion) — bid lama tidak dihapus.

### 3.10 Daftar kontrak `/requester|vendor/contracts`
Tab: Perlu persetujuan (`awaiting_approval`) · Berjalan (`active`,`in_progress`,`awaiting_acceptance`,`revision_requested`) · Menunggu pembayaran (`completed`) · Selesai (`closed`) · Dibatalkan. Kolom: judul, pihak lawan, nilai, tenggat, status, ringkasan pembayaran.

### 3.11 Detail kontrak — `design.md` §7.4. Bagian:
1. **Header + `ContractStepper`.**
2. **Ringkasan kontrak:** pihak (nama tampilan, jenis profil, telepon), pekerjaan (judul, kategori, ruang lingkup, jumlah, lokasi), nilai kesepakatan, jadwal (mulai, tenggat), skema pembayaran + persentase & nominal DP/pelunasan dinamis, lampiran.
3. **Persetujuan:** status & waktu masing-masing pihak; tombol **Setujui kontrak** bila `canApprove` (dengan `TypedConfirmDialog` `approve_contract`: ketik `saya menerima kontrak ini`). Info bila `awaiting_approval`: *"Kontrak aktif setelah kedua pihak menyetujui. Jika Vendor tidak menyetujui, buat permintaan pekerjaan baru."*
4. **Pembayaran** (`PaymentPanel`) — lihat 3.13.
5. **Pekerjaan & pembaruan:** `WorkUpdateTimeline` (terbaru di atas; tipe, penulis, waktu, deskripsi, lampiran). Aksi sesuai peran:
   - Vendor: **Kirim pembaruan** (deskripsi wajib, lampiran opsional), **Kirim hasil pekerjaan** (deskripsi wajib + lampiran wajib). Banner bila menunggu DP: *"Menunggu DP dikonfirmasi sebelum Anda mulai bekerja."*
   - Pencari Jasa saat `awaiting_acceptance`: **Terima hasil** (`ConfirmDialog`) / **Minta perbaikan** (`ReasonDialog`).
   - `revision_requested`: tampilkan alasan perbaikan menonjol; Vendor mengirim hasil ulang.
6. Saat `closed`: banner "Kerja sama selesai. Hasil diterima dan seluruh pembayaran terkonfirmasi."

### 3.12 Profil (bersama)
Tampilkan & ubah: jenis profil (tidak berubah setelah dibuat — tampilkan read-only), nama tampilan, telepon, alamat/lokasi, deskripsi. Email & peran read-only. Foto profil *(opsional)*.

### 3.13 Pembayaran

**`PaymentPanel` (dalam detail kontrak):** daftar baris per tahap — nama tahap, nominal (dari API), status (`StatusBadge`), tanggal/referensi bila ada, tautan bukti. Selalu tampilkan pengingat transfer manual (`design.md` §9.3). Aksi per baris sesuai `getPaymentActions`:

- **Pencari Jasa → `RecordPaymentDialog`:** field `method` (pilihan tetap: "Transfer bank" → `bank_transfer`, "Tunai"/lainnya **tidak** ditawarkan), `transaction_reference` (wajib), `paid_at` (tanggal, wajib, tidak di masa depan), `proof` (wajib, PDF/JPG/PNG). Nominal **ditampilkan** (bukan input). Sukses → status `awaiting_confirmation`.
- **Vendor:** **Konfirmasi sudah diterima** (`ConfirmDialog` menampilkan nominal) atau **Tolak** (`ReasonDialog`, alasan wajib).
- `rejected`: alasan penolakan ditampilkan menonjol + Pencari Jasa dapat **Catat ulang**.

**Halaman `/…/payments`:** tabel per kontrak: pekerjaan, pihak lawan, nilai kontrak, terkonfirmasi, sisa, tahap berikutnya + tombol "Buka kontrak". Memakai `payments_summary`.

### 3.14 Dashboard
Sapaan + ringkasan satu kalimat → **Perlu tindakan Anda** (urut prioritas `lib/priority.ts`) → visual khas peran (`PipelineRail` untuk Pencari Jasa; `PriceGapBar` untuk Vendor) → daftar ringkas (`RichRow`) → kolom samping (Uang bila tersedia + Aktivitas terbaru). Setiap bagian punya EmptyState per modul.

### 3.15 Notifikasi *(opsional)*
Ikon lonceng di topbar (badge jumlah belum dibaca) + halaman daftar; klik membuka objek terkait (`related_type`/`related_id`) dan memanggil `POST /notifications/{id}/read`.

## 4. State Wajib di Setiap Halaman Data

| State | Tampilan |
|---|---|
| Loading | `Skeleton` (bukan spinner layar penuh) |
| Kosong | `EmptyState` dengan ajakan aksi |
| Error | `ErrorState` + "Muat ulang" (403/404 punya varian sendiri) |
| Sukses aksi | Toast + data ter-refetch |
| Aksi berjalan | Tombol `loading`, form `disabled` |
