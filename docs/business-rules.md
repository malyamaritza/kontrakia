# Aturan Bisnis & Matriks Aksi UI

Sumber: dokumen spesifikasi §9, §10, §2.4. Dokumen ini menerjemahkannya menjadi aturan yang dipakai frontend. **Backend tetap memvalidasi semuanya**; frontend hanya mengatur tampilan dan validasi awal.

## 1. Aturan Reverse Auction (untuk validasi awal & pesan UI)

1. Bid hanya diterima jika pekerjaan `open` dan waktu server belum melewati `ends_at`.
2. `price_floor` wajib > Rp0. Bid nol/negatif ditolak.
3. Jika `budget_max` diisi, bid tidak boleh melebihi `budget_max`.
4. Bid pertama harus di antara `price_floor` dan `budget_max` (jika ada).
5. Bid berikutnya harus **lebih rendah dari harga terendah saat ini** dan **tidak lebih rendah dari `price_floor`**.
6. Vendor boleh mengirim bid baru yang lebih rendah selama lelang terbuka. Bid lama tidak dihapus (jadi riwayat, `superseded`). Bid tidak bisa diedit.
7. Uang = integer Rupiah.
8. Waktu server = acuan sah.
9. Bid diurutkan dari termurah. Pencari Jasa memilih **satu** vendor.
10. Jika yang dipilih **bukan** bid valid termurah, **alasan wajib** diisi.
11. Satu pekerjaan: maksimal satu pemenang & satu kontrak.
12. Pencari Jasa **tidak boleh** bid di pekerjaan miliknya sendiri.

### Validasi bid di frontend (hanya sebagai bantuan)

```ts
// lib/validators/bid.ts — dipakai oleh form, TIDAK menggantikan validasi server
export function getBidHints(job: { price_floor: number | null; budget_max: number | null;
  current_lowest_amount: number | null }) {
  const upper = job.current_lowest_amount !== null
    ? job.current_lowest_amount - 1        // harus lebih rendah dari terendah
    : job.budget_max;                       // bid pertama: batas atas = budget_max (jika ada)
  const lower = job.price_floor;            // bisa null jika disembunyikan server
  return { lower, upper };
}
```

Aturan form: `amount` integer > 0, tidak lebih dari `upper` (jika ada), tidak kurang dari `lower` (jika ada). Selalu tetap tangani error 422 dari server (sumber kebenaran). Peta kode error → pesan ada di `api-contract.md` §6.

## 2. Status & Label UI

### Pekerjaan (`JobStatus`)

| Nilai | Label UI | Tone badge | Makna |
|---|---|---|---|
| `draft` | Draft | neutral | Belum dipublikasikan |
| `open` | Lelang dibuka | brand | Menerima bid |
| `closed` | Lelang ditutup | warning | Periode bid berakhir |
| `evaluating` | Sedang dievaluasi | warning | Pencari Jasa meninjau bid |
| `awarded` | Vendor dipilih | info | Menunggu persetujuan kontrak |
| `contracted` | Berkontrak | success | Kontrak aktif |
| `no_award` | Tanpa pemenang | neutral | Tidak ada vendor dipilih |
| `cancelled` | Dibatalkan | danger | Status akhir, alasan disimpan |

> `closed` dan `evaluating` diperlakukan **sama** di UI (halaman evaluasi bid). Backend yang menentukan transisinya.

### Bid (`BidStatus`)
`valid` → "Valid" (brand) · `superseded` → "Digantikan" (neutral) · `rejected` → "Ditolak" (danger).

### Kontrak (`ContractStatus`)

| Nilai | Label UI | Tone | Makna |
|---|---|---|---|
| `awaiting_approval` | Menunggu persetujuan | warning | Kedua pihak belum sama-sama setuju |
| `active` | Aktif | brand | Kedua pihak setuju; siap dimulai |
| `in_progress` | Sedang dikerjakan | info | Vendor mengerjakan |
| `awaiting_acceptance` | Menunggu penerimaan | warning | Hasil dikirim, menunggu pemeriksaan |
| `revision_requested` | Perlu perbaikan | danger | Pencari Jasa minta perbaikan (alasan) |
| `completed` | Hasil diterima | success | Pembayaran akhir dibuka |
| `closed` | Selesai | success | Hasil diterima + semua pembayaran wajib `confirmed` |
| `cancelled` | Dibatalkan | neutral | Dibatalkan dengan alasan |

### Pembayaran (`PaymentStatus`)

| Nilai | Label UI | Tone |
|---|---|---|
| `not_due` | Belum jatuh tempo | neutral |
| `awaiting_payment` | Menunggu pembayaran | warning |
| `awaiting_confirmation` | Menunggu konfirmasi vendor | info |
| `confirmed` | Terkonfirmasi | success |
| `rejected` | Ditolak | danger |

### Label tahap & skema
- `stage`: `full` → "Pelunasan 100%", `dp` → dinamis mengikuti persentase (mis. "DP 30%"), `final` → dinamis mengikuti sisa (mis. "Pelunasan 70%").
- `payment_scheme`: `full_after_completion` → "Pelunasan 100% setelah selesai", `dp_percentage` → dinamis (mis. "DP 30% + pelunasan 70%").

## 3. Perhitungan Pembayaran

- Nilai kontrak `total_price` = harga bid terpilih.
- `full_after_completion`: 1 pembayaran = `total_price`.
- `dp_percentage`: DP = `dp_percent`% (10..90), pelunasan = `(100 - dp_percent)`%.
  Rumus pembulatan integer Rupiah:
  `dp_amount = Math.floor(total_price * dp_percent / 100)`
  `final_amount = total_price - dp_amount`
  Contoh Rp1.000.000 dengan DP 30% → DP Rp300.000 + pelunasan Rp700.000.
  Contoh ganjil Rp1.000.001 dengan DP 33% → DP Rp330.000 + pelunasan Rp670.001 (jumlah tepat = `total_price`).
- **Frontend menampilkan angka dari API** (`payment.amount`, `contract.dp_amount`, `contract.final_amount`).
- Preview "perkiraan" di dialog pemilihan pemenang dihitung via `calcDpAmounts(total_price, dp_percent)` dan diberi label "perkiraan".
- **Skema pembayaran saat memilih vendor (`AwardDialog`)**: otomatis mengikuti `job.payment_scheme` yang sudah dipilih saat membuat pekerjaan (tidak ada pilihan ulang skema; jika `dp_percentage`, Pencari Jasa menentukan persentase DP 10%–90%).
- **Batas waktu memilih vendor**: maksimal **2 × 24 jam (48 jam)** setelah lelang ditutup (`ends_at`).
- **Batas waktu persetujuan kontrak oleh Vendor**: maksimal **2 × 24 jam (48 jam)** setelah kontrak dibuat (`created_at`). Jika terlewati, Pencari Jasa diberi pemberitahuan untuk memilih: perpanjang 2 hari lagi, batalkan kontrak dan pilih vendor lain, atau batalkan pekerjaan.
- **Batas waktu kirim bukti DP**: maksimal **24 jam** setelah kontrak disetujui kedua pihak (`vendor_approved_at`).
- **Batas waktu pelunasan / pembayaran 100%**: maksimal **24 jam** setelah pekerjaan disepakati selesai (`completed_at`).
- Total `confirmed` tidak boleh melebihi nilai kontrak (dijaga backend; UI cukup menampilkan sisa tagihan).

## 4. Kapan Setiap Pembayaran "Terbuka"

| Skema | Pembayaran | Menjadi `awaiting_payment` saat |
|---|---|---|
| `full_after_completion` | `full` | kontrak `completed` |
| `dp_percentage` | `dp` | kontrak `active` (kedua pihak setuju) |
| `dp_percentage` | `final` | kontrak `completed` |

Kontrak menjadi `closed` otomatis (oleh backend) saat hasil diterima dan semua pembayaran wajib `confirmed`.

## 5. Hak Akses (ringkas)

| Aktivitas | Pencari Jasa | Vendor |
|---|---|---|
| Buat/ubah/publikasi/batalkan pekerjaan | Hanya miliknya | Tidak |
| Lihat katalog publik | Ya | Ya |
| Kirim bid | Tidak (apalagi pekerjaan sendiri) | Ya, selama lelang terbuka |
| Lihat daftar bid lengkap (pesan & riwayat) | Hanya pekerjaan miliknya | Tidak (dibatasi `GET /jobs/{id}/bids` 403) |
| Lihat papan penawar (peringkat, nama, jenis profil, nominal, waktu) | Hanya pekerjaan miliknya | Ya, untuk semua Vendor yang login (`GET /jobs/{id}/bidders`) |
| Pilih pemenang | Hanya miliknya | Tidak |
| Setujui kontrak | Sebagai pihak Pencari Jasa | Sebagai pihak Vendor |
| Kirim pembaruan/bukti kerja | Tidak | Ya, kontrak miliknya |
| Terima/minta perbaikan hasil | Ya | Tidak |
| Catat pembayaran + unggah bukti | Ya | Tidak |
| Konfirmasi/tolak pembayaran | Tidak | Ya |

## 6. Matriks Aksi UI (implementasi: `features/contracts/permissions.ts`)

Satu modul murni (tanpa React) yang dipakai semua halaman. Jangan menyebar `if (status === ...)` di komponen.
*(Catatan UI: aksi mengikat seperti memilih vendor dan menyetujui kontrak menggunakan `TypedConfirmDialog` sebagai pengaman tampilan; validasi bisnis tetap di backend.)*

### 6.1 Pekerjaan

| Status | Pencari Jasa (pemilik) | Vendor | Tamu |
|---|---|---|---|
| `draft` | Edit, Publikasikan | — (tidak tampil publik) | — |
| `open` | Lihat bid (read-only), Batalkan (alasan) | Form bid, lihat bid sendiri | Lihat detail + ajakan login |
| `closed` / `evaluating` | Evaluasi & pilih vendor | Lihat status bid sendiri | Lihat detail |
| `awarded` | Link ke kontrak (menunggu persetujuan) | Jika menang: link ke kontrak | — |
| `contracted` | Link ke kontrak | Jika menang: link ke kontrak | — |
| `no_award` | Tombol "Buat pekerjaan baru" | — | — |
| `cancelled` | Lihat alasan (read-only) | — | — |

Catatan: **Edit hanya pada `draft`.** Untuk status `open`, tampilkan info: *"Untuk mengubah ruang lingkup, harga, atau tenggat, batalkan pekerjaan lalu buat yang baru."* (aturan §9.5 dokumen).

### 6.2 Kontrak

```ts
type Role = 'requester' | 'vendor';

export function getContractActions(c: Contract, payments: Payment[], role: Role) {
  const dp = payments.find(p => p.stage === 'dp');
  const dpOk = c.payment_scheme === 'full_after_completion' || dp?.status === 'confirmed';
  const myApprovedAt = role === 'requester' ? c.requester_approved_at : c.vendor_approved_at;

  return {
    canApprove: c.status === 'awaiting_approval' && !myApprovedAt,
    // vendor
    canSubmitProgress:   role === 'vendor' && ['active','in_progress','revision_requested'].includes(c.status) && dpOk,
    canSubmitCompletion: role === 'vendor' && ['active','in_progress','revision_requested'].includes(c.status) && dpOk,
    waitingForDp:        role === 'vendor' && c.status === 'active' && !dpOk,
    // requester
    canAcceptOrRevise:   role === 'requester' && c.status === 'awaiting_acceptance',
  };
}

export function getPaymentActions(p: Payment, role: Role) {
  return {
    canRecord:  role === 'requester' && ['awaiting_payment', 'rejected'].includes(p.status),
    canConfirm: role === 'vendor' && p.status === 'awaiting_confirmation',
    canReject:  role === 'vendor' && p.status === 'awaiting_confirmation',
    canViewProof: !!p.proof_url,
  };
}
```

Tabel hasilnya:

| Status kontrak | Pencari Jasa | Vendor |
|---|---|---|
| `awaiting_approval` | Setujui (jika belum) | Setujui (jika belum) |
| `active` | Skema DP: catat pembayaran DP | Skema penuh: boleh mulai kirim pembaruan. Skema DP: tunggu DP `confirmed` (tampilkan banner) |
| `in_progress` | Lihat pembaruan | Kirim pembaruan, kirim hasil selesai |
| `awaiting_acceptance` | **Terima hasil** / **Minta perbaikan** (alasan wajib) | Menunggu |
| `revision_requested` | Lihat alasan & riwayat | Kirim ulang hasil |
| `completed` | Catat pembayaran akhir (`full`/`final`) | Konfirmasi/tolak pembayaran |
| `closed` | Read-only (banner selesai) | Read-only |
| `cancelled` | Read-only (alasan) | Read-only |

### 6.3 Pembayaran

| Status | Pencari Jasa | Vendor |
|---|---|---|
| `not_due` | Info "jatuh tempo setelah …" | Info |
| `awaiting_payment` | **Catat pembayaran** (form + bukti) | Menunggu |
| `awaiting_confirmation` | Lihat bukti yang dikirim | **Konfirmasi diterima** / **Tolak** (alasan wajib) |
| `confirmed` | Lihat bukti | Lihat bukti |
| `rejected` | Lihat alasan + **Catat ulang** | Menunggu |

## 7. Privasi di Tampilan

- Halaman publik/katalog: tampilkan `title`, kategori, lokasi, tenggat, status, waktu penutupan, `bid_count`, `current_lowest_amount`, serta nama tampilan Pencari Jasa (`display_name` + jenis profil) — **tanpa** telepon, email, alamat lengkap.
- Vendor yang login dapat melihat **papan penawar** (`GET /jobs/{id}/bidders`) berisi peringkat, nama tampilan, jenis profil, nominal valid terendah per vendor, dan waktu. Papan ini **tidak** menampilkan pesan bid, riwayat bid lama (`superseded`), maupun kontak/alamat/`vendor_id`.
- Tamu (belum login) **tidak** melihat identitas maupun daftar penawar; hanya jumlah bid dan harga terendah.
- Pencari Jasa melihat profil ringkas vendor (nama tampilan, jenis profil, deskripsi, lokasi layanan) pada pekerjaan miliknya.
- Kontak (telepon) kedua pihak hanya tampil di detail kontrak yang melibatkan mereka.

## 8. Aturan Perubahan & Pembatalan (UI)

- Bid tidak diedit; kirim bid baru yang lebih rendah.
- Kontrak yang sudah disetujui tidak diedit. Perubahan material = batalkan bersama + buat baru (**di luar MVP UI**; lihat `backend-sync.md` Q-07).
- Pembatalan pekerjaan `open` wajib alasan (dialog dengan textarea, min. 10 karakter).
- Pembayaran `confirmed` tidak bisa dihapus/diubah dari UI.
- Kontrak tidak bisa ditutup oleh UI; penutupan otomatis oleh backend.
