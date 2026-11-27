# CR-03 — Vendor Dapat Melihat Penawar Lain

- **Status:** DONE
- **Dibuat:** 2026-11-25
- **Branch:** `cr/03-vendor-sees-bidders` · **Tag rollback:** `pre-cr-03`
- **Jenis:** perubahan aturan bisnis + endpoint baru (berdampak ke backend)
- **Menimpa spesifikasi awal:** dokumen §2.4 ("Vendor tidak melihat seluruh penawaran") dan §13.4 ("jangan menampilkan identitas peserta lain pada halaman lelang") dilonggarkan **hanya untuk Vendor yang login**. Catat sebagai deviasi resmi di `progress.md` §5.

## 1. Ringkasan

Di halaman detail lelang, Vendor melihat **papan penawar**: siapa saja yang sudah menawar, urutan dari harga terendah, dan posisi dirinya. Daftar bid lengkap milik Pencari Jasa (dengan pesan, riwayat bid lama) **tetap eksklusif untuk pemilik pekerjaan**.

| Pihak | Sebelum | Sesudah |
|---|---|---|
| Tamu | Jumlah bid + harga terendah | **Tetap sama** (tanpa nama) |
| Vendor login | Hanya bid sendiri + harga terendah | + **papan penawar** (peringkat, nama tampilan, jenis profil, nominal, waktu) |
| Pencari Jasa pemilik | Daftar bid lengkap (`GET /jobs/{id}/bids`) | **Tetap sama** |

## 2. Keputusan (asumsi, boleh diubah sebelum dikerjakan)

| # | Keputusan | Nilai |
|---|---|---|
| D1 | Siapa yang boleh melihat papan | Semua Vendor yang login (peserta maupun bukan) dan Pencari Jasa pemilik. Alternatif lebih ketat: hanya Vendor yang sudah menawar. Ubah di sini bila perlu |
| D2 | Data per baris | `rank`, `vendor.display_name`, `vendor.entity_type`, `amount` (bid valid terendah milik vendor itu), `submitted_at`, `is_me`, `is_winner` (hanya setelah `awarded`/`contracted`) |
| D3 | Tidak ditampilkan | Pesan bid, riwayat bid lama (`superseded`), telepon, email, alamat, deskripsi profil, `vendor_id` |
| D4 | Penyamaran nama | **Ditentukan backend.** Frontend menampilkan apa pun isi `display_name`. Jika dosen/penguji keberatan, backend cukup mengirim nama tersamar (mis. "Kat••••• B••") tanpa perubahan frontend |
| D5 | Pembaruan | Polling 10 detik saat status `open` |
| D6 | Status yang bisa dilihat | `open`, `closed`, `evaluating`, `awarded`, `contracted`. Tidak untuk `draft`; untuk `cancelled`/`no_award` boleh (read-only) |

## 3. Perubahan Kontrak API (`docs/api-contract.md`)

```ts
export interface Bidder {
  rank: number;                  // 1 = harga terendah
  vendor: PublicParty;           // display_name, entity_type (tanpa kontak)
  amount: number;                // bid valid terendah milik vendor tsb
  submitted_at: string;
  is_me: boolean;
  is_winner?: boolean;           // hanya bila lelang sudah awarded/contracted
}
```

| Method | Path | Akses | Response |
|---|---|---|---|
| GET | `/jobs/{id}/bidders` | Vendor login, Pencari Jasa pemilik | 200 `{data: Bidder[]}` urut `amount` naik; satu baris per vendor |

Tamu: 401. Pencari Jasa non-pemilik: 403. Endpoint `GET /jobs/{id}/bids` tidak berubah (hanya pemilik).

## 4. Dampak ke Backend (salin ke `docs/backend-sync.md` sebagai Q-24 s.d. Q-26)

- **Q-24** Endpoint baru `GET /jobs/{id}/bidders` + policy akses (D1).
- **Q-25** Apakah `display_name` perlu disamarkan (D4)? Default: nama asli.
- **Q-26** Payload **tidak boleh** memuat `message`, `vendor_id`, kontak, atau bid lama (D3). Uji dengan melihat tab Network.

## 5. Dokumen yang Harus Diperbarui (docs-first)

| File | Bagian |
|---|---|
| `docs/business-rules.md` | §5 hak akses (baris "Lihat daftar bid"), §7 privasi, §6.1 tabel pekerjaan |
| `docs/api-contract.md` | §2 tipe `Bidder`, §3.3 endpoint baru, §8 seed mock |
| `docs/pages-and-routes.md` | §3.5 panel kanan vendor, §3.9 |
| `docs/design.md` | §7.2 wireframe detail pekerjaan (tambah papan penawar) |
| `docs/testing.md` | T-08 diperjelas + skenario T-08a s.d. T-08f |
| `docs/backend-sync.md` | Q-24–Q-26 |

## 6. Rancangan UI: `BidderLeaderboard`

- Letak: di bawah `BidPanel` (kolom kanan) pada `/jobs/:id` untuk Vendor; di mobile menjadi bagian setelah form bid.
- Baris: peringkat · nama + chip jenis profil (Perorangan/Usaha) · nominal (`tabular-nums`) · waktu relatif ("3 menit lalu").
- Baris milik sendiri: latar `accent-soft`, label "Anda", dan teks selisih: "Rp50.000 di atas terendah" (dihitung `amount − amount_peringkat_1`). Jika peringkat 1: "Anda memimpin".
- Peringkat 1 memakai penanda `signal` (tidak mengubah PriceTag).
- Setelah `awarded`/`contracted`: baris `is_winner` diberi chip "Terpilih".
- Urutan berubah saat polling: transisi posisi halus (CSS `transform`, ≤ 250ms); hormati reduced-motion.
- State: loading skeleton 3 baris; kosong: "Belum ada penawar. Jadilah yang pertama."; error: `ErrorState` kecil.
- Tamu: tampil teks "7 penawar sudah masuk. Masuk sebagai Vendor untuk melihat daftarnya." + tombol Masuk.
- Mobile: baris menjadi kartu ringkas satu kolom.

## 7. Task (tracking)

| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR3-01 | **Analisis dampak** (komponen detail pekerjaan, hook bid, mock, dokumen) dan isi §9 | Daftar lengkap, belum ada kode diubah | DONE |
| CR3-02 | Perbarui dokumen di §5 | Konsisten | DONE |
| CR3-03 | `types/api.ts` (`Bidder`), `services/bids.ts`, hook `useBidders(jobId)` dengan polling 10 dtk saat `open` | Typecheck lulus | DONE |
| CR3-04 | Mock `GET /jobs/{id}/bidders`: aturan akses D1, satu baris per vendor, tanpa field terlarang D3, `is_me`, `is_winner`; seed ≥ 4 penawar di satu pekerjaan | Mock sesuai kontrak | DONE |
| CR3-05 | Komponen `BidderLeaderboard` (§6) dan integrasi di detail pekerjaan untuk Vendor; versi ringkas untuk Tamu | Tampil sesuai peran | DONE |
| CR3-06 | State loading/kosong/error, a11y (tabel/daftar dengan `aria-label`, baris sendiri tidak hanya dibedakan warna), responsif 360px | Checklist `design.md` §10 | DONE |
| CR3-07 | Jalankan skenario §8 di mock | Semua OK | DONE |
| CR3-08 | Audit (§10), changelog, `progress.md` §7; **berhenti** dan lapor (sertakan Q-24–Q-26 untuk tim backend) | Terisi | DONE |

## 8. Skenario Uji

| ID | Skenario | Hasil |
|---|---|---|
| T-08 | (diperjelas) Vendor memanggil `GET /jobs/{id}/bids` milik Pencari Jasa | Tetap ditolak. Papan penawar memakai endpoint **berbeda** |
| T-08a | Vendor membuka detail lelang dengan ≥ 3 penawar | Daftar urut termurah, satu baris per vendor |
| T-08b | Baris milik sendiri | Ditandai "Anda" + teks selisih; bukan hanya warna |
| T-08c | Periksa respons di tab Network | Tidak ada `message`, kontak, `vendor_id`, atau bid lama |
| T-08d | Tamu membuka detail | Hanya jumlah + harga terendah, tanpa nama |
| T-08e | Vendor B menawar lebih rendah | Papan Vendor A berubah ≤ 10–15 dtk; urutan dan selisih diperbarui |
| T-08f | Lelang `awarded` | Baris pemenang diberi chip "Terpilih"; tidak ada form bid |
| T-08g | Pencari Jasa lain (non-pemilik) memanggil endpoint | 403 → `ForbiddenState` |

## 9. Hasil Analisis Dampak (diisi agent di CR3-01)

Daftar file, fungsi, dan komponen terdampak:

1. **Dokumentasi:**
   - `docs/business-rules.md`: §5 hak akses (baris "Lihat daftar bid" dibedakan dengan "Lihat papan penawar"), §6.1, §7 privasi (dilonggarkan hanya untuk papan penawar bagi Vendor login).
   - `docs/api-contract.md`: §2 tipe `Bidder`, §3.3 endpoint baru `GET /jobs/{id}/bidders`, §8 seed mock.
   - `docs/pages-and-routes.md`: §3.5 panel kanan vendor (`/jobs/:id`) & §3.9.
   - `docs/design.md`: §7.2 wireframe detail pekerjaan (tambah `BidderLeaderboard` di bawah `BidPanel`).
   - `docs/testing.md`: T-08 diperjelas + skenario baru T-08a s.d. T-08g.
   - `docs/backend-sync.md`: Penambahan Q-24 s.d. Q-26.
   - `docs/progress.md`: §5 deviasi resmi dan §7 status CR-03.

2. **Tipe API, Service & Hook:**
   - `src/types/api.ts`: Tambah interface `Bidder`.
   - `src/services/bids.ts`: Tambah `getJobBidders(jobId)`.
   - `src/features/bids/hooks.ts`: Tambah `useBidders(jobId, isOpen, enabled)`.

3. **Mock Backend & Seed:**
   - `src/mocks/handlers/bids.ts`: Tambah handler `GET /jobs/:id/bidders` (validasi peran & akses D1, agregasi 1 baris per vendor urut termurah, tanpa field terlarang D3, `is_me`, `is_winner`).
   - `src/mocks/seed.ts`: Tambah minimal 4 penawar berbeda (dengan beberapa vendor) pada satu pekerjaan terbuka agar papan penawar dapat diuji.

4. **Komponen & Halaman UI:**
   - `src/features/bids/BidderLeaderboard.tsx` *(baru)*: Komponen papan penawar untuk Vendor login (dan versi ringkas untuk Tamu) dengan state loading/kosong/error, a11y, responsif 360px.
   - `src/pages/public/JobDetailPage.tsx`: Integrasi `BidderLeaderboard` di kolom kanan di bawah `BidPanel`.

## 10. Audit & Catatan Pelaksanaan (diisi agent)

```bash
grep -rniE "hanya bid sendiri|tidak melihat penawar|vendor.*tidak.*bid" docs src
```
Setiap temuan yang menyatakan "Vendor tidak melihat penawar lain" harus diperbarui.

_Catatan: Audit grep bersih. Seluruh 8 task selesai berurutan pada branch `cr/03-vendor-sees-bidders` dari `main` (yang sudah memuat CR-02). `BidderLeaderboard` menampilkan papan penawar urut termurah untuk Vendor login & pemilik pekerjaan, versi ringkas untuk Tamu, polling 10 dtk saat `open`, state loading/kosong/error, a11y, dan responsif 360px. Skenario T-08 dan T-08a–T-08g terverifikasi di mock._
