# CR-02 — DP dengan Persentase Bebas

- **Status:** DONE
- **Dibuat:** 2026-11-25
- **Branch:** `cr/02-dp-percentage` · **Tag rollback:** `pre-cr-02`
- **Jenis:** perubahan aturan bisnis + kontrak API (berdampak ke backend)
- **Menimpa spesifikasi awal:** dokumen §10.3 menyatakan persentase DP bebas *tidak didukung*. CR ini **sengaja mengubahnya**. Catat sebagai deviasi resmi di `progress.md` §5.

## 1. Ringkasan Perubahan

Skema DP tidak lagi tetap 50:50. **Pencari Jasa menentukan persentase DP** saat memilih vendor (di `AwardDialog`). Sisanya menjadi pelunasan.

| Sebelum | Sesudah |
|---|---|
| `payment_scheme`: `full_after_completion` \| `dp_50_50` | `full_after_completion` \| `dp_percentage` |
| DP selalu 50%, pelunasan 50% | DP = `dp_percent`%, pelunasan = `100 − dp_percent`% |
| Tahap pembayaran: `dp`, `final` | **Tetap** `dp`, `final` (hanya dua tahap) |
| Label "DP 50%" / "Pelunasan 50%" tetap | Label **dinamis** mengikuti persentase |

**Tetap dilarang:** termin lebih dari dua tahap, retensi, cicilan, reimbursable, DP per milestone. Hanya satu DP + satu pelunasan.

## 2. Keputusan (asumsi, boleh diubah sebelum dikerjakan)

| # | Keputusan | Nilai |
|---|---|---|
| D1 | Rentang persentase | Bilangan **bulat** `MIN_DP_PERCENT = 10` sampai `MAX_DP_PERCENT = 90` (konstanta di `config/constants.ts`) |
| D2 | Nilai awal di form | 50 |
| D3 | Rumus | `dp_amount = floor(total_price × dp_percent / 100)`; `final_amount = total_price − dp_amount` (integer Rupiah, tanpa float) |
| D4 | Siapa menentukan & kapan | Pencari Jasa, saat award. Tidak bisa diubah setelah kontrak dibuat (kontrak tidak diedit diam-diam) |
| D5 | Vendor | Melihat persentase di detail kontrak lalu menyetujui atau tidak; tidak bisa mengubah |
| D6 | Kode enum | Ganti `dp_50_50` → `dp_percentage`; tambah field `dp_percent` |
| D7 | Persentase 0 atau 100 | Tidak diperbolehkan (0 = pakai `full_after_completion`) |

## 3. Perubahan Kontrak API (`docs/api-contract.md`)

```ts
export type PaymentScheme = 'full_after_completion' | 'dp_percentage';

interface Contract {
  // ...
  payment_scheme: PaymentScheme;
  dp_percent: number | null;   // BARU: bilangan bulat; null untuk full_after_completion
  dp_amount: number | null;
  final_amount: number;
}

interface AwardBody {
  bid_id: number;
  payment_scheme: PaymentScheme;
  dp_percent?: number;          // BARU: wajib jika payment_scheme = 'dp_percentage'
  skip_reason?: string;
}
```

Error baru (422): `DP_PERCENT_INVALID` — "Persentase DP harus bilangan bulat antara 10 dan 90." Kode ini ditambah ke peta error di `api-contract.md` §6.

## 4. Dampak ke Backend (salin ke `docs/backend-sync.md` sebagai Q-21 s.d. Q-23)

- **Q-21** Migrasi: `contracts.dp_percent` (smallint, nullable); rename nilai `dp_50_50` → `dp_percentage`; data lama diisi `dp_percent = 50`. Check constraint 10..90 saat skema `dp_percentage`, `NULL` saat `full_after_completion`.
- **Q-22** Rumus & pembulatan harus identik dengan frontend (D3). Validasi di backend, bukan hanya di UI.
- **Q-23** Catatan `payments` awal dibuat dengan nominal hasil rumus; `dp` + `final` selalu berjumlah tepat `total_price`.

## 5. Dokumen yang Harus Diperbarui (docs-first, sebelum kode)

| File | Bagian |
|---|---|
| `AGENTS.md` | §5 DILARANG: hapus "DP selain 50%", ganti "termin lebih dari dua tahap" |
| `docs/prd.md` | §6 Dua skema pembayaran |
| `docs/business-rules.md` | §2 label, §3 perhitungan (ganti `estimateDp` ke rumus D3), §4, §6.2–§6.3 |
| `docs/api-contract.md` | §2 enum & tipe, §3.3 `AwardBody`, §6 kode error, §8 seed mock, §9 contoh |
| `docs/pages-and-routes.md` | §3.8 `AwardDialog`, §3.11, §3.13 |
| `docs/design.md` | §7.1 butir 7 (dua kartu skema), §7.3, §7.4, §9.4 FAQ nomor 4 |
| `docs/testing.md` | T-15 diperbarui + skenario baru (§7 CR ini) |
| `docs/backend-sync.md` | Q-04 menjadi DISEPAKATI (floor), tambah Q-21–Q-23 |

## 6. Task (tracking)

| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR2-01 | **Analisis dampak**: `grep` semua pemakaian (lihat §8) dan tulis daftar file di bagian *Hasil Analisis Dampak* di bawah | Daftar lengkap, belum ada kode diubah | DONE |
| CR2-02 | Perbarui semua dokumen di §5 | Dokumen konsisten satu sama lain | DONE |
| CR2-03 | `types/api.ts`: enum, `dp_percent`, `AwardBody`; konstanta `MIN_DP_PERCENT`, `MAX_DP_PERCENT` | Typecheck lulus | DONE |
| CR2-04 | Util murni `lib/payment.ts`: `calcDpAmounts(total, percent)`, `isValidDpPercent`, `getStageLabel(stage, contract)`, `getSchemeLabel(contract)`; hapus `estimateDp/estimateFinal` lama | Unit test lulus (total genap/ganjil, batas 10 & 90) | DONE |
| CR2-05 | Mock: `award` menerima `dp_percent`, validasi 10–90 bulat (`DP_PERCENT_INVALID`), hitung `dp_amount`/`final_amount`, buat catatan `payments`; seed: ubah kontrak lama ke `dp_percentage` (50) + tambah satu kontrak 30% | Mock mengikuti kontrak baru | DONE |
| CR2-06 | `AwardDialog`: kartu skema DP memuat input persentase (angka + simbol %, chip cepat 30 / 50 / 70), preview "perkiraan" DP dan pelunasan secara langsung, pesan validasi, error 422 dipetakan ke field | T-15 varian lolos | DONE |
| CR2-07 | Ganti semua label statis "DP 50%"/"Pelunasan 50%"/"50:50" memakai `getStageLabel` & `getSchemeLabel`: ringkasan kontrak, `PaymentPanel`, daftar kontrak, halaman pembayaran, dashboard | Tidak ada "50" yang tersisa kecuali data | DONE |
| CR2-08 | Beranda: kartu skema & contoh hitungan (mis. Rp1.000.000, DP 30% → Rp300.000 + Rp700.000) dan FAQ nomor 4 | Teks akurat | DONE |
| CR2-09 | Perbarui `testing.md` + jalankan skenario §7 di mock | Semua OK | DONE |
| CR2-10 | Audit sisa referensi lama (§8) + quality gate | `grep` bersih; typecheck/lint/build lulus | DONE |
| CR2-11 | Isi `docs/changelog.md`, `progress.md` §7, bagian *Hasil* di bawah; **berhenti** dan lapor | Terisi | DONE |

## 7. Skenario Uji Tambahan

| ID | Skenario | Hasil |
|---|---|---|
| T-15a | DP 50% total Rp1.250.000 | OK (2026-11-25) — DP Rp625.000, pelunasan Rp625.000 |
| T-15b | DP 30% total Rp1.000.000 | OK (2026-11-25) — DP Rp300.000, pelunasan Rp700.000; label "DP 30%" dan "Pelunasan 70%" |
| T-15c | DP 33% total Rp1.000.001 (ganjil) | OK (2026-11-25) — DP = floor → Rp330.000; pelunasan Rp670.001; jumlah = total |
| T-15d | Input 0, 5, 9, 91, 95, 100, 12.5, kosong | OK (2026-11-25) — Ditolak di form; request langsung ke mock/backend ditolak 422 `DP_PERCENT_INVALID` |
| T-15e | Vendor melihat persentase di kontrak | OK (2026-11-25) — Tampil dan tidak dapat diubah |
| T-15f | Skema DP: vendor belum boleh mengirim pembaruan sebelum DP `confirmed` | OK (2026-11-25) — Gerbang DP tetap bekerja untuk persentase mana pun |
| T-14 | Skema `full_after_completion` | OK (2026-11-25) — Tidak berubah; `dp_percent` null, tidak ada baris DP |

## 8. Audit Sisa Referensi (jalankan di akhir)

```bash
grep -rniE "dp_50_50|50 ?[:/%] ?50|dp 50|pelunasan 50|estimateDp|estimateFinal" src docs AGENTS.md README.md
```
Setiap temuan harus: dihapus, diganti, atau dibenarkan (mis. contoh hitungan yang memang bernilai 50).

## 9. Hasil Analisis Dampak (diisi agent di CR2-01)

Daftar file, fungsi, dan komponen terdampak hasil audit grep:

1. **Dokumentasi & Panduan Aturan:**
   - `AGENTS.md`: Hapus batasan "DP selain 50%" di §5 Aturan Keras, sesuaikan dengan termin maksimal 2 tahap.
   - `README.md`: Bagian 1 (penjelasan skema pembayaran) dan bagian 6 (skenario demo pemilihan persentase DP).
   - `docs/prd.md`: §6 Penjelasan skema `dp_percentage` dan fleksibilitas persentase bagi Pencari Jasa.
   - `docs/business-rules.md`: §2 label dinamis, §3 rumus integer Rupiah `calcDpAmounts`, §4, §6.2-§6.3 matriks aksi.
   - `docs/api-contract.md`: §2 tipe enum `PaymentScheme`, interface `Contract` (`dp_percent`), §3.3 `AwardBody` (`dp_percent`), §6 error `DP_PERCENT_INVALID`, §8 seed mock, §9 contoh respons JSON.
   - `docs/pages-and-routes.md`: §3.8 interaksi `AwardDialog`, §3.11 ringkasan kontrak, §3.13 alur pembayaran.
   - `docs/design.md`: §7.1 butir 7 kartu skema, §7.3, §7.4, §9.4 FAQ nomor 4.
   - `docs/testing.md`: Skenario uji T-15 dan sub-skenario T-15a sampai T-15f.
   - `docs/backend-sync.md`: Update Q-04, penambahan Q-21 (migrasi kolom `dp_percent`), Q-22 (rumus pembulatan integer), Q-23 (tahap pembayaran).

2. **Types, Skema & Konstanta:**
   - `src/types/api.ts`: Enum `PaymentScheme` ('full_after_completion' | 'dp_percentage'), field `dp_percent: number | null` di `Contract`, `dp_percent?: number` di `AwardBody`.
   - `src/config/constants.ts`: Penambahan `MIN_DP_PERCENT = 10`, `MAX_DP_PERCENT = 90`, `DEFAULT_DP_PERCENT = 50`.
   - `src/features/jobs/schemas.ts`: Skema validasi pembuatan pekerjaan untuk `payment_scheme`.
   - `src/services/jobs.ts`: Tipe `payment_scheme`.

3. **Utilitas & Unit Testing:**
   - `src/lib/format.ts`: Penghapusan fungsi lama `estimateDp`.
   - `src/lib/format.test.ts`: Penghapusan tes `estimateDp`.
   - `src/lib/payment.ts`: Pembuatan utilitas murni `calcDpAmounts(total, percent)`, `isValidDpPercent(percent)`, `getStageLabel(stage, contract)`, `getSchemeLabel(contract)`.
   - `src/lib/payment.test.ts`: Pengujian unit lengkap untuk kasus total ganjil/genap, batas min 10% dan maks 90%, serta pelabelan dinamis.
   - `src/features/contracts/permissions.test.ts`: Penyesuaian mock contract object ke `dp_percentage`.

4. **Mock Backend & Data Seed:**
   - `src/mocks/handlers/contracts.ts`: Handler `POST /jobs/:id/award` memvalidasi `dp_percent` (10..90 bulat), menghitung `dp_amount` dan `final_amount`, serta inisialisasi `payments`.
   - `src/mocks/handlers/jobs.ts`: Penyesuaian tipe skema pekerjaan.
   - `src/mocks/handlers/payments.ts`: Pengecekan skema `dp_percentage`.
   - `src/mocks/seed.ts`: Pembaruan kontrak seed `payment_scheme: 'dp_percentage'` dengan `dp_percent: 50` dan kontrak tambahan `dp_percent: 30`.

5. **Komponen Antarmuka Pengguna (UI):**
   - `src/features/bids/AwardDialog.tsx`: Input persentase DP interaktif, chip pilihan cepat 30%, 50%, 70%, validasi pesan error inline dan mapping error 422 `DP_PERCENT_INVALID`.
   - `src/features/contracts/ContractSummary.tsx`: Menggunakan `getSchemeLabel` dan `getStageLabel` untuk label dinamis.
   - `src/features/contracts/ContractsListPage.tsx`: Label skema dinamis di kartu daftar kontrak.
   - `src/features/payments/PaymentPanel.tsx`: Menampilkan persentase dinamis pada badge tahap pembayaran (misal: "Tahap 1: Uang Muka (DP 30%)").
   - `src/features/payments/PaymentsSummaryPage.tsx`: Label dinamis pada ringkasan pembayaran dan tahap berikutnya.
   - `src/features/payments/RecordPaymentDialog.tsx`: Judul dialog tahap dinamis.
   - `src/pages/shared/ContractDetailPage.tsx`: Banner peringatan gerbang DP dinamis.
   - `src/pages/public/HomePage.tsx`: Kartu skema di landing page dan jawaban FAQ disesuaikan dengan contoh persentase bebas.
   - `src/pages/public/JobDetailPage.tsx` & `src/pages/requester/RequesterJobDetailPage.tsx`: Label skema pada detail pekerjaan.

## 10. Catatan Pelaksanaan (diisi agent)

1. **Eksekusi Docs-First & Pelacakan Task:** Seluruh 11 task diselesaikan berurutan, masing-masing dengan verifikasi quality gate (`test`, `typecheck`, `lint`, `build`) dan commit berawalan `cr2-XX:`.
2. **Integritas Nominal Integer Rupiah:** Menggunakan utilitas `calcDpAmounts(total, percent)` dengan rumus `dp_amount = Math.floor(total * percent / 100)` dan `final_amount = total - dp_amount`. Hal ini menjamin nilai DP dan pelunasan selalu bulat dan jumlah keduanya tepat sama dengan total nilai kontrak (termasuk kasus ganjil seperti Rp1.000.001 dengan DP 33%).
3. **Validasi Persentase:** Bilangan bulat 10..90 divalidasi di form UI dan mock backend (`DP_PERCENT_INVALID` 422).
4. **Pembersihan Kode Lama:** Seluruh referensi tipe enum `dp_50_50`, utilitas lama `estimateDp`, dan teks statis `50%` telah dibersihkan dari kode `src/`. Semua komponen sekarang mengonsumsi fungsi pelabelan dinamis `getSchemeLabel` dan `getStageLabel`.
5. **Verifikasi Pengujian:** Seluruh skenario pengujian T-15a s.d. T-15f serta T-14 diverifikasi lulus di mode mock dan ditandai `OK (2026-11-25)` di `docs/testing.md`. Sebanyak 19 unit test vitest lulus 100%.
