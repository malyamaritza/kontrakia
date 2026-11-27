# CR-06 — Validasi Ketik Kalimat (Terima Vendor & Terima Kontrak)

- **Status:** DONE
- **Dibuat:** 2026-11-25
- **Branch:** `cr/06-typed-confirmation` · **Tag rollback:** `pre-cr-06`
- **Jenis:** perilaku UI (frontend saja, **tidak berdampak ke backend**)
- **Catatan:** ini pengaman di sisi tampilan agar pengguna yakin. Validasi bisnis tetap di backend.

## 1. Ringkasan

Aksi yang mengikat secara hukum/uang tidak cukup dengan tombol "OK". Pengguna harus **mengetik kalimat persetujuan** sebelum tombol aktif.

| Aksi | Siapa | Kalimat yang diketik | Aktif |
|---|---|---|---|
| Memilih/menerima vendor (award) | Pencari Jasa | `saya menerima vendor ini` | Ya |
| Menyetujui kontrak | Pencari Jasa **dan** Vendor | `saya menerima kontrak ini` | Ya |
| Menerima hasil pekerjaan | Pencari Jasa | `saya menerima hasil pekerjaan ini` | Tidak (opsional) |
| Mengonfirmasi pembayaran diterima | Vendor | `saya sudah menerima pembayaran ini` | Tidak (opsional) |

Dua aksi terakhir disediakan sebagai **saklar konfigurasi** (default mati). Cukup ubah `enabled` bila ingin diaktifkan.

## 2. Keputusan (asumsi)

| # | Keputusan | Nilai |
|---|---|---|
| D1 | Pencocokan | Tidak peka huruf besar-kecil; spasi ganda dan spasi tepi diabaikan; titik di akhir diabaikan |
| D2 | Tempel (paste) | **Diblokir** pada kolom ini (harus mengetik); ada petunjuk "Ketik manual". Saklar `blockPaste` di konfigurasi |
| D3 | Kalimat | Ditampilkan jelas di dialog (tebal), bukan tersembunyi |
| D4 | Ringkasan | Dialog selalu menampilkan **apa yang diterima** (pihak, nilai, skema, tenggat) sehingga pengguna membaca sebelum mengetik |
| D5 | Setelah konfirmasi | Tombol `loading`, kolom terkunci, tidak bisa kirim dua kali |

## 3. Konfigurasi (`config/typedConfirm.ts`)

```ts
export const TYPED_CONFIRM = {
  award_vendor:      { enabled: true,  phrase: 'saya menerima vendor ini',            blockPaste: true },
  approve_contract:  { enabled: true,  phrase: 'saya menerima kontrak ini',           blockPaste: true },
  accept_completion: { enabled: false, phrase: 'saya menerima hasil pekerjaan ini',   blockPaste: true },
  confirm_payment:   { enabled: false, phrase: 'saya sudah menerima pembayaran ini',  blockPaste: true },
} as const;
export type TypedConfirmKey = keyof typeof TYPED_CONFIRM;

export const normalizePhrase = (s: string) =>
  s.trim().toLowerCase().replace(/\s+/g, ' ').replace(/\.$/, '');
export const phraseMatches = (input: string, phrase: string) =>
  normalizePhrase(input) === normalizePhrase(phrase);
```

Jika `enabled: false`, aksi memakai `ConfirmDialog` biasa.

## 4. Komponen `TypedConfirmDialog` (`components/shared`)

Props: `actionKey: TypedConfirmKey`, `title`, `summary: ReactNode`, `consequences: string[]`, `confirmLabel`, `onConfirm()`, `isPending`, `tone?: 'default' | 'danger'`, `open`, `onOpenChange`.

Susunan dialog:
```
Judul (mis. "Terima vendor ini?")
┌ Ringkasan ─────────────────────────────┐
│ Vendor: Katering Bu Sari (Usaha)       │
│ Nilai: Rp1.250.000                     │
│ Skema: DP 30% + pelunasan 70%          │
└────────────────────────────────────────┘
Setelah ini:
 • Kontrak dibuat dan menunggu persetujuan Vendor.
 • Isi kontrak tidak dapat diubah.
Ketik  saya menerima vendor ini  untuk melanjutkan
[ ______________________________ ]   (✓ saat cocok)
[Batal]                [Terima vendor]   ← nonaktif sampai cocok
```

Perilaku:
- Fokus awal ke kolom ketik. ESC/Batal menutup dan **mengosongkan** isian.
- Tombol aksi `disabled` sampai `phraseMatches`; Enter hanya mengirim bila cocok.
- Tanda cocok memakai ikon + teks "Sesuai" (bukan hanya warna). Bila belum cocok setelah kehilangan fokus: "Kalimat belum sesuai. Ketik persis seperti di atas."
- `autoComplete="off"`, `spellCheck={false}`, `onPaste` dicegah bila `blockPaste`.
- Label kolom terhubung ke teks kalimat dengan `aria-describedby`; status cocok diumumkan dengan `aria-live="polite"`.
- Ukuran mobile: dialog menjadi panel dari bawah; keyboard tidak menutupi tombol aksi.

## 5. Penerapan

| Lokasi | Perubahan |
|---|---|
| `AwardDialog` | Menjadi **2 langkah**: (1) pilih skema + persentase DP + alasan bila bukan termurah → (2) `TypedConfirmDialog` `award_vendor` dengan ringkasan vendor, nilai, skema |
| Detail kontrak, tombol "Setujui kontrak" | Ganti `ConfirmDialog` dengan `TypedConfirmDialog` `approve_contract` (kedua peran). Ringkasan: pihak lawan, nilai, skema, tenggat, ruang lingkup singkat |
| Terima hasil / konfirmasi pembayaran | Memakai `TypedConfirmDialog` bila `enabled: true`, jika tidak tetap `ConfirmDialog` |

Kosakata tombol (`design.md` §9.2): `Terima vendor` (aksi akhir award), `Setujui kontrak`.

## 6. Dokumen yang Harus Diperbarui

| File | Bagian |
|---|---|
| `AGENTS.md` | §5 WAJIB: "Aksi mengikat (award, setujui kontrak) memakai `TypedConfirmDialog`" |
| `docs/design.md` | §5 tabel komponen (tambah `TypedConfirmDialog`), §9.2 tabel kosakata |
| `docs/pages-and-routes.md` | §3.8 `AwardDialog` dua langkah, §3.11 persetujuan |
| `docs/business-rules.md` | catatan bahwa ini pengaman UI, bukan aturan backend |
| `docs/testing.md` | skenario T-11a s.d. T-11f |

## 7. Task (tracking)

| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR6-01 | **Analisis dampak** (semua pemakaian `ConfirmDialog` pada aksi award/approve/accept/confirm) dan isi §9 | Daftar lengkap | DONE |
| CR6-02 | Perbarui dokumen §6 | Konsisten | DONE |
| CR6-03 | `config/typedConfirm.ts` + unit test `normalizePhrase`/`phraseMatches` (spasi ganda, huruf besar, titik akhir, kalimat salah) | Test lulus | DONE |
| CR6-04 | Komponen `TypedConfirmDialog` + tampil di `/__styleguide` | Perilaku §4 | DONE |
| CR6-05 | `AwardDialog` dua langkah (gabung dengan persentase DP dari CR-02 bila sudah selesai) | Langkah 2 memakai `TypedConfirmDialog` | DONE |
| CR6-06 | Persetujuan kontrak (kedua peran) memakai `TypedConfirmDialog` | T-10, T-11 tetap lolos | DONE |
| CR6-07 | Hubungkan saklar `accept_completion` & `confirm_payment` (default mati) | Mengubah `enabled` mengganti dialognya | DONE |
| CR6-08 | Uji §8, audit, changelog, `progress.md` §7; **berhenti** dan lapor | Terisi | DONE |

## 8. Skenario Uji

| ID | Skenario | Hasil |
|---|---|---|
| T-11a | Buka dialog terima vendor; kolom kosong | Tombol aksi nonaktif |
| T-11b | Ketik kalimat salah / sebagian | Tetap nonaktif; pesan "belum sesuai" setelah kehilangan fokus |
| T-11c | Ketik `  SAYA   menerima Vendor ini. ` | Dianggap cocok; tombol aktif |
| T-11d | Coba tempel (Ctrl+V / klik kanan) | Diblokir; petunjuk "Ketik manual" tampil |
| T-11e | Klik aksi dua kali cepat | Hanya satu request terkirim |
| T-11f | Tutup dialog lalu buka lagi | Isian kosong |
| T-11g | Setujui kontrak sebagai Pencari Jasa lalu sebagai Vendor | Keduanya diminta mengetik `saya menerima kontrak ini` |
| T-11h | Navigasi keyboard + pembaca layar | Fokus terkunci di dialog; status cocok diumumkan |

## 9. Hasil Analisis Dampak (diisi agent di CR6-01)

Daftar file terdampak:

1. **Konfigurasi & Utilitas:**
   - `src/config/typedConfirm.ts` *(baru)*: `TYPED_CONFIRM`, `TypedConfirmKey`, `normalizePhrase`, `phraseMatches`.
   - `src/config/typedConfirm.test.ts` *(baru)*: Unit test normalisasi & pencocokan kalimat.

2. **Komponen Shared & Styleguide:**
   - `src/components/shared/TypedConfirmDialog.tsx` *(baru)*: Dialog konfirmasi dengan validasi ketik kalimat, ringkasan, konsekuensi, blokir paste, dan a11y.
   - `src/pages/shared/StyleguidePage.tsx`: Contoh interaktif `TypedConfirmDialog` di `/__styleguide`.

3. **Penerapan pada Alur Bisnis:**
   - `src/features/bids/AwardDialog.tsx`: Menjadi 2 langkah; langkah 2 memakai `TypedConfirmDialog` (`award_vendor`).
   - `src/features/contracts/ApprovalStatus.tsx`: Mengganti `ConfirmDialog` dengan `TypedConfirmDialog` (`approve_contract`) untuk kedua peran.
   - `src/pages/shared/ContractDetailPage.tsx`: Aksi terima hasil (`accept_completion`) membaca saklar `TYPED_CONFIRM.accept_completion.enabled`.
   - `src/features/payments/PaymentPanel.tsx`: Aksi konfirmasi pembayaran (`confirm_payment`) membaca saklar `TYPED_CONFIRM.confirm_payment.enabled`.

4. **Dokumentasi:**
   - `AGENTS.md`, `docs/design.md`, `docs/pages-and-routes.md`, `docs/business-rules.md`, `docs/testing.md`, `docs/progress.md`.

## 10. Catatan Pelaksanaan (diisi agent)

_Catatan: Seluruh 8 task CR-06 selesai berurutan pada branch `cr/06-typed-confirmation` (dari `main` yang memuat CR-02 dan CR-03). `TypedConfirmDialog` diterapkan pada `AwardDialog` (2 langkah) dan `ApprovalStatus` (kedua peran), serta saklar `accept_completion` dan `confirm_payment` terhubung (default mati). Skenario T-11a s.d. T-11h terverifikasi di mock dan 22 unit test vitest lulus._
