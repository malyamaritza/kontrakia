# Pengujian & Kriteria Penerimaan (Frontend)

Pengujian bersifat **manual terpandu** (cukup untuk tugas kuliah). Skenario T-xx diambil dari dokumen spesifikasi §14.1 dan diterjemahkan ke langkah di UI. Jalankan dua kali: **mode mock** (`VITE_USE_MOCK=true`) lalu **backend nyata** (Stage 10).

Prioritas: **Kritis** (wajib lolos sebelum demo) · Tinggi · Sedang.

Kolom hasil: isi `OK` / `GAGAL` / `-` (belum diuji) dan tanggal. Catat bug di `progress.md` → Deviasi & Pertanyaan.

## 1. Quality Gate Otomatis (setiap task)

```bash
npm run typecheck && npm run lint && npm run build
```

## 2. Akun Uji (mock)

| Peran | Jenis | Email | Password |
|---|---|---|---|
| Pencari Jasa | perorangan | `rina@contoh.test` | `password123` |
| Pencari Jasa | usaha | `kantor@contoh.test` | `password123` |
| Vendor | perorangan | `budi@contoh.test` | `password123` |
| Vendor | usaha | `katering@contoh.test` | `password123` |

Tips: gunakan dua jendela (satu normal, satu incognito) agar bisa login sebagai Pencari Jasa dan Vendor bersamaan.

## 3. Skenario Fungsional

| ID | Prioritas | Skenario | Langkah di UI | Hasil yang diharapkan | Mock | Backend |
|---|---|---|---|---|---|---|
| T-01 | Tinggi | Daftar Pencari Jasa perorangan | `/register` → pilih Pencari Jasa → Perorangan → isi form | Masuk ke `/requester/dashboard`; `GET /me` berisi `role=requester`, `entity_type=individual` | | |
| T-02 | Tinggi | Daftar Vendor badan usaha | `/register` → Vendor → Badan usaha → isi form | Masuk ke `/vendor/dashboard`; `entity_type=business` | | |
| T-03 | Tinggi | Login benar & salah | `/login` dengan sandi benar; lalu sandi salah | Benar → dashboard. Salah → pesan umum, tanpa membocorkan apakah email ada | | |
| T-04 | Tinggi | Buat pekerjaan lengkap | Login Pencari Jasa → Buat pekerjaan → isi semua field wajib → Simpan draft → Publikasikan | Draft tersimpan lalu status `open`; muncul di `/jobs` | | |
| T-05 | **Kritis** | Bid Rp0 atau negatif | Login Vendor → detail pekerjaan `open` → isi `0` / `-1000` | Ditolak (validasi form + error server); tidak ada bid baru di "Penawaran saya" | | |
| T-06 | **Kritis** | Bid sama/lebih tinggi dari terendah | Isi nominal = harga terendah, lalu lebih tinggi | Ditolak dengan alasan ("harus lebih rendah dari…"); harga terendah tak berubah | | |
| T-07 | **Kritis** | Bid setelah lelang habis | Buka pekerjaan yang `ends_at` lewat (atau tunggu countdown habis) | Form nonaktif / server menolak (`AUCTION_CLOSED`); tampil "Lelang ditutup" | | |
| T-08 | **Kritis** | Vendor membuka daftar bid Pencari Jasa lain | Login Vendor → coba `/requester/jobs/:id` dan panggil `GET /jobs/{id}/bids` lewat URL/devtools | Diarahkan ke dashboard vendor / `ForbiddenState`; tidak ada data bid vendor lain | | |
| T-09 | Tinggi | Pilih bid terendah yang memenuhi syarat | Login pemilik → pekerjaan `closed` → Pilih vendor (termurah) → pilih skema → konfirmasi | Kontrak dibuat `awaiting_approval`; pekerjaan `awarded` | | |
| T-10 | Tinggi | Satu pihak belum setuju | Hanya Pencari Jasa menekan Setujui | Kontrak tetap `awaiting_approval`; Vendor tampil "menunggu" | | |
| T-11 | Tinggi | Kedua pihak setuju | Vendor juga menyetujui | Kontrak `active`; skema pembayaran tampil sesuai pilihan | | |
| T-12 | Tinggi | Minta perbaikan | Vendor kirim hasil → Pencari Jasa Minta perbaikan (alasan) | Status `revision_requested`; alasan terlihat oleh Vendor | | |
| T-13 | Tinggi | Terima hasil | Vendor kirim ulang → Pencari Jasa Terima hasil | Kontrak `completed`; pembayaran akhir menjadi `awaiting_payment` | | |
| T-14 | **Kritis** | Skema `full_after_completion` | Selesaikan alur dengan skema ini | Hanya 1 pembayaran 100%, terbuka setelah hasil diterima; kontrak `closed` setelah `confirmed` | | |
| T-15 | **Kritis** | Skema `dp_50_50` | Selesaikan alur dengan skema ini | DP 50% terbuka setelah kontrak aktif; Vendor baru bisa kirim pembaruan setelah DP `confirmed`; pelunasan 50% terbuka setelah hasil diterima; `closed` setelah keduanya `confirmed` | | |
| T-16 | **Kritis** | Vendor konfirmasi bukti pembayaran | Pencari Jasa catat pembayaran + bukti → Vendor Konfirmasi | Payment `confirmed`; ringkasan (terkonfirmasi/sisa) berubah | | |
| T-17 | **Kritis** | Pembayaran melebihi nilai kontrak | Coba catat pembayaran untuk tahap yang sudah `confirmed` / manipulasi lewat devtools | Server menolak; UI tidak menyediakan input nominal | | |
| T-18 | Sedang | Upload file tak diizinkan | Pilih `.exe`/`.docx` atau file > 5 MB | Ditolak di UI dengan pesan jelas; jika lolos ke server, error server tampil | | |

## 4. Skenario Tambahan Khusus Frontend

| ID | Prioritas | Skenario | Hasil yang diharapkan | Mock | Backend |
|---|---|---|---|---|---|
| F-01 | Kritis | Pembayaran **manual**, tanpa gateway | Tidak ada pembayaran online/redirect ke gateway; pengingat "transfer di luar aplikasi" tampil | | |
| F-02 | Kritis | Tidak ada token/sesi di `localStorage`/`sessionStorage` | Devtools → Application: tidak ada kunci auth | | |
| F-03 | Kritis | Guard peran | Vendor membuka `/requester/*` dan sebaliknya → diarahkan; tamu membuka `/requester/*` → `/login?redirect=` | | |
| F-04 | Tinggi | Refresh halaman tetap login | F5 di dashboard → tetap login (`GET /me`) | | |
| F-05 | Tinggi | Pembatalan pekerjaan wajib alasan | Batalkan tanpa alasan → tombol nonaktif/validasi; dengan alasan → `cancelled` | | |
| F-06 | Tinggi | Bid bukan termurah butuh alasan | Pilih bid non-termurah tanpa alasan → ditolak; dengan alasan → kontrak dibuat | | |
| F-07 | Tinggi | Penolakan pembayaran | Vendor Tolak (alasan) → Pencari Jasa melihat alasan & bisa catat ulang; kontrak belum `closed` | | |
| F-08 | Tinggi | Countdown memakai waktu server | Ubah jam perangkat → countdown tidak melompat signifikan (selisih mengikuti offset server) | | |
| F-09 | Tinggi | Polling harga terendah | Dua jendela: Vendor A tawar → jendela Vendor B/pemilik melihat harga terendah berubah ≤ 10–15 dtk | | |
| F-10 | Sedang | Tidak ada data privat di halaman publik | Katalog & detail publik tanpa telepon/email/alamat peserta | | |
| F-11 | Sedang | Responsif 360px | Semua halaman utama tanpa scroll horizontal body; tabel → kartu | | |
| F-12 | Sedang | State halaman | Loading skeleton, kosong, error (matikan jaringan), 403, 404 tampil benar | | |
| F-13 | Sedang | Aksesibilitas dasar | Navigasi keyboard di form & dialog; fokus terlihat; label ada | | |
| F-14 | Sedang | Format uang | Semua uang `Rp1.250.000`, tabular; nilai terkirim integer (cek tab Network) | | |
| F-15 | Sedang | Edit hanya draft | Pekerjaan `open` tidak menampilkan tombol Edit; ada info untuk batalkan & buat baru | | |

## 5. Kriteria Penerimaan MVP Frontend

Selaras dokumen §14.2:

- [ ] Pengguna dapat mendaftar sebagai Pencari Jasa atau Vendor, perorangan maupun badan usaha.
- [ ] Pencari Jasa dapat membuat dan mempublikasikan pekerjaan sederhana.
- [ ] Vendor melihat pekerjaan dan mengirim penawaran yang memenuhi aturan; penawaran tidak valid ditolak dengan alasan.
- [ ] Pencari Jasa meninjau penawaran dan memilih **satu** Vendor.
- [ ] Kontrak aktif hanya setelah disetujui kedua pihak.
- [ ] Vendor mengirim pembaruan & bukti selesai; Pencari Jasa menerima atau meminta perbaikan.
- [ ] Hanya dua skema pembayaran yang tersedia; pembayaran dicatat **manual** dan dikonfirmasi Vendor.
- [ ] Kontrak berstatus selesai hanya setelah hasil diterima dan semua pembayaran wajib terkonfirmasi.
- [ ] Pengguna tidak dapat mengakses pekerjaan/kontrak/file milik pihak lain lewat UI.

## 6. Pengujian Nonfungsional Dasar

| Area | Target |
|---|---|
| Responsif | Desktop & layar ponsel |
| Validasi | Validasi awal di frontend; backend tetap sumber kebenaran, error server tampil benar |
| Keandalan klik ganda | Tombol submit bid & pembayaran `disabled` saat proses; tidak terkirim dua kali |
| Kinerja | Daftar memakai pagination; tidak ada polling saat status bukan `open` |
| Keterlacakan | Riwayat pembaruan kerja & bid lama tetap terlihat |

## 7. Unit Test (opsional, ringan)

Hanya fungsi murni (Vitest):
- `formatRupiah` (mis. `1250000` → `Rp1.250.000`).
- `getBidHints` dan validator bid.
- `estimateDp/estimateFinal` (total genap & ganjil).
- `getContractActions` / `getPaymentActions` untuk setiap kombinasi status × peran (tabel di `business-rules.md` §6).

## 8. Skrip Demo 5 Menit (untuk presentasi)

1. Pencari Jasa (usaha) membuat pekerjaan "50 nasi kotak" dan mempublikasikannya.
2. Vendor A menawar Rp1.300.000, Vendor B menawar Rp1.250.000 → tunjukkan bid yang tidak lebih rendah ditolak.
3. Lelang ditutup (gunakan pekerjaan seed yang sudah `closed`) → Pencari Jasa memilih vendor, skema DP 50%.
4. Kedua pihak menyetujui kontrak → Pencari Jasa mencatat DP + bukti → Vendor mengonfirmasi.
5. Vendor mengirim hasil → Pencari Jasa meminta perbaikan sekali → Vendor kirim ulang → hasil diterima.
6. Pelunasan 50% dicatat & dikonfirmasi → kontrak `closed`.
