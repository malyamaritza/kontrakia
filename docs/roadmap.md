# Roadmap Pembangunan Frontend (Stage 0–10)

Dikerjakan **satu stage per sesi**, berurutan. Status centang task ada di `docs/progress.md` (dokumen ini hanya berisi *apa* yang dikerjakan). ID task (mis. `S4-02`) sama persis di kedua file.

## Aturan Umum Semua Stage

1. **Mock dulu.** Sebelum UI memakai endpoint baru, tambahkan handler MSW di `src/mocks/handlers/` dengan bentuk identik `api-contract.md`. Jalankan dengan `VITE_USE_MOCK=true`.
2. Tiap task selesai → quality gate (`typecheck`, `lint`, `build`) → centang di `progress.md`.
3. Tiap halaman punya state loading/kosong/error/sukses (`pages-and-routes.md` §4).
4. Cek tampilan di 360px dan 1280px.
5. Akhir stage: verifikasi **Definition of Done (DoD)** → tulis log sesi → **berhenti** dan laporkan.
6. Task bertanda *(opsional)* boleh dilewati; catat `DEFERRED` di progress.

## Ringkasan

| Stage | Nama | Fokus | Hasil |
|---|---|---|---|
| S0 | Setup & fondasi | Proyek, tooling, http, mock, router kosong | App jalan, semua route ada (placeholder) |
| S1 | Design system & layout | Token, komponen UI, layout | Style guide dev + layout publik & dashboard |
| S2 | Autentikasi & profil | Register, login, guard, profil | Dua peran bisa masuk ke dashboard masing-masing |
| S3 | Halaman publik | Beranda, katalog, detail | Pengunjung bisa menjelajah pekerjaan |
| S4 | Pencari Jasa: pekerjaan | Buat/edit/publikasi/batal | Pencari Jasa bisa memasang lelang |
| S5 | Vendor: lelang & bid | Form bid, polling, penawaran saya | Vendor bisa menawar |
| S6 | Evaluasi & kontrak | Pilih pemenang, persetujuan kontrak | Kontrak aktif setelah dua pihak setuju |
| S7 | Pelaksanaan pekerjaan | Pembaruan, hasil, perbaikan, terima | Alur kerja sampai hasil diterima |
| S8 | Pembayaran manual | Catat, bukti, konfirmasi, tutup | Alur sampai kontrak `closed` |
| S9 | Dashboard & polish | Dashboard, riwayat, notifikasi*, responsif | Aplikasi utuh dan rapi |
| S10 | Integrasi & QA | Sambung backend, uji, dokumentasi | Siap demo |

---

## S0 — Setup & Fondasi

**Tujuan:** kerangka proyek yang bisa dijalankan, terhubung ke (mock) API.
**Baca:** `architecture.md`, `api-contract.md` §1–§2, §5–§6.

| ID | Tugas | Acceptance |
|---|---|---|
| S0-01 | Buat proyek Vite + React + TypeScript (strict) di folder `frontend/`; salin `AGENTS.md` & `docs/` ke dalamnya | `npm run dev` menampilkan halaman |
| S0-02 | Pasang dependency sesuai `architecture.md` §2; tambah script `typecheck`, `lint`, `test` | `npm run typecheck && lint && build` lulus |
| S0-03 | Konfigurasi Tailwind v4 + token `@theme` + font dari `design.md` §3.5; alias `@` → `src` | Kelas `bg-paper`, `text-ink`, `font-display` bekerja |
| S0-04 | ESLint + Prettier; struktur folder kosong sesuai `architecture.md` §3 | Folder ada, lint bersih |
| S0-05 | `.env.example`, `config/env.ts`, `config/constants.ts` (`APP_NAME`, `MAX_FILE_MB`, `ALLOWED_FILE_TYPES`, `POLL_INTERVAL_MS`, peta label enum) | Env terbaca bertipe |
| S0-06 | `lib/http.ts`: Axios (`withCredentials`, XSRF), interceptor error → `ApiError`, 419 retry sekali, simpan offset waktu server (`lib/serverTime.ts`); `lib/errors.ts` | Unit sederhana: error 422 → field errors |
| S0-07 | `QueryClient` + `qk` (`lib/queryClient.ts`) + `app/providers.tsx` (Query + Toaster) | Provider terpasang di `main.tsx` |
| S0-08 | `src/types/api.ts` = salinan `api-contract.md` §2; util `lib/format.ts` (`formatRupiah`, `formatDate`, `formatDateTime`) | Tipe terkompilasi; format Rp benar |
| S0-09 | Setup MSW (`npx msw init public/`), `mocks/browser.ts`, `db.ts`, `seed.ts` (akun & data sesuai `api-contract.md` §8), handler `GET /categories` + `GET /sanctum/csrf-cookie`; aktif hanya bila `VITE_USE_MOCK=true` | Request `/categories` dijawab mock |
| S0-10 | `app/router.tsx` berisi **semua route** `pages-and-routes.md` §1 dengan halaman placeholder `ComingSoon` (judul + nama route) | Semua URL terbuka tanpa error |

**DoD S0:** app berjalan; build/lint/typecheck lulus; seluruh route terbuka (placeholder); mock aktif.

---

## S1 — Design System & Layout

**Tujuan:** pustaka komponen & layout yang dipakai semua stage.
**Baca:** `design.md` (seluruhnya).

| ID | Tugas | Acceptance |
|---|---|---|
| S1-01 | Primitif `components/ui`: Button, Input, Textarea, Select, `FormField` (label+hint+error), `MoneyInput`, Card, Badge, Tabs, Table (responsif → kartu di mobile), Pagination, Spinner, Skeleton, Modal, Accordion | Sesuai spesifikasi `design.md` §5 |
| S1-02 | Komponen `components/shared`: `MoneyText`, `DateText`, `StatusBadge` (peta status `business-rules.md` §2), `Countdown` (+ `hooks/useCountdown`), `PriceTag`, `PageHeader`, `EmptyState`, `ErrorState`, `ForbiddenState`, `NotFoundState` | Props bertipe; warna dari token |
| S1-03 | `ConfirmDialog`, `ReasonDialog` (alasan wajib ≥10 karakter), `FileUpload` (validasi tipe/ukuran), `FileLink` | Validasi file bekerja |
| S1-04 | `PublicLayout`: `Navbar` (desktop + menu mobile) + `Footer` (wordmark besar) | Sesuai `design.md` §4, §7.1 |
| S1-05 | `DashboardLayout`: `Sidebar` per peran (`config/navigation.ts`), topbar + menu pengguna, drawer mobile | Menu sesuai `pages-and-routes.md` §2 |
| S1-06 | Halaman dev `/__styleguide` (hanya saat `import.meta.env.DEV`) menampilkan semua komponen & state | Bisa dicek visual satu halaman |

**DoD S1:** style guide menampilkan seluruh komponen; kedua layout tampil benar di 360px & 1280px; tidak ada warna hardcode di komponen.

---

## S2 — Autentikasi & Profil

**Baca:** `architecture.md` §6, `pages-and-routes.md` §3.1–§3.2, §3.12, `api-contract.md` §3.1.

| ID | Tugas | Acceptance |
|---|---|---|
| S2-01 | Mock handler: `register`, `login`, `logout`, `GET /me`, `PUT /me/profile` (sesi disimulasikan dengan cookie/memori, **bukan localStorage aplikasi**) | Login mock berhasil dengan akun seed |
| S2-02 | `services/auth.ts` + `features/auth/hooks` (`useMe`, `useLogin`, `useRegister`, `useLogout`) | `useMe` memberi status login |
| S2-03 | Guard `RequireAuth`, `RequireRole`, `GuestOnly` + redirect param | Perilaku guard sesuai `pages-and-routes.md` §1 |
| S2-04 | Halaman Register: pilih peran → jenis profil → form (Zod) → sukses ke dashboard | T-01, T-02 lolos di mock |
| S2-05 | Halaman Login (+ param `redirect`), tombol Keluar di menu pengguna | T-03 lolos |
| S2-06 | `ProfilePage` bersama (lihat & ubah) dipasang di `/requester/profile` & `/vendor/profile` | Perubahan tersimpan & tampil |
| S2-07 | Dashboard placeholder per peran (sapaan + kartu kosong) | Redirect pasca-login ke dashboard peran yang benar |

**DoD S2:** dua peran × dua jenis profil bisa daftar & login; guard bekerja; refresh halaman tetap login (via `GET /me`).

---

## S3 — Halaman Publik

**Baca:** `design.md` §7.1, `pages-and-routes.md` §3.3–§3.5.

| ID | Tugas | Acceptance |
|---|---|---|
| S3-01 | Mock `GET /jobs` (filter, pagination, `meta`) & `GET /jobs/{id}`; `services/jobs.ts`, `features/jobs/hooks` | Data seed tampil via hook |
| S3-02 | `JobCard` (versi kecil PriceTag, Countdown, status) | Sesuai `design.md` §6 |
| S3-03 | Katalog `/jobs`: pencarian, filter kategori/lokasi/status, urutan, **sinkron query string**, pagination | Filter bertahan saat refresh |
| S3-04 | Detail `/jobs/:id`: info lengkap, PriceTag, panel kanan sesuai peran (BidPanel masih placeholder), polling saat `open` | Sesuai tabel `pages-and-routes.md` §3.5 |
| S3-05 | Beranda `/` sesuai `design.md` §7.1 (hero + tumpukan bid contoh, pain points, cara kerja, kategori, pekerjaan terbaru, dua skema pembayaran, untuk siapa, FAQ, CTA, footer) | Semua bagian ada; satu animasi hero |
| S3-06 | Halaman 404 | URL ngawur menampilkan 404 |

**DoD S3:** pengunjung tanpa login dapat menjelajah beranda → katalog → detail; tidak ada data privat peserta tampil.

---

## S4 — Pencari Jasa: Pekerjaan

**Baca:** `pages-and-routes.md` §3.6–§3.8, `business-rules.md` §6.1.

| ID | Tugas | Acceptance |
|---|---|---|
| S4-01 | Mock: `POST /jobs`, `PUT /jobs/{id}`, `publish`, `cancel`, `GET /jobs?mine=1`; `usePublishJob`, `useCancelJob`, dst. | Status berpindah sesuai aturan |
| S4-02 | `JobForm` (Zod sesuai tabel field, `MoneyInput`, date/time input, `FileUpload`, hint per kategori) | T-04 lolos; validasi floor>0 & max≥floor |
| S4-03 | Halaman buat `/requester/jobs/new`: Simpan draft & Publikasikan (+ `ConfirmDialog`) | Draft tersimpan; publikasi → `open` |
| S4-04 | Halaman edit draft `/requester/jobs/:id/edit` (hanya `draft`; selain itu tampil info) | Edit non-draft diblokir |
| S4-05 | Daftar `/requester/jobs` dengan tab status | Tab memfilter benar |
| S4-06 | Detail pemilik `/requester/jobs/:id`: info, tombol sesuai status, **Batalkan** (`ReasonDialog`) | Batal wajib alasan; status `cancelled` |

**DoD S4:** Pencari Jasa bisa membuat draft → publikasikan → pekerjaan muncul di katalog publik → bisa dibatalkan dengan alasan.

---

## S5 — Vendor: Lelang & Penawaran

**Baca:** `business-rules.md` §1, `pages-and-routes.md` §3.5, §3.9, `api-contract.md` §3.3, §6.

| ID | Tugas | Acceptance |
|---|---|---|
| S5-01 | Mock `POST /jobs/{id}/bids` **menegakkan semua aturan** (floor, max, harus lebih rendah, waktu, bukan pemilik) dengan `error_code` sesuai kontrak; `GET /my/bids`; update `current_lowest_amount`, `bid_count`, `my_lowest_bid` | T-05–T-07 dapat diuji di mock |
| S5-02 | `BidForm`/`BidPanel` di detail pekerjaan (untuk vendor, lelang `open`); `getBidHints`; petunjuk batas; mapping error 422 ke field | Bid valid → toast & harga terendah berubah |
| S5-03 | Penutupan di sisi UI: saat `Countdown` habis → refetch → panel menjadi "Lelang ditutup"; form dinonaktifkan | T-07 tampil benar |
| S5-04 | Panel "Penawaran Anda" (bid terendah sendiri + posisi memimpin/terlampaui) | Posisi diperbarui via polling |
| S5-05 | Halaman `/vendor/bids` (hasil: Memimpin/Terlampaui/Menang/Tidak menang/Berakhir; riwayat bid per pekerjaan) | Bid lama tetap terlihat |
| S5-06 | Cegah Pencari Jasa melihat form bid (hanya info) | Tidak ada form untuk requester |

**DoD S5:** vendor dapat menawar berulang dengan harga menurun; semua penolakan menampilkan alasan yang jelas; tidak ada bid yang tersimpan saat ditolak.

---

## S6 — Evaluasi & Kontrak

**Baca:** `pages-and-routes.md` §3.8, §3.10–§3.11, `design.md` §7.3–§7.4, `business-rules.md` §3, §6.2.

| ID | Tugas | Acceptance |
|---|---|---|
| S6-01 | Mock: `GET /jobs/{id}/bids` (pemilik, urut termurah, dengan `vendor`), `POST /jobs/{id}/award` (buat kontrak + catatan pembayaran), `GET /contracts`, `GET /contracts/{id}`, `POST …/approve` (aktif saat dua pihak setuju; jadwalkan `dp` → `awaiting_payment` bila skema DP) | Transisi status sesuai `business-rules.md` §4 |
| S6-02 | `BidList` evaluasi di `/requester/jobs/:id` (urut termurah, profil ringkas vendor, tandai termurah) | T-08: vendor tidak dapat melihat daftar ini |
| S6-03 | `AwardDialog`: pilih skema pembayaran (+ perkiraan angka), alasan wajib bila bukan termurah | T-09; validasi alasan |
| S6-04 | Daftar kontrak kedua peran (tab status) | Tab benar per peran |
| S6-05 | Detail kontrak: `ContractSummary`, `ApprovalStatus`, tombol **Setujui** (`ConfirmDialog`), `ContractStepper` | T-10, T-11 lolos |
| S6-06 | UI `no_award` & `awarded`/`contracted` pada detail pekerjaan pemilik | Sesuai `business-rules.md` §6.1 |
| S6-07 | `features/contracts/permissions.ts` (`getContractActions`, `getPaymentActions`) + unit test sederhana *(opsional)* | Dipakai semua halaman kontrak |

**DoD S6:** alur *award → dua pihak setuju → kontrak `active`* berjalan di kedua akun; kontrak tidak aktif jika satu pihak belum setuju.

---

## S7 — Pelaksanaan Pekerjaan

**Baca:** `pages-and-routes.md` §3.11, `business-rules.md` §6.2, `api-contract.md` §3.4.

| ID | Tugas | Acceptance |
|---|---|---|
| S7-01 | Mock: `POST /contracts/{id}/updates` (progress/completion; status → `in_progress`/`awaiting_acceptance`), `request-revision` (→ `revision_requested`, simpan alasan), `accept-completion` (→ `completed`, buka pembayaran akhir) | Transisi benar |
| S7-02 | `WorkUpdateTimeline` (tipe, penulis, waktu, deskripsi, lampiran) | Riwayat lama tetap tampil |
| S7-03 | Vendor: `WorkUpdateForm` (progress) & `CompletionForm` (hasil; lampiran wajib) | Validasi file bekerja |
| S7-04 | Gerbang DP: bila skema DP & DP belum `confirmed`, form vendor disembunyikan + banner | Sesuai `getContractActions` |
| S7-05 | Pencari Jasa: **Terima hasil** (`ConfirmDialog`) & **Minta perbaikan** (`ReasonDialog`) saat `awaiting_acceptance` | T-12, T-13 lolos |
| S7-06 | Tampilan `revision_requested`: alasan menonjol; vendor kirim hasil ulang | Alur ulang berjalan |

**DoD S7:** *kerjakan → kirim hasil → minta perbaikan → kirim ulang → terima hasil* berjalan di mock; setelah diterima kontrak `completed`.

---

## S8 — Pembayaran Manual

**Baca:** `pages-and-routes.md` §3.13, `business-rules.md` §3–§4, §6.3, `design.md` §9.3.
**Ingat:** **tanpa payment gateway.** Hanya pencatatan, unggah bukti, konfirmasi manual.

| ID | Tugas | Acceptance |
|---|---|---|
| S8-01 | Mock: `GET/POST /contracts/{id}/payments` (nominal dihitung mock dari skema, **bukan dari request**), `confirm`, `reject`; penutupan kontrak otomatis (`closed`) bila hasil diterima & semua pembayaran wajib `confirmed` | T-14–T-17 dapat diuji |
| S8-02 | `PaymentPanel` di detail kontrak (tahap, nominal, status, bukti, pengingat transfer manual) | Skema full: 1 baris; skema DP: 2 baris |
| S8-03 | `RecordPaymentDialog` (method `bank_transfer`, referensi, tanggal, bukti wajib) — nominal hanya ditampilkan | Tidak ada input nominal |
| S8-04 | Vendor: **Konfirmasi sudah diterima** (`ConfirmDialog` + nominal) & **Tolak** (`ReasonDialog`) | T-16 lolos |
| S8-05 | Alur `rejected` → alasan tampil → Pencari Jasa **catat ulang** | Pembayaran bisa dicatat ulang |
| S8-06 | Banner kontrak `closed`; stepper selesai | Kontrak `closed` hanya setelah semua `confirmed` |
| S8-07 | Halaman `/…/payments` kedua peran (ringkasan per kontrak dari `payments_summary`) | Tautan ke detail kontrak |
| S8-08 | Verifikasi alur penuh dua skema end-to-end di mock | T-14, T-15 lolos |

**DoD S8:** kedua skema berjalan sampai `closed`; tidak ada angka total yang dikirim frontend; pengingat manual tampil.

---

## S9 — Dashboard, Riwayat, Notifikasi & Polish

| ID | Tugas | Acceptance |
|---|---|---|
| S9-01 | Mock + UI dashboard Pencari Jasa (`design.md` §7.5, `pages-and-routes.md` §3.14) | Widget memuat data & EmptyState |
| S9-02 | Mock + UI dashboard Vendor | idem |
| S9-03 | Halaman Riwayat kedua peran | Hanya `closed`/`cancelled` |
| S9-04 | *(opsional)* Notifikasi: lonceng + halaman + tandai dibaca | Badge jumlah belum dibaca |
| S9-05 | Audit responsif 360 / 768 / 1280 pada semua halaman | Tidak ada scroll horizontal body |
| S9-06 | Audit state loading/kosong/error + aksesibilitas dasar (`design.md` §10) | Checklist terpenuhi |
| S9-07 | Rapikan copywriting sesuai `design.md` §9 (tombol, toast, empty state konsisten) | Kosakata baku konsisten |
| S9-08 | *(opsional)* Cetak/print ringkasan kontrak | Tombol "Cetak" membuka dialog cetak |

**DoD S9:** seluruh alur dapat didemokan di mock tanpa halaman kosong/rusak; responsif.

---

## S10 — Integrasi Backend & QA

**Baca:** `backend-sync.md`, `testing.md`.

| ID | Tugas | Acceptance |
|---|---|---|
| S10-01 | Set `VITE_USE_MOCK=false`; verifikasi proxy, CSRF cookie, login, `GET /me` ke Laravel | Login nyata berhasil |
| S10-02 | Rekonsiliasi kontrak: bandingkan respons backend vs `api-contract.md`; perbarui dokumen + tipe + mock; isi *Log Ketidaksesuaian* | Tidak ada mismatch terbuka kritis |
| S10-03 | Jalankan seluruh checklist `testing.md` (dua mode: mock lalu backend nyata) | Hasil dicatat di `testing.md` |
| S10-04 | Perbaiki bug temuan (prioritas Kritis → Tinggi) | Skenario Kritis semua lolos |
| S10-05 | `README.md` repo (cara setup, akun demo, skrip demo) + `npm run build` final + (opsional) unit test util | Build & lint bersih |
| S10-06 | Backup/demo: simpan build; daftar langkah demo 5 menit di README | Siap presentasi |

**DoD S10:** semua skenario Kritis di `testing.md` lolos terhadap backend nyata (atau mismatch tercatat jelas); dokumentasi setup tersedia.
