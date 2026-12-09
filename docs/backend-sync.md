# Sinkronisasi dengan Backend (Laravel)

Dokumen untuk menjaga frontend dan backend tetap selaras selama dibangun terpisah. Untuk tugas kuliah: cukup dipakai sebagai daftar periksa bersama.

## 1. Cara Kerja Selama Backend Belum Siap

1. Frontend berjalan dengan `VITE_USE_MOCK=true` (MSW), mengikuti `api-contract.md`.
2. Kontrak = janji. Tim backend membuat endpoint sesuai kontrak; jika ada yang harus berbeda, **ubah kontrak lebih dulu** (bukan diam-diam di kode).
3. Setelah backend siap (Stage 10), pindah ke `VITE_USE_MOCK=false` dan rekonsiliasi (§5).

## 2. Konfigurasi Dev yang Harus Cocok

| Hal | Frontend | Backend (Laravel) |
|---|---|---|
| Origin dev | Vite `http://localhost:5173` | `http://localhost:8000` |
| Proxy | Vite meneruskan `/api` & `/sanctum` ke `:8000` (tanpa masalah CORS) | — |
| Stateful domain | — | `.env`: `SANCTUM_STATEFUL_DOMAINS=localhost:5173` |
| Cookie | Selalu pakai `localhost` (bukan `127.0.0.1`) | `.env`: `SESSION_DOMAIN=localhost`, `SESSION_SAME_SITE=lax` |
| CORS (jika tanpa proxy) | `withCredentials: true` | `config/cors.php`: `paths` memuat `api/*`, `sanctum/csrf-cookie`; `supports_credentials=true`; `allowed_origins=['http://localhost:5173']` |
| CSRF | Panggil `GET /sanctum/csrf-cookie` sebelum login/register; header `X-XSRF-TOKEN` otomatis | Middleware Sanctum SPA aktif untuk grup `api` |
| Base path | `VITE_API_BASE_URL=/api/v1` | `routes/api.php` prefix `v1` |
| Produksi/demo | Satu domain (build frontend disajikan Laravel) **atau** atur CORS + cookie secure + HTTPS | HTTPS, cookie `Secure`, `HttpOnly`, `SameSite` sesuai |

## 3. Daftar Periksa untuk Tim Backend (agar frontend bisa jalan)

- [ ] Format response `{ data, meta: { timestamp } }`; daftar memakai `meta` pagination (Q-12).
- [ ] Format error `{ message, error_code?, errors? }` + status HTTP sesuai dokumen §12.5.
- [ ] Nama field & nilai enum **persis** seperti `api-contract.md` §2.
- [ ] Uang selalu integer; tidak ada string berformat.
- [ ] `Job` menyertakan `bid_count`, `current_lowest_amount` (dan `my_lowest_bid` untuk vendor login).
- [ ] Vendor **tidak** bisa membaca `GET /jobs/{id}/bids` (403/404); pemilik bisa.
- [ ] Bid divalidasi di dalam database transaction (floor, max, lebih rendah dari terendah, `ends_at` memakai waktu server, bukan pemilik pekerjaan).
- [ ] `POST /jobs/{id}/award` membuat kontrak **dan** catatan `payments` awal (`not_due`).
- [ ] Nominal `payments.amount` dihitung backend; endpoint pembayaran **tidak** menerima `amount` dari klien.
- [ ] Penutupan kontrak (`closed`) otomatis saat hasil diterima & semua pembayaran wajib `confirmed`.
- [ ] URL file privat (`*_url`) dilayani endpoint yang memeriksa izin (Q-05).

## 4. Pertanyaan Terbuka & Usulan (Q-xx)

Status: `OPEN` / `DISEPAKATI` / `DITOLAK`. Saat disepakati, perbarui `api-contract.md` dan tulis keputusan di kolom Keputusan.

| ID | Topik | Masalah/usulan | Pilihan sementara frontend | Status | Keputusan |
|---|---|---|---|---|---|
| Q-01 | Bentuk request/response, `PUT` multipart, filter `mine` | Dokumen hanya mendaftar endpoint, tidak bentuk body. Update job dengan file via PUT multipart tak terbaca Laravel; "Pekerjaan saya" butuh filter milik sendiri | Pakai kontrak di `api-contract.md`; `POST /jobs/{id}` + `_method=PUT`; `GET /jobs?mine=1` | OPEN | |
| Q-02 | Register → auto-login? | Apakah `POST /auth/register` langsung membuat sesi? | Ya; frontend langsung `GET /me` | OPEN | |
| Q-03 | Pemilihan skema pembayaran | Dokumen: kontrak memuat `payment_scheme` tetapi form pekerjaan tak punya field skema | Dipilih Pencari Jasa saat award (`AwardBody.payment_scheme`) | OPEN | |
| Q-04 | Pembulatan DP total ganjil & rumus persentase | Rumus pembulatan DP persentase bebas | `dp_amount = floor(total * dp_percent / 100)`; `final_amount = total - dp_amount` | DISEPAKATI | Rumus floor integer Rupiah dipakai konsisten |
| Q-05 | Akses file privat | Dokumen: file diakses lewat endpoint ber-izin, namun tak ada di katalog | Resource mengembalikan `*_url` siap pakai (ber-izin, cookie sesi) | OPEN | |
| Q-06 | Detail kontrak | Tidak ada `GET` untuk `work_updates`; daftar kontrak butuh ringkasan bayar | `GET /contracts/{id}` menyertakan `work_updates`; daftar & detail menyertakan `payments_summary` | OPEN | |
| Q-07 | Tolak/batal kontrak | Dokumen menyebut kontrak batal jika Vendor tak setuju & pembatalan setelah aktif, tanpa endpoint | Tidak ada tombol; info arahan buat pekerjaan baru | OPEN | |
| Q-08 | Tidak memilih siapa pun / tolak bid | `no_award` saat ada bid, status bid `rejected` tak punya endpoint | Hanya `no_award` otomatis (tanpa bid); bid `rejected` hanya ditampilkan | OPEN | |
| Q-09 | Hapus draft | Dokumen: DELETE hanya untuk draft, tak ada di katalog | Tidak ada tombol hapus | OPEN | |
| Q-10 | `in_progress` & gerbang DP | Kapan `active → in_progress`? Apakah backend menolak update vendor sebelum DP `confirmed`? | Otomatis saat update pertama; frontend juga menyembunyikan form sampai DP `confirmed` | OPEN | |
| Q-11 | Visibilitas `price_floor` | Dokumen: floor tampil "jika dibuka" | Tampil hanya bila non-null | OPEN | |
| Q-12 | Format pagination | Tidak ditentukan | `meta.current_page/last_page/per_page/total` | OPEN | |
| Q-13 | Halaman pembayaran agregat | Tidak ada `GET /payments` | Pakai `GET /contracts` + `payments_summary` | OPEN | |
| Q-14 | Batas file | Dokumen: "batas wajar" | PDF/JPG/JPEG/PNG, 5 MB | OPEN | |
| Q-15 | Lupa kata sandi | Dokumen: "bila diaktifkan"; endpoint tidak ada | Halaman tidak dibuat | OPEN | |
| Q-16 | "Persyaratan khusus" pekerjaan | Disebut §3.1 tetapi tak ada kolom di `jobs` | Ditulis di `description`/`scope_of_work` | OPEN | |
| Q-17 | `closed` → `evaluating` | Siapa/kapan transisinya (otomatis saat `ends_at`, atau saat pemilik membuka)? | UI memperlakukan `closed` = `evaluating` | OPEN | |
| Q-18 | Field ringkasan lelang | `bid_count`, `current_lowest_amount`, `my_lowest_bid`, `is_winner` | Diasumsikan ada (kontrak §2) | OPEN | |
| Q-19 | Notifikasi | Opsional di dokumen | Dibangun hanya jika waktu ada (S9-04) | OPEN | |
| Q-20 | Catat ulang setelah `rejected` | Satu stage unik per kontrak: apakah POST ulang memperbarui catatan yang sama? | Ya; POST ulang dengan `stage` yang sama | OPEN | |
| Q-21 | Migrasi kolom `contracts.dp_percent` (CR-02) | Kolom baru `dp_percent` (smallint, nullable) pada tabel `contracts`, rename enum `dp_50_50` → `dp_percentage` | Data lama diset `dp_percent = 50`. Check constraint 10..90 saat `dp_percentage`, `NULL` saat `full_after_completion` | OPEN | Usulan CR-02 |
| Q-22 | Validasi persentase DP backend (CR-02) | Validasi nilai persentase DP harus bilangan bulat 10..90 | Backend memvalidasi dan mengembalikan 422 `DP_PERCENT_INVALID` bila di luar 10..90 | OPEN | Usulan CR-02 |
| Q-23 | Nilai `payments.amount` skema DP (CR-02) | Pembuatan catatan pembayaran awal `dp` dan `final` | Dihitung dengan rumus D3; `dp` + `final` selalu tepat sama dengan `total_price` | OPEN | Usulan CR-02 |
| Q-24 | Endpoint baru `GET /jobs/{id}/bidders` (CR-03) | Akses untuk semua Vendor login dan Pencari Jasa pemilik (Tamu 401, Pencari Jasa lain 403) | 1 baris per vendor urut `amount` naik, status `open`/`closed`/`evaluating`/`awarded`/`contracted`/`cancelled`/`no_award` | OPEN | Usulan CR-03 |
| Q-25 | Penyamaran `display_name` penawar (CR-03) | Apakah `display_name` di papan penawar perlu disamarkan (misal "Kat••••• B••")? | Default: nama tampilan asli (`PublicParty.display_name`). Jika perlu disamarkan, cukup diubah dari backend | OPEN | Usulan CR-03 |
| Q-26 | Privasi payload `bidders` (CR-03) | Payload **tidak boleh** memuat `message`, `vendor_id`, kontak, alamat, atau bid `superseded` | Frontend memverifikasi via tab Network | OPEN | Usulan CR-03 |
| Q-27 | Endpoint notifikasi wajib (CR-05) | `GET /notifications/unread-summary` (`{ total, by_menu }`), `POST /notifications/read-all`, dan field `menu: MenuKey \| null` pada `AppNotification` | Polling 30 dtk di frontend; membuka objek terkait menandai notifikasi terbaca | OPEN | Usulan CR-05 |
| Q-28 | `needs_action[]` pada dashboard (CR-05) | Kedua endpoint dashboard mengembalikan `needs_action: ActionItem[]` | Menggantikan penurunan sisi klien untuk daftar "Perlu tindakan Anda" | OPEN | Usulan CR-05 |
| Q-29 | Peristiwa notifikasi server-side (CR-05) | Notifikasi dibuat server-side untuk peristiwa bid baru, terlampaui, lelang ditutup, terpilih, kontrak menunggu/aktif, progres/hasil, revisi, pembayaran | Daftar lengkap di CR-05 §4.3 | OPEN | Usulan CR-05 |
| Q-30 | Statistik kategori pada `GET /categories` (CR-04) | Tambah field opsional `open_jobs_count: number` dan `lowest_current_amount: number \| null` | Jika belum tersedia di backend, kartu bento kategori menyembunyikan angkanya | OPEN | Usulan CR-04 |
| Q-31 | Hitungan tab `counts_by_status` pada daftar (CR-08) | Endpoint `GET /requester/jobs`, `GET /vendor/bids`, `GET /contracts` mengembalikan `meta.counts_by_status` per tab status | Saat ini tab hanya menampilkan jumlah pada tab aktif dari `meta.total` | OPEN | Usulan CR-08 |
| Q-32 | Ringkasan keuangan `payments_summary` di dashboard (CR-08) | Endpoint `GET /requester/dashboard` & `GET /vendor/dashboard` mengembalikan `payments_summary` (`total_confirmed`, `pending_amount`, `pending_count`) | Widget "Uang" di dashboard disembunyikan sementara sampai field tersedia | OPEN | Usulan CR-08 |
| Q-33 | Hitungan lengkap `PipelineRail` dashboard Pencari Jasa (CR-08) | Endpoint `GET /requester/dashboard` mengembalikan `draft_jobs_count` dan `completed_contracts_count` | Saat ini tahapan Draft & Selesai pada `PipelineRail` menampilkan `—` | OPEN | Usulan CR-08 |
| Q-34 | Batas waktu memilih vendor 2×24 jam | Backend menegakkan batas waktu 48 jam setelah `ends_at` untuk `POST /jobs/{id}/award` (dan opsional `evaluation_deadline` di `Job`) | Frontend menghitung `ends_at + 48 jam` untuk countdown bila field belum ada | OPEN | Revisi aturan bisnis |
| Q-35 | Batas waktu kirim bukti DP 24 jam | Backend menegakkan batas waktu 24 jam setelah `approved_at` untuk kirim bukti DP (dan opsional `dp_due_at` di `Contract`/`Payment`) | Frontend menghitung `approved_at + 24 jam` untuk countdown bila field belum ada | OPEN | Revisi aturan bisnis |
| Q-36 | Batas waktu pelunasan / pembayaran 100% 24 jam | Backend menegakkan batas waktu 24 jam setelah `completed_at` untuk kirim bukti & konfirmasi pelunasan / pembayaran 100% | Frontend menghitung `completed_at + 24 jam` untuk countdown bila field belum ada | OPEN | Revisi aturan bisnis |
| Q-37 | Batas waktu persetujuan kontrak 2×24 jam & aksi kedaluwarsa | Backend menegakkan batas 48 jam setelah `created_at` untuk `awaiting_approval`, serta menyediakan endpoint perpanjang 2 hari (`POST /contracts/{id}/extend-approval`), batalkan kontrak & pilih vendor lain, atau batalkan pekerjaan | Frontend menampilkan countdown `created_at + 48 jam` dan 3 opsi tindakan untuk Pencari Jasa saat waktu habis | OPEN | Revisi aturan bisnis |

## 5. Rekonsiliasi Saat Integrasi (S10-02)

Untuk **setiap endpoint**:
1. Panggil dari frontend (mock mati) atau Postman.
2. Bandingkan bentuk JSON dengan `api-contract.md`.
3. Jika beda → tentukan siapa yang berubah (kontrak/backend), perbarui `api-contract.md` + `src/types/api.ts` + handler mock, lalu isi tabel di bawah.
4. Ulangi skenario terkait di `testing.md`.

### Log Ketidaksesuaian

| Tanggal | Endpoint | Di kontrak | Di backend | Diputuskan | Status |
|---|---|---|---|---|---|
| | | | | | |

## 6. Kapan Frontend Perlu Menanyakan Backend

- Butuh field/endpoint yang tidak ada di `api-contract.md` (→ tulis di §4 sebagai Q baru).
- Kode error baru yang perlu pesan khusus (→ tambah ke peta `error_code` di `api-contract.md` §6).
- Status/enum baru muncul di respons (→ jangan crash: tampilkan label netral + catat).
