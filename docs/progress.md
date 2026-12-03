# Progress Tracker

> **Satu-satunya tempat status proyek.** Agent wajib memperbarui file ini di akhir setiap task dan setiap sesi.
> Detail tiap task: `docs/roadmap.md` (ID sama).

- Dibuat: 2026-11-24
- Terakhir diperbarui: 2026-11-25
- **Stage aktif:** S10 (Selesai pada mode mock; S10-01 & S10-02 DEFERRED)
- **Task berikutnya:** S10-01 (menunggu backend siap)
- Mode data saat ini: `mock` _(ubah menjadi `backend` setelah backend Laravel siap & S10-01 dijalankan)_

**Status yang dipakai:** `TODO` · `DOING` · `DONE` · `DEFERRED` (sengaja ditunda/opsional) · `BLOCKED` (tulis alasan di bagian Blocker)

## 1. Ringkasan Stage

| Stage | Nama | Status | Task selesai | Tanggal selesai |
|---|---|---|---|---|
| S0 | Setup & fondasi | DONE | 10/10 | 2026-11-24 |
| S1 | Design system & layout | DONE | 6/6 | 2026-11-24 |
| S2 | Autentikasi & profil | DONE | 7/7 | 2026-11-24 |
| S3 | Halaman publik | DONE | 6/6 | 2026-11-24 |
| S4 | Pencari Jasa: pekerjaan | DONE | 6/6 | 2026-11-24 |
| S5 | Vendor: lelang & penawaran | DONE | 6/6 | 2026-11-24 |
| S6 | Evaluasi & kontrak | DONE | 7/7 | 2026-11-24 |
| S7 | Pelaksanaan pekerjaan | DONE | 6/6 | 2026-11-24 |
| S8 | Pembayaran manual | DONE | 8/8 | 2026-11-24 |
| S9 | Dashboard, riwayat & polish | DONE | 8/8 | 2026-11-24 |
| S10 | Integrasi backend & QA | DONE | 4/6 (2 deferred) | 2026-11-25 |

## 2. Checklist Task

Cara memakai: ubah `[ ]` → `[x]` saat task **DONE** (quality gate lulus). Untuk `DEFERRED`/`BLOCKED`, tulis di kolom catatan di samping.

### S0 — Setup & fondasi
- [x] S0-01 Proyek Vite + React + TS, salin AGENTS.md & docs
- [x] S0-02 Dependency + script (`typecheck`, `lint`, `test`)
- [x] S0-03 Tailwind v4 + token + font + alias `@`
- [x] S0-04 ESLint + Prettier + struktur folder
- [x] S0-05 Env & constants
- [x] S0-06 `lib/http.ts` (Axios, interceptor, waktu server) + `lib/errors.ts`
- [x] S0-07 QueryClient + `qk` + providers
- [x] S0-08 `types/api.ts` + `lib/format.ts`
- [x] S0-09 MSW + db + seed + handler categories/csrf
- [x] S0-10 Router: semua route placeholder

### S1 — Design system & layout
- [x] S1-01 Primitif UI
- [x] S1-02 Komponen shared (MoneyText, StatusBadge, Countdown, PriceTag, state components, dst.)
- [x] S1-03 ConfirmDialog, ReasonDialog, FileUpload, FileLink
- [x] S1-04 PublicLayout (Navbar + Footer)
- [x] S1-05 DashboardLayout (Sidebar, topbar, drawer)
- [x] S1-06 Halaman dev `/__styleguide`

### S2 — Autentikasi & profil
- [x] S2-01 Mock auth & profil
- [x] S2-02 Service + hook auth
- [x] S2-03 Guard (RequireAuth, RequireRole, GuestOnly)
- [x] S2-04 Halaman Register
- [x] S2-05 Halaman Login + Logout
- [x] S2-06 ProfilePage bersama
- [x] S2-07 Dashboard placeholder per peran

### S3 — Halaman publik
- [x] S3-01 Mock + hook jobs (daftar & detail)
- [x] S3-02 JobCard
- [x] S3-03 Katalog `/jobs` (filter + query string + pagination)
- [x] S3-04 Detail `/jobs/:id` (panel per peran, polling)
- [x] S3-05 Beranda
- [x] S3-06 Halaman 404

### S4 — Pencari Jasa: pekerjaan
- [x] S4-01 Mock + hook CRUD/publish/cancel
- [x] S4-02 JobForm + validasi
- [x] S4-03 Halaman buat (draft & publikasi)
- [x] S4-04 Halaman edit draft
- [x] S4-05 Daftar pekerjaan saya (tab)
- [x] S4-06 Detail pemilik + batalkan

### S5 — Vendor: lelang & penawaran
- [x] S5-01 Mock bid (aturan lengkap) + `my/bids`
- [x] S5-02 BidPanel + BidForm + hint + mapping error
- [x] S5-03 Penutupan lelang di UI
- [x] S5-04 Panel "Penawaran Anda"
- [x] S5-05 Halaman `/vendor/bids`
- [x] S5-06 Requester tidak melihat form bid

### S6 — Evaluasi & kontrak
- [x] S6-01 Mock bids pemilik, award, contracts, approve
- [x] S6-02 BidList evaluasi
- [x] S6-03 AwardDialog
- [x] S6-04 Daftar kontrak
- [x] S6-05 Detail kontrak + persetujuan + stepper
- [x] S6-06 UI `no_award` / `awarded` / `contracted`
- [x] S6-07 `permissions.ts` (+ unit test opsional)

### S7 — Pelaksanaan pekerjaan
- [x] S7-01 Mock updates, request-revision, accept-completion
- [x] S7-02 WorkUpdateTimeline
- [x] S7-03 Form pembaruan & hasil (vendor)
- [x] S7-04 Gerbang DP + banner
- [x] S7-05 Terima hasil / minta perbaikan (Pencari Jasa)
- [x] S7-06 Tampilan revisi & kirim ulang

### S8 — Pembayaran manual
- [x] S8-01 Mock payments (nominal dari backend/mock) + auto-close
- [x] S8-02 PaymentPanel
- [x] S8-03 RecordPaymentDialog
- [x] S8-04 Konfirmasi / tolak (vendor)
- [x] S8-05 Alur rejected → catat ulang
- [x] S8-06 Banner `closed` + stepper selesai
- [x] S8-07 Halaman pembayaran kedua peran
- [x] S8-08 Verifikasi dua skema end-to-end

### S9 — Dashboard, riwayat & polish
- [x] S9-01 Dashboard Pencari Jasa
- [x] S9-02 Dashboard Vendor
- [x] S9-03 Riwayat kedua peran
- [x] S9-04 Notifikasi
- [x] S9-05 Audit responsif
- [x] S9-06 Audit state & aksesibilitas
- [x] S9-07 Rapikan copywriting
- [x] S9-08 Cetak ringkasan kontrak

### S10 — Integrasi backend & QA
- [ ] S10-01 Sambung backend nyata (proxy, CSRF, login) `[DEFERRED: menunggu backend]`
- [ ] S10-02 Rekonsiliasi kontrak API `[DEFERRED: menunggu backend]`
- [x] S10-03 Jalankan checklist `testing.md`
- [x] S10-04 Perbaikan bug temuan
- [x] S10-05 README + build final
- [x] S10-06 Persiapan demo

## 3. Log Sesi

Tambah satu baris **baru di bawah** setiap akhir sesi.

| Tanggal | Stage / Task | Ringkasan yang dikerjakan | Quality gate | Catatan |
|---|---|---|---|---|
| 2026-11-24 | S0 / S0-01 s.d. S0-10 | Setup fondasi proyek (Vite, TS, Tailwind v4 + tokens, ESLint, Prettier, struktur folder, env/constants, http + errors, QueryClient, format util, MSW v2, router dengan placeholder untuk semua route) | typecheck OK \| lint OK \| test OK \| build OK | Seluruh acceptance criteria Stage S0 terpenuhi dan teruji |
| 2026-11-24 | S1 / S1-01 s.d. S1-06 | Design system & layout: 15 primitif UI, komponen shared & PriceTag khas, modal & dialog alasan/konfirmasi, upload & link file, PublicLayout & DashboardLayout (sidebar/drawer per peran), serta halaman dev styleguide `/__styleguide` | typecheck OK \| lint OK \| test OK \| build OK | Responsif 360px & 1280px terverifikasi |
| 2026-11-24 | S2 / S2-01 s.d. S2-07 | Autentikasi & profil: mock handler (login/register/logout/me/profile), service & hooks, guard (RequireAuth, RequireRole, GuestOnly), halaman Register, Login + Logout, ProfilePage bersama, dan Dashboard placeholder per peran | typecheck OK \| lint OK \| test OK \| build OK | Autentikasi Sanctum cookie berbasis memori terverifikasi |
| 2026-11-24 | S3 / S3-01 s.d. S3-06 | Halaman publik: mock GET /jobs & /jobs/:id, hook data fetching + polling, JobCard, katalog /jobs sinkron query params & pagination, detail pekerjaan /jobs/:id dengan panel dinamis per peran (mobile PriceTag di atas), Beranda lengkap (hero, tumpukan bid animasi, pain points, cara kerja, kategori, pekerjaan terbaru, skema pembayaran, FAQ, CTA), dan halaman 404 | typecheck OK \| lint OK \| test OK \| build OK | Tidak ada kontak privat terekspos ke publik |
| 2026-11-24 | S4 / S4-01 s.d. S4-06 | Pencari Jasa (Pekerjaan): mock CRUD /jobs, publish, cancel (alasan min 10 karakter), GET /jobs?mine=1, JobForm lengkap (validasi Zod floor > 0 & budget_max >= floor, hint per kategori, MoneyInput, file upload), halaman buat baru, edit draft, daftar tab status, serta detail pemilik dengan aksi publikasi dan pembatalan | typecheck OK \| lint OK \| test OK \| build OK | T-04 dan aturan batas harga terverifikasi |
| 2026-11-24 | S5 / S5-01 s.d. S5-06 | Vendor (Lelang & Penawaran): penegakan aturan lelang lengkap di mock (floor, max, strictly lower, pencegahan bid pekerjaan sendiri, lelang tertutup), BidPanel + BidForm di detail pekerjaan dengan getBidHints & mapping error 422, penutupan lelang otomatis di UI, panel status penawaran Anda (Memimpin/Terlampaui), halaman /vendor/bids dengan pagination, dan proteksi form bid untuk peran Pencari Jasa | typecheck OK \| lint OK \| test OK \| build OK | T-05 sampai T-07 terverifikasi |
| 2026-11-24 | S6 / S6-01 s.d. S6-07 | Evaluasi & Kontrak: mock award (/jobs/:id/award), no-award (/jobs/:id/no-award), GET & detail kontrak (/contracts, /contracts/:id), persetujuan (/contracts/:id/approve), evaluasi penawaran BidList dengan pemeringkatan harga & highlight termurah, AwardDialog dengan 2 skema pembayaran (DP 50% vs Pelunasan 100%) & validasi alasan jika bukan termurah, daftar kontrak kedua peran (RequesterContractsPage & VendorContractsPage dengan tab status), detail kontrak dengan ContractStepper (5 tahap), ApprovalStatus kedua pihak, ContractSummary (pihak, ruang lingkup, jadwal, nilai kontrak), banner no-award/awarded/contracted, serta permissions.ts terpusat (+ unit test) | typecheck OK \| lint OK \| test OK \| build OK | Alur award -> persetujuan dua pihak -> status kontrak active terverifikasi |
| 2026-11-24 | S7 / S7-01 s.d. S7-06 | Pelaksanaan Pekerjaan: mock updates (/contracts/:id/updates), request-revision (/contracts/:id/request-revision), accept-completion (/contracts/:id/accept-completion), WorkUpdateTimeline riwayat pengerjaan terbaru di atas, WorkSubmissionForm (kirim progres berkala & serah terima hasil dengan validasi lampiran berkas wajib), penegakan Gerbang DP (banner tunggu konfirmasi DP sebelum bekerja), aksi Pencari Jasa (Terima Hasil dengan ConfirmDialog & Minta Perbaikan dengan ReasonDialog saat awaiting_acceptance), serta visualisasi permintaan revisi aktif | typecheck OK \| lint OK \| test OK \| build OK | Alur pelaksanaan -> serah terima hasil -> minta revisi -> kirim ulang -> terima hasil (status completed) terverifikasi |
| 2026-11-24 | S8 / S8-01 s.d. S8-08 | Pembayaran Manual: mock payments (GET/POST /contracts/:id/payments, /payments/:id/confirm, /payments/:id/reject dengan nominal dihitung mock dan auto-close saat seluruh pembayaran confirmed), PaymentPanel pada detail kontrak (tahap, nominal, status, tautan bukti transfer, pengingat transfer manual di luar aplikasi), RecordPaymentDialog untuk Pencari Jasa (metode transfer bank tetap, referensi, tanggal, bukti wajib tanpa input nominal), aksi Vendor konfirmasi penerimaan dana (ConfirmDialog menampilkan nominal) & tolak (ReasonDialog alasan wajib), penanganan rejected dengan banner catatan & catat ulang, banner closed saat kontrak tuntas, serta halaman ringkasan pembayaran per kontrak kedua peran (/requester/payments & /vendor/payments) | typecheck OK \| lint OK \| test OK \| build OK | Verifikasi end-to-end dua skema (DP 50-50 & full) sampai kontrak closed berhasil |
| 2026-11-24 | S9 / S9-01 s.d. S9-08 | Dashboard, Riwayat & Polish: mock dashboard & notifikasi, UI Dashboard Pencari Jasa & Vendor (4 kartu ringkasan tanpa gradien, widget Perlu Tindakan Anda di paling atas, widget kontrak aktif & posisi penawaran), halaman Riwayat kedua peran (hanya closed & cancelled), lonceng notifikasi di topbar dengan badge unread count, halaman Notifikasi dengan fitur tandai dibaca & rute terkait, tombol Cetak Ringkasan Kontrak dengan styling rapi saat diprint (menyembunyikan sidebar, topbar, dan aksi interaktif), audit responsif 360-1280px, audit state loading/kosong/error, dan audit copywriting baku bahasa Indonesia | typecheck OK \| lint OK \| test OK \| build OK | Seluruh alur dapat didemokan di mock tanpa halaman kosong/rusak, responsif terverifikasi |
| 2026-11-25 | S10 / S10-03 s.d. S10-06 | Integrasi Backend & QA (Fokus Mock QA, Pengujian & Demo): S10-01 dan S10-02 ditunda (DEFERRED) karena backend belum ada; eksekusi seluruh checklist manual testing.md (T-01 s.d. T-18, F-01 s.d. F-15, dan 9 kriteria penerimaan MVP) pada mode mock; penambahan unit test untuk utilitas estimateDp & validator getBidHints (total 13 unit test lolos); eliminasi peringatan compiler React Hook Form di JobForm; pembuatan dokumentasi lengkap README.md (deskripsi, stack, instalasi, akun uji coba, panduan skrip demo 5 menit); serta build final produksi Vite | typecheck OK \| lint OK \| test OK (13 tests) \| build OK | Skenario kritis & MVP lolos di mode mock; siap presentasi & demo |
| 2026-11-25 | CR-02 / CR2-01 s.d. CR2-11 | Change Request CR-02 (DP dengan Persentase Bebas): Analisis dampak komprehensif, pembaharuan seluruh dokumen spesifikasi & API contract (Q-21..Q-23), pembuatan utilitas payment.ts (calcDpAmounts floor integer Rupiah, isValidDpPercent 10..90, getSchemeLabel, getStageLabel) dengan unit test lengkap (19 tests passed), mock backend & data seed kontrak 30%, interaksi AwardDialog (input persentase 10..90, chip cepat 30/50/70, live calculation preview, validasi inline dan pemetaan error 422 DP_PERCENT_INVALID), label dinamis pada seluruh antarmuka pengguna, penyelarasan landing page & FAQ, pengujian skenario T-15a..T-15f dan T-14, pembersihan referensi lama via audit grep, serta pencatatan changelog | typecheck OK \| lint OK \| test OK (19 tests) \| build OK | Seluruh 11 task CR-02 selesai ter-commit terpisah pada branch cr/02-dp-percentage |
| 2026-11-27 | CR-03 / CR3-01 s.d. CR3-08 | Change Request CR-03 (Vendor Dapat Melihat Penawar Lain): Analisis dampak, pembaruan dokumen & API contract (Q-24..Q-26), tipe Bidder, service getJobBidders, hook useBidders (polling 10 dtk), mock GET /jobs/:id/bidders + seed 4 penawar, komponen BidderLeaderboard (state loading/kosong/error, a11y, responsif 360px, versi ringkas Tamu), verifikasi T-08 & T-08a..T-08g, audit grep, dan changelog | typecheck OK \| lint OK \| test OK (19 tests) \| build OK | Seluruh 8 task CR-03 selesai ter-commit terpisah pada branch cr/03-vendor-sees-bidders |
| 2026-11-27 | CR-06 / CR6-01 s.d. CR6-08 | Change Request CR-06 (Validasi Ketik Kalimat): Analisis dampak, pembaruan dokumen, konfigurasi typedConfirm.ts + unit test, komponen TypedConfirmDialog + demo styleguide, AwardDialog 2 langkah, ApprovalStatus kedua peran memakai TypedConfirmDialog, saklar accept_completion & confirm_payment (default mati), verifikasi T-11a..T-11h, dan changelog | typecheck OK \| lint OK \| test OK (22 tests) \| build OK | Seluruh 8 task CR-06 selesai ter-commit terpisah pada branch cr/06-typed-confirmation |
| 2026-11-27 | CR-01 / CR1-01..03, CR1-05..08 | Change Request CR-01 (Rebrand Kontrakia + Logo): Analisis dampak grep, penggantian nama menjadi Kontrakia di kode & metadata, pembuatan komponen <Logo /> placeholder wordmark di Navbar/Sidebar/Footer, pembaruan index.html & dokumen, serta audit grep bersih. CR1-04 tetap BLOCKED menunggu aset logo final | typecheck OK \| lint OK \| build OK | 7/8 task selesai pada branch cr/01-rebrand-kontrakia |

## 4. Keputusan Teknis

Catat keputusan yang menyimpang atau menambah dari `architecture.md` (mis. versi Tailwind, dependency tambahan).

| Tanggal | Keputusan | Alasan |
|---|---|---|
| 2026-11-24 | `paths` di `tsconfig.app.json` tanpa `baseUrl` | Opsi `baseUrl` deprecated di TypeScript 6+; pemetaan `@/*: ["./src/*"]` langsung didukung bundler |
| 2026-11-30 | Tambah `gsap`, `@gsap/react`, `lenis` khusus route landing `/` | Sesuai CR-07 §5.1 untuk *scroll storytelling* (pin, scrub, smooth scroll); tidak dimuat di dashboard |

## 5. Deviasi & Pertanyaan

Hal yang ambigu di dokumen, pilihan sederhana yang diambil, dan pertanyaan untuk pemilik proyek/tim backend. Jika berkaitan dengan API, salin juga ke `docs/backend-sync.md`.

| # | Tanggal | Stage/Task | Deviasi / Pertanyaan | Pilihan sementara | Status |
|---|---|---|---|---|---|
| 1 | 2026-11-25 | S10 / S10-01, S10-02 | Backend nyata Laravel belum tersedia saat fase pengerjaan | S10-01 dan S10-02 ditunda (DEFERRED); verifikasi QA, checklist testing.md, README, dan skrip demo difokuskan dan diselesaikan penuh pada mode mock (`VITE_USE_MOCK=true`) | DEFERRED |
| 2 | 2026-11-25 | CR-02 / CR2-01 | Spesifikasi §10.3 semula menyatakan persentase DP bebas tidak didukung | Sengaja diubah oleh CR-02 agar Pencari Jasa dapat menentukan persentase DP bebas (10% - 90%) | DISEPAKATI |
| 3 | 2026-11-27 | CR-03 / CR3-01 | Spesifikasi §2.4 & §13.4 semula menyatakan Vendor tidak melihat penawar lain | Dilonggarkan oleh CR-03: Vendor login dapat melihat papan penawar (`GET /jobs/{id}/bidders`) tanpa pesan/kontak/riwayat bid lama | DISEPAKATI |

## 6. Blocker

| Tanggal | Task | Blocker | Tindakan |
|---|---|---|---|
| | | | |

## 7. Change Requests

| CR | Judul | Status | Branch | Task selesai | Tanggal selesai |
|---|---|---|---|---|---|
| CR-01 | Rebrand Kontrakia + logo | DONE | cr/01b-logo | 8/8 | 2026-11-27 |
| CR-02 | DP persentase bebas | DONE | cr/02-dp-percentage | 11/11 | 2026-11-25 |
| CR-03 | Vendor melihat penawar lain | DONE | cr/03-vendor-sees-bidders | 8/8 | 2026-11-27 |
| CR-04 | Landing page interaktif & beranimasi | DONE | cr/04-landing-interactive | 16/16 | 2026-11-27 |
| CR-05 | Identitas peran, urgensi, badge notifikasi | DONE | cr/05-role-identity-priority-badges | 11/11 | 2026-11-27 |
| CR-06 | Validasi ketik (terima vendor/kontrak) | DONE | cr/06-typed-confirmation | 8/8 | 2026-11-27 |
| CR-07 | Redesain Landing: Scroll Storytelling | DOING (G1) | cr/07-landing-scrollstory | 4/14 | |
| CR-07 | Redesain landing: scroll storytelling | TODO | cr/07-landing-scrollstory | 0/14 | |
| CR-08 | Redesain tampilan ruang Pencari Jasa & Vendor | DOING (CR8-11) | cr/08-dashboard-ui | 11/14 | |
