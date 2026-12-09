# Changelog & Pelacakan Perubahan

Mencatat perubahan **setelah Stage 10 selesai**. Setiap perubahan = satu **Change Request (CR)** di `docs/changes/CR-xx-*.md`. Agent wajib mengikuti aturan di bawah agar perubahan bisa dilacak, ditinjau, dan dibatalkan.

## Aturan Pelacakan (berlaku untuk semua CR)

1. **Satu CR = satu branch** `cr/NN-nama` dan satu tag rollback `pre-cr-NN` yang dibuat **sebelum** mengubah apa pun.
2. **Docs-first:** analisis dampak → perbarui dokumen → baru ubah kode.
3. **Satu task = satu commit**, awalan `crNN-XX:`; contoh `cr2-06: AwardDialog dengan input persentase DP`.
4. Tiap task selesai: quality gate (`typecheck`, `lint`, `build`), lalu ubah status di file CR **dan** di `progress.md` §7.
5. Perubahan yang menyentuh API: tambahkan Q-xx di `backend-sync.md`, ubah `api-contract.md`, `types/api.ts`, dan mock dalam commit yang sama.
6. Akhir CR: audit `grep` sisa referensi lama, isi bagian *Hasil* di file CR, tambah entri di changelog ini, lalu **berhenti** dan lapor.
7. Jangan mengerjakan CR lain atau fitur baru di branch yang sama.

## Tambahan untuk `progress.md`

Tambahkan bagian berikut (agent membuatnya saat CR pertama dimulai):

```markdown
## 7. Change Requests

| CR | Judul | Status | Branch | Task selesai | Tanggal selesai |
|---|---|---|---|---|---|
| CR-01 | Rebrand Kontarkia + logo | TODO | cr/01-rebrand-kontarkia | 0/8 | |
| CR-02 | DP persentase bebas | DONE | cr/02-dp-percentage | 11/11 | 2026-11-25 |
| CR-03 | Vendor melihat penawar lain | DONE | cr/03-vendor-sees-bidders | 8/8 | 2026-11-27 |
| CR-04 | Landing page interaktif & beranimasi | DONE | cr/04-landing-interactive | 16/16 | 2026-11-27 |
| CR-05 | Identitas peran, urgensi, badge notifikasi | DONE | cr/05-role-identity-priority-badges | 11/11 | 2026-11-27 |
| CR-06 | Validasi ketik (terima vendor/kontrak) | DONE | cr/06-typed-confirmation | 8/8 | 2026-11-27 |
```

## Urutan Pengerjaan & Ketergantungan

Satu CR per sesi. Gabungkan (merge) ke branch utama sebelum memulai CR berikutnya.

| Urutan | CR | Alasan |
|---|---|---|
| 1 | CR-02 DP persentase | Mengubah aturan & kontrak inti; dipakai CR-04 (slider) dan CR-06 (ringkasan dialog) |
| 2 | CR-03 Penawar lain | Mandiri; endpoint baru untuk backend |
| 3 | CR-06 Validasi ketik | Memakai `AwardDialog` hasil CR-02 |
| 4 | CR-01 Rebrand + logo | Logo disiapkan paralel; tahap awal tidak menunggu logo |
| 5 | CR-05 Identitas peran, urgensi, badge | Menyentuh dashboard & navigasi; menyediakan warna peran untuk CR-04 |
| 6 | CR-04 Landing interaktif | Terakhir: butuh nama/logo (CR-01), slider DP (CR-02), warna peran (CR-05), aset gambar |

**Skill desain:** salin `.claude/skills/design-craft/` ke root proyek sebelum CR-04/05 (dan berlaku untuk semua pekerjaan visual). Untuk agent selain Claude Code, minta agent membaca `.claude/skills/design-craft/SKILL.md` secara eksplisit; CR-04 menambahkan aturan ini ke `AGENTS.md`.

**Catatan backend:** CR-02 (Q-21–23), CR-03 (Q-24–26), CR-05 (Q-27–29), CR-04 (Q-30) menambah usulan perubahan API. Kirim daftarnya ke tim backend sebelum CR bersangkutan dikerjakan.

## Format Entri Changelog

```markdown
## [CR-xx] Judul — YYYY-MM-DD
**Jenis:** fitur | perubahan aturan | tampilan | perbaikan
**Ringkasan:** satu–dua kalimat.
**Perubahan:**
- Ditambah: …
- Diubah: …
- Dihapus: …
**Dampak API/backend:** tidak ada | Q-xx
**Dokumen yang diperbarui:** …
**Commit:** <hash awal>..<hash akhir>
**Verifikasi:** skenario uji yang dijalankan + hasil
**Rollback:** `git revert` rentang commit atau `git reset --hard pre-cr-xx`
```

---

## Riwayat

## [CR-04] Landing Page Interaktif & Beranimasi — 2026-11-27
**Jenis:** tampilan + interaksi
**Ringkasan:** Menghidupkan beranda (`/`) dengan infrastruktur gerak (`useInView`, `useScrollProgress`, `useReducedMotion`, `useCountUp`), 9 ikon kategori duotone, Hero mini lelang interaktif + tombol jeda, morph chat berantakan → tabel tertata, Cara Kerja pinned + saklar perspektif, Bento kategori, Papan Lelang polling 15 dtk, `LiveAuctionFab`, Skema Pembayaran dengan slider DP, serta panel Untuk Siapa melebar.
**Perubahan:**
- Ditambah: hooks gerak (`src/hooks/*`), `LandingSection.tsx`, `CategoryIcons.tsx`, `CategoryImage.tsx`, modul `src/features/landing/*` (`HeroLiveMarket`, `MessyToCleanSection`, `HowItWorksPinned`, `CategoryBento`, `LiveAuctionBoard`, `LiveAuctionFab`, `PaymentSchemesInteractive`, `ForWhomSplit`).
- Diubah: `Navbar.tsx` (progress bar + shrink), `HomePage.tsx`, `src/types/api.ts` (`Category.open_jobs_count`), `src/index.css` (token gerak).
**Dampak API/backend:** Q-30 (`GET /categories` opsional `open_jobs_count`, `lowest_current_amount`).
**Dokumen yang diperbarui:** `AGENTS.md`, `docs/design.md` (§14), `docs/backend-sync.md`, `docs/testing.md` (F-24..F-32), `docs/progress.md`.
**Commit:** 3dcb831..a801a05 (dan commit finalisasi CR4-16)
**Verifikasi:** F-24–F-32 lolos; review checklist 22/24 (LULUS); 25 unit test, typecheck, lint, build lulus.
**Rollback:** `git revert` rentang commit atau `git reset --hard pre-cr-04`

## [CR-05] Identitas Peran, Urgensi & Kepentingan, Badge Notifikasi — 2026-11-27
**Jenis:** tampilan + perilaku UI + endpoint notifikasi/dashboard
**Ringkasan:** Memperjelas identitas ruang Pencari Jasa (Hutan `#1F7A4D`) dan Vendor (Anggur `#6B3FA0`), memisahkan sumbu Urgensi dan Kepentingan pada daftar tindakan dashboard & daftar kontrak/pembayaran, serta mewajibkan notifikasi dengan `CountBadge` di sidebar, lonceng, menu mobile, dan judul tab.
**Perubahan:**
- Ditambah: token peran & `data-role` di `src/index.css`; `src/config/priority.ts`, `src/lib/priority.ts` + `priority.test.ts`; `UrgencyChip`, `ImportanceMark`, `NeedsActionList`, `NextStepBanner`, `CountBadge`; `src/services/notifications.ts`, `src/features/notifications/hooks.ts`; mock `/notifications/unread-summary` & `needs_action`.
- Diubah: `Sidebar.tsx`, `DashboardLayout.tsx`, `navigation.ts`, `RequesterDashboardPage.tsx`, `VendorDashboardPage.tsx`, `ContractDetailPage.tsx`, `ContractsListPage.tsx`, `PaymentsSummaryPage.tsx`.
**Dampak API/backend:** Q-27 (`GET /notifications/unread-summary`, `POST /notifications/read-all`, field `menu`), Q-28 (`needs_action[]` di dashboard), Q-29 (peristiwa notifikasi server-side).
**Dokumen yang diperbarui:** `docs/design.md` (§13), `docs/backend-sync.md`, `docs/testing.md`, `docs/progress.md`.
**Commit:** 856ec79..1426efa (dan commit finalisasi CR5-11)
**Verifikasi:** Skenario F-16–F-23 lolos di mock; 25 unit test vitest lulus; typecheck, lint, build lulus.
**Rollback:** `git revert` rentang commit atau `git reset --hard pre-cr-05`

## [CR-01b] Integrasi Logo Final Kontrakia — 2026-11-27
**Jenis:** identitas visual
**Ringkasan:** Memfinalkan Kandidat 3 (K dengan langkah turun) ke `public/brand/` (`logo-mark.svg`, `logo-full.svg`, `logo-full-inverse.svg`, `favicon.svg`), mengintegrasikan simbol SVG inline + wordmark Bricolage Grotesque 700 di `<Logo />`, serta menambahkan `docs/design.md` §12 *Brand & Logo*.
**Perubahan:**
- Ditambah: `public/brand/logo-mark.svg`, `logo-full.svg`, `logo-full-inverse.svg`, `favicon.svg`; `docs/design.md` §12 *Brand & Logo*.
- Diubah: `src/components/brand/Logo.tsx` (simbol SVG inline + wordmark `font-display font-bold`).
- Dihapus: `public/brand/_candidates/` dan `docs/brand-candidates.html`.
**Dampak API/backend:** tidak ada.
**Commit:** branch `cr/01b-logo`
**Verifikasi:** typecheck, lint, build lulus.

## [CR-01] Rebrand Kontrakia + Logo (Placeholder Wordmark) — 2026-11-27
**Jenis:** identitas visual & teks (tanpa dampak backend)
**Ringkasan:** Mengganti nama produk dari `TawarKerja` menjadi `Kontrakia` di seluruh kode, metadata, dan dokumen, serta membuat komponen `<Logo />` dengan placeholder wordmark teks. Task CR1-04 (`Integrasi logo final`) tetap `BLOCKED` menunggu aset dari pemilik proyek.
**Perubahan:**
- Ditambah: `src/components/brand/Logo.tsx` (placeholder wordmark `"Kontrakia"`), metadata OG & `theme-color` di `index.html`.
- Diubah: `APP_NAME` di `src/config/constants.ts`, `package.json`, `Navbar.tsx`, `Sidebar.tsx`, `Footer.tsx`, `HomePage.tsx`, `StyleguidePage.tsx`, `App.tsx`, `README.md`, `docs/architecture.md`, `docs/design.md`.
- Dihapus: seluruh kemunculan `TawarKerja` di `src/`, `index.html`, `package.json`, dan `README.md`.
**Dampak API/backend:** tidak ada.
**Dokumen yang diperbarui:** `README.md`, `docs/architecture.md`, `docs/design.md`, `docs/progress.md`.
**Commit:** f26d6d6..d7f3616 (dan commit finalisasi CR1-08)
**Verifikasi:** Audit grep `tawarkerja` bersih; typecheck, lint, build lulus.
**Rollback:** `git revert` rentang commit atau `git reset --hard pre-cr-01`

## [CR-06] Validasi Ketik Kalimat (Terima Vendor & Terima Kontrak) — 2026-11-27
**Jenis:** perilaku UI (tanpa dampak backend)
**Ringkasan:** Aksi mengikat secara hukum/uang (`award_vendor` dan `approve_contract`) kini mewajibkan pengguna mengetik kalimat persetujuan secara manual di `TypedConfirmDialog` sebelum tombol aksi aktif.
**Perubahan:**
- Ditambah: `src/config/typedConfirm.ts` (`TYPED_CONFIRM`, `normalizePhrase`, `phraseMatches`) + unit test `src/config/typedConfirm.test.ts`; komponen `src/components/shared/TypedConfirmDialog.tsx`; demo di `src/pages/shared/StyleguidePage.tsx`.
- Diubah: `src/features/bids/AwardDialog.tsx` (menjadi 2 langkah); `src/features/contracts/ApprovalStatus.tsx` (memakai `TypedConfirmDialog` untuk kedua peran); `src/pages/shared/ContractDetailPage.tsx` dan `src/features/payments/PaymentPanel.tsx` (terhubung ke saklar konfigurasi `accept_completion` & `confirm_payment`, default mati).
- Dihapus: tidak ada.
**Dampak API/backend:** tidak ada.
**Dokumen yang diperbarui:** `AGENTS.md`, `docs/design.md`, `docs/pages-and-routes.md`, `docs/business-rules.md`, `docs/testing.md`, `docs/progress.md`.
**Commit:** b9f826f..d3eb949 (dan commit finalisasi CR6-08)
**Verifikasi:** Skenario T-11a–T-11h lolos di mock; 22 unit test lulus; typecheck, lint, build lulus.
**Rollback:** `git revert` rentang commit atau `git reset --hard pre-cr-06`

## [CR-03] Vendor Dapat Melihat Penawar Lain — 2026-11-27
**Jenis:** perubahan aturan bisnis & endpoint baru
**Ringkasan:** Vendor yang login kini dapat melihat papan penawar (peringkat, nama tampilan, jenis profil, nominal valid terendah per vendor, waktu) pada detail lelang melalui endpoint `GET /jobs/{id}/bidders`, tanpa menampilkan pesan bid, riwayat bid lama, atau kontak.
**Perubahan:**
- Ditambah: interface `Bidder` di `src/types/api.ts`; `bidsService.getJobBidders` di `src/services/bids.ts`; hook `useBidders` (polling 10 dtk saat `open`) di `src/features/bids/hooks.ts`; mock handler `GET /jobs/:id/bidders` di `src/mocks/handlers/bids.ts`; seed 4 penawar pada pekerjaan #101 di `src/mocks/seed.ts`; komponen `BidderLeaderboard` di `src/features/bids/BidderLeaderboard.tsx`.
- Diubah: `src/pages/public/JobDetailPage.tsx` (integrasi `BidderLeaderboard`); `src/lib/queryClient.ts` (`qk.jobBidders`).
- Dihapus: tidak ada.
**Dampak API/backend:** Q-24 (endpoint `GET /jobs/{id}/bidders` + policy akses), Q-25 (penyamaran `display_name` jika diperlukan), Q-26 (privasi payload tanpa `message`/`vendor_id`/kontak/bid `superseded`).
**Dokumen yang diperbarui:** `docs/business-rules.md`, `docs/api-contract.md`, `docs/pages-and-routes.md`, `docs/design.md`, `docs/testing.md`, `docs/backend-sync.md`, `docs/progress.md`.
**Commit:** 72ab3a2..c35583c (dan commit finalisasi CR3-08)
**Verifikasi:** Skenario T-08 dan T-08a–T-08g lolos di mock; typecheck, lint, build lulus.
**Rollback:** `git revert` rentang commit atau `git reset --hard pre-cr-03`

## [CR-02] DP dengan Persentase Bebas — 2026-11-25
**Jenis:** perubahan aturan bisnis & kontrak API
**Ringkasan:** Skema DP tidak lagi tetap 50:50. Pencari Jasa menentukan persentase DP secara bebas (10%–90%) saat memilih vendor di `AwardDialog`. Sisanya menjadi pelunasan. Nominal DP dan pelunasan selalu bernilai integer Rupiah (floor DP, final = total - DP).
**Perubahan:**
- Ditambah: konstanta `MIN_DP_PERCENT`, `MAX_DP_PERCENT`, `DEFAULT_DP_PERCENT`; modul utilitas `src/lib/payment.ts` (`calcDpAmounts`, `isValidDpPercent`, `getSchemeLabel`, `getStageLabel`) + unit test `src/lib/payment.test.ts`; input persentase dan chip cepat (30%, 50%, 70%) di `AwardDialog`; seed kontrak dan pembayaran DP 30% di mock; error code 422 `DP_PERCENT_INVALID`.
- Diubah: enum `PaymentScheme` ('full_after_completion' | 'dp_percentage'); tipe `Contract` menambah `dp_percent`; payload `POST /jobs/:id/award` menambah `dp_percent`; seluruh UI pelabelan tahap dan skema memakai `getSchemeLabel` dan `getStageLabel`; landing page dan FAQ nomor 4 diselaraskan.
- Dihapus: kode enum `dp_50_50`; utilitas lama `estimateDp` di `src/lib/format.ts`; teks statis "DP 50%" di UI.
**Dampak API/backend:** Q-21 (migrasi kolom `contracts.dp_percent` dan rename enum `dp_percentage`), Q-22 (rumus pembulatan integer Rupiah harus identik), Q-23 (catatan pembayaran awal `dp` + `final` tepat sama dengan `total_price`).
**Dokumen yang diperbarui:** `AGENTS.md`, `README.md`, `docs/prd.md`, `docs/business-rules.md`, `docs/api-contract.md`, `docs/pages-and-routes.md`, `docs/design.md`, `docs/testing.md`, `docs/backend-sync.md`, `docs/progress.md`.
**Commit:** 0572bd5..fe30cc2 (dan commit finalisasi CR2-11)
**Verifikasi:** Skenario T-15a–T-15f, T-14 lolos; 19 unit test lolos; typecheck, lint, build lulus.
**Rollback:** `git revert` rentang commit atau `git reset --hard pre-cr-02`

## [CR-08] Redesain Tampilan Ruang Pencari Jasa & Vendor — 2026-12-03
**Jenis:** tampilan (tanpa perubahan logika/API)
**Ringkasan:** Memperbarui seluruh antarmuka ruang Pencari Jasa dan Vendor dengan identitas peran yang jelas (hijau hutan vs nila), sistem warna modul (Pasir, Teluk, Karat, Kabut), `PipelineRail` dan `PriceGapBar` di dashboard, `RichRow` di halaman daftar, tata letak detail `8+4` dengan `SummaryPanel` lengket, pratinjau katalog pada `JobForm`, ilustrasi garis SVG per modul, serta perapian hierarki 4 dialog tanpa mengubah perilaku.
**Perubahan:**
- Ditambah: `ModuleTile`, `UrgencyChip`, `ImportanceMark`, `SectionHeader`, `Legend`, `PipelineRail`, `PriceGapBar`, `RichRow`, `SummaryPanel`, `StickyActionBar`, serta tangkapan layar review `docs/dashboard-review/G1..G4/`.
- Diubah: `Sidebar`, `Topbar`, `PageHeader`, `BottomTabBar`, `Navbar` (chip ruang saat login), `RequesterDashboardPage`, `VendorDashboardPage`, seluruh halaman daftar & detail, `JobForm` (4 seksi + pratinjau `JobCard`), `ProfilePage`, `NotificationsPage` (timestamp relatif), `StateComponents`, serta tampilan 4 dialog.
- Dihapus: 4 kartu statistik identik di dashboard, blok duplikat tindakan, dan kode hex di `CategoryImage`.
**Dampak API/backend:** Tidak mengubah kontrak saat ini; menambah usulan opsional `Q-31`–`Q-33` (`counts_by_status`, `payments_summary` dashboard, `draft_jobs_count`/`completed_contracts_count`).
**Dokumen yang diperbarui:** `docs/changes/CR-08-dashboard-ui-redesign.md`, `docs/backend-sync.md`, `docs/progress.md`, `docs/changelog.md`.
**Commit:** `85d0e3f`..HEAD pada branch `cr/08-dashboard-ui` (menunggu Gerbang G4 sebelum merge).
**Verifikasi:** 7 file / 25 unit test lulus, `typecheck`/`lint`/`build` lulus, `git diff` batas §2 & landing `/` kosong, audit G4 (`1440`/`768`/`360`, keyboard, protanopia/deuteranopia), skor sementara checklist `22/24`.
**Rollback:** `git reset --hard pre-cr-08`

## [Revisi Business Rules & Countdown] — 2026-12-09
**Jenis:** perubahan aturan + tampilan
**Ringkasan:** Mengunci skema pembayaran pada `AwardDialog` agar mengikuti skema pekerjaan, menetapkan batas waktu memilih vendor 2×24 jam setelah lelang ditutup dan batas kirim bukti DP 24 jam setelah kontrak disetujui, serta menampilkan countdown berjalan (`HH:MM:SS`) pada seluruh aktivitas yang dibatasi waktu.
**Perubahan:**
- Diubah: `AwardDialog.tsx` & `BidList.tsx` & `RequesterJobDetailPage.tsx` (skema pembayaran otomatis mengikuti `job.payment_scheme`), `useCountdown.ts` & `Countdown.tsx` (format `HH:MM:SS` berjalan tiap detik), `RequesterJobDetailPage.tsx` (countdown evaluasi 2×24 jam), `ContractDetailPage.tsx` (countdown kirim bukti DP 24 jam).
**Dampak API/backend:** `Q-34` (penegakan batas evaluasi 48 jam), `Q-35` (penegakan batas kirim bukti DP 24 jam), `Q-36` (penegakan batas pelunasan / pembayaran 100% 24 jam setelah `completed_at`), `Q-37` (batas persetujuan kontrak vendor 2×24 jam & aksi kedaluwarsa).
**Dokumen yang diperbarui:** `docs/business-rules.md`, `docs/backend-sync.md`, `docs/changelog.md`.
**Verifikasi:** `vitest` (7 file, 25 test), `typecheck`, `lint`, `build` lulus.
_(Pembaruan lanjutan 2026-12-09: penambahan batas waktu pelunasan/pembayaran 100% 24 jam setelah pekerjaan selesai, batas waktu persetujuan kontrak vendor 2×24 jam beserta opsi perpanjang/batalkan kontrak/batalkan pekerjaan, serta penegasan visual `Countdown` `size="lg"` pada seluruh banner batas waktu.)_
