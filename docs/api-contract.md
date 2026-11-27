# API Contract — Frontend ⇄ Laravel

Kontrak ini adalah **jembatan** antara frontend dan backend.

- Tag **[DOC]** = berasal langsung dari dokumen spesifikasi (endpoint, nama field DB, enum, status code, contoh error).
- Tag **[USULAN]** = bentuk request/response yang **belum ditentukan dokumen** dan diusulkan di sini agar frontend & backend punya acuan yang sama. Semua usulan ada di daftar `backend-sync.md` (Q-xx) dan harus dikonfirmasi tim backend.
- Jika backend berbeda dari kontrak: **ubah kontrak ini + `src/types/api.ts` + handler mock** dalam satu commit, lalu catat di `backend-sync.md` → *Log Ketidaksesuaian*.

## 1. Konvensi [DOC]

- Base URL dev: `http://localhost:8000/api/v1` (di frontend dipakai lewat proxy Vite: `VITE_API_BASE_URL=/api/v1`).
- JSON: `application/json`. Upload file: `multipart/form-data`.
- Uang: **integer Rupiah** di JSON (bukan string berformat).
- Timestamp: ISO-8601 (`2026-12-05T10:00:00+07:00`). Tanggal murni (`deadline`, `paid_at`): `YYYY-MM-DD`.
- Auth: **Laravel Sanctum SPA (cookie/sesi)**. Sebelum login/register panggil `GET /sanctum/csrf-cookie` (di root backend, **bukan** di `/api/v1`). Semua request `withCredentials: true`.
- Daftar memakai pagination; filter/sort di-whitelist backend.
- Method: GET baca; POST buat/aksi; PUT/PATCH ubah; DELETE hanya draft.
- Gotcha Laravel: `PUT` dengan `multipart/form-data` tidak terbaca. Untuk update job yang menyertakan file, kirim **`POST /jobs/{id}`** dengan field tambahan `_method=PUT`. (Konfirmasi di Q-01.)

## 2. Enum & Tipe TypeScript

Salin ke `src/types/api.ts` apa adanya (jangan ubah penamaan field).

```ts
// ===== Enum [DOC] =====
export type Role = 'requester' | 'vendor';
export type EntityType = 'individual' | 'business';
export type JobStatus =
  | 'draft' | 'open' | 'closed' | 'evaluating'
  | 'awarded' | 'contracted' | 'no_award' | 'cancelled';
export type BidStatus = 'valid' | 'superseded' | 'rejected';
export type ContractStatus =
  | 'awaiting_approval' | 'active' | 'in_progress' | 'awaiting_acceptance'
  | 'revision_requested' | 'completed' | 'closed' | 'cancelled';
export type PaymentScheme = 'full_after_completion' | 'dp_percentage';
export type PaymentStage = 'full' | 'dp' | 'final';
export type PaymentStatus =
  | 'not_due' | 'awaiting_payment' | 'awaiting_confirmation' | 'confirmed' | 'rejected';
// [USULAN] nilai update_type (dokumen hanya menyebut "pembaruan, hasil selesai, tanggapan/perbaikan")
export type WorkUpdateType = 'progress' | 'completion' | 'revision_request' | 'revision_response';

// ===== Envelope [DOC + USULAN pagination] =====
export interface ApiMeta {
  timestamp: string;            // [DOC] waktu server, ISO-8601
  current_page?: number;        // [USULAN] hanya pada endpoint daftar
  last_page?: number;
  per_page?: number;
  total?: number;
}
export interface ApiResponse<T> { data: T; meta?: ApiMeta }

export interface ApiError {     // [DOC]
  message: string;
  error_code?: string;
  errors?: Record<string, string[]>;
}

// ===== Akun & profil =====
export interface Profile {      // tabel user_profiles [DOC]
  entity_type: EntityType;
  display_name: string;
  phone: string;
  address: string | null;       // kota/area
  description: string | null;
  profile_photo_url?: string | null;   // opsional
}
export interface Me {           // tabel users [DOC] + profile
  id: number;
  name: string;
  email: string;
  role: Role;
  account_status: string;
  email_verified_at: string | null;
  profile: Profile;
}

// Profil ringkas pihak lain (TANPA kontak) [USULAN]
export interface PublicParty {
  display_name: string;
  entity_type: EntityType;
  description?: string | null;
  location?: string | null;
}
// Profil pihak kontrak (BOLEH ada kontak, hanya untuk kontrak yang melibatkan pengguna) [USULAN]
export interface ContractParty extends PublicParty { id: number; phone: string }

export interface Category { id: number; name: string; description: string | null; is_active: boolean }

// ===== Pekerjaan (tabel jobs [DOC]) =====
export interface Job {
  id: number;
  requester_id: number;
  category_id: number;
  category?: Pick<Category, 'id' | 'name'>;
  title: string;                       // maks 150 karakter
  description: string;
  scope_of_work: string;
  quantity: number | null;
  location: string;
  deadline: string;                    // YYYY-MM-DD
  budget_max: number | null;
  price_floor: number | null;          // [USULAN] null bila backend menyembunyikan dari vendor/publik
  ends_at: string;                     // ISO-8601
  reference_file_url: string | null;   // [USULAN] URL ber-izin, bukan path
  status: JobStatus;
  cancel_reason?: string | null;
  requester?: PublicParty;             // [USULAN]
  // Ringkasan lelang [USULAN] — dihitung backend
  bid_count: number;
  current_lowest_amount: number | null;
  my_lowest_bid?: number | null;       // hanya jika login sebagai vendor yang pernah bid
  created_at: string;
  updated_at: string;
}

// ===== Bid (tabel bids [DOC]) =====
export interface Bid {
  id: number;
  job_id: number;
  vendor_id: number;
  amount: number;
  message: string | null;
  status: BidStatus;
  submitted_at: string;
  vendor?: PublicParty;                // [USULAN] hanya di GET /jobs/{id}/bids (pemilik pekerjaan)
  job?: Pick<Job, 'id' | 'title' | 'status' | 'ends_at' | 'current_lowest_amount'>; // [USULAN] hanya di GET /my/bids
  is_winner?: boolean;                 // [USULAN] hanya di GET /my/bids
}

// ===== Papan Penawar (CR-03) =====
export interface Bidder {
  rank: number;                        // 1 = harga terendah
  vendor: PublicParty;                 // display_name, entity_type (tanpa kontak/vendor_id)
  amount: number;                      // bid valid terendah milik vendor tsb
  submitted_at: string;
  is_me: boolean;
  is_winner?: boolean;                 // hanya bila lelang sudah awarded/contracted
}

// ===== Kontrak (tabel contracts [DOC]) =====
export interface ScopeSnapshot {       // isi kolom scope_snapshot [USULAN bentuknya]
  title: string; category: string; description: string; scope_of_work: string;
  quantity: number | null; location: string;
}
export interface Contract {
  id: number;
  job_id: number;
  requester_id: number;
  vendor_id: number;
  selected_bid_id: number;
  total_price: number;
  payment_scheme: PaymentScheme;
  dp_percent: number | null;            // [BARU CR-02] bilangan bulat 10..90; null untuk full_after_completion
  dp_amount: number | null;            // [DOC contoh A.3] null untuk full_after_completion
  final_amount: number;                // [DOC contoh A.3]
  start_date: string | null;
  deadline: string;
  scope_snapshot: ScopeSnapshot;
  status: ContractStatus;
  requester_approved_at: string | null;
  vendor_approved_at: string | null;
  cancel_reason?: string | null;
  requester?: ContractParty;           // [USULAN]
  vendor?: ContractParty;              // [USULAN]
  work_updates?: WorkUpdate[];         // [USULAN] disertakan di GET /contracts/{id}
  payments_summary?: {                 // [USULAN] disertakan di GET /contracts (daftar) & detail
    confirmed_total: number;
    outstanding: number;
    next_payment_stage: PaymentStage | null;
  };
  created_at: string;
  updated_at: string;
}

// ===== Pembaruan kerja (tabel work_updates [DOC]) =====
export interface WorkUpdate {
  id: number;
  contract_id: number;
  created_by: { id: number; display_name: string; role: Role }; // [USULAN]
  description: string;
  attachment_url: string | null;       // [USULAN] URL ber-izin
  update_type: WorkUpdateType;
  created_at: string;
}

// ===== Pembayaran (tabel payments [DOC]) =====
export interface Payment {
  id: number;
  contract_id: number;
  stage: PaymentStage;
  amount: number;                      // dihitung backend
  method: string | null;               // mis. 'bank_transfer'
  transaction_reference: string | null;
  paid_at: string | null;              // YYYY-MM-DD
  proof_url: string | null;            // [USULAN] URL ber-izin
  status: PaymentStatus;
  reject_reason?: string | null;       // [USULAN]
  confirmed_at: string | null;
  created_at: string;
  updated_at: string;
}

// ===== Dashboard [USULAN] =====
export interface ActivityItem {
  id: number; action: string; description: string;
  subject_type: string; subject_id: number; created_at: string;
}
export interface ContractBrief {
  id: number; job_title: string; counterpart_name: string;   // vendor (untuk Pencari Jasa) / Pencari Jasa (untuk Vendor)
  status: ContractStatus; total_price: number; deadline: string;
}
export interface PaymentBrief extends Payment { job_title: string }

export interface RequesterDashboard {
  job_counts: { draft: number; open: number; evaluating: number; contracted: number; completed: number };
  closing_soon: Pick<Job, 'id' | 'title' | 'ends_at' | 'bid_count' | 'current_lowest_amount'>[];
  awaiting_evaluation: { job_id: number; title: string; bid_count: number }[];
  active_contracts: ContractBrief[];
  payments_due: PaymentBrief[];
  recent_activity: ActivityItem[];
}
export interface VendorDashboard {
  available_jobs_count: number;
  bids_sent_count: number;
  my_lowest_bids: { job_id: number; title: string; amount: number; current_lowest_amount: number | null; ends_at: string }[];
  active_contracts: ContractBrief[];
  payments_pending: PaymentBrief[];
  recent_activity: ActivityItem[];
}

// ===== Notifikasi (opsional) [DOC tabel notifications] =====
export interface AppNotification {
  id: number; title: string; body: string;
  related_type: string | null; related_id: number | null;
  read_at: string | null; created_at: string;
}
```

> Bentuk dashboard sengaja minimal. Jika widget butuh field tambahan, tambahkan ke tipe + catat di `backend-sync.md`.

## 3. Katalog Endpoint

Semua path relatif terhadap `/api/v1` (kecuali `csrf-cookie`). Kolom **Akses** dan **Fungsi** dari [DOC]; kolom **Request/Response** adalah [USULAN].

### 3.1 Auth & profil

| Method | Path | Akses | Request | Response sukses |
|---|---|---|---|---|
| GET | `/sanctum/csrf-cookie` (root, bukan `/api/v1`) | Publik | — | 204 + cookie |
| POST | `/auth/register` | Publik | `RegisterBody` | 201 `{data: Me}` (backend langsung login-kan, Q-02) |
| POST | `/auth/login` | Publik | `{email, password}` | 200 `{data: Me}` |
| POST | `/auth/logout` | Login | — | 204 |
| GET | `/me` | Login | — | 200 `{data: Me}` |
| PUT | `/me/profile` | Login | `Partial<Profile>` | 200 `{data: Me}` |

```ts
interface RegisterBody {
  role: Role;
  entity_type: EntityType;
  name: string;               // nama pengguna
  email: string;
  password: string;
  password_confirmation: string;
  display_name: string;
  phone: string;
  address: string;            // kota / area
  description?: string;       // opsional
}
```

### 3.2 Kategori & pekerjaan

| Method | Path | Akses | Request | Response |
|---|---|---|---|---|
| GET | `/categories` | Publik | — | 200 `{data: Category[]}` |
| GET | `/jobs` | Publik/Login | query §4 | 200 `{data: Job[], meta}` — publik hanya status `open`/`closed` |
| GET | `/jobs/{id}` | Publik/Login | — | 200 `{data: Job}` |
| POST | `/jobs` | Pencari Jasa | `JobBody` (multipart) | 201 `{data: Job}` status `draft` |
| PUT | `/jobs/{id}` | Pemilik | `JobBody` | 200 `{data: Job}` (hanya `draft`) |
| POST | `/jobs/{id}/publish` | Pencari Jasa | — | 200 `{data: Job}` status `open` |
| POST | `/jobs/{id}/cancel` | Pencari Jasa | `{reason: string}` | 200 `{data: Job}` status `cancelled` |

```ts
interface JobBody {
  title: string; category_id: number; description: string; scope_of_work: string;
  quantity?: number; location: string; deadline: string;   // YYYY-MM-DD
  budget_max?: number; price_floor: number; ends_at: string; // ISO-8601
  reference_file?: File;                                      // opsional, PDF/JPG/PNG
}
```

> "Persyaratan khusus" (dokumen §3.1) **tidak punya kolom** di tabel `jobs`. Tulis persyaratan di `description`/`scope_of_work`; **jangan** membuat field baru.

### 3.3 Bid

| Method | Path | Akses | Request | Response |
|---|---|---|---|---|
| GET | `/jobs/{id}/bids` | Pemilik pekerjaan | `?include_history=1` opsional | 200 `{data: Bid[]}` urut `amount` naik, memuat `vendor` |
| GET | `/jobs/{id}/bidders` | Vendor login, Pemilik pekerjaan | - | 200 `{data: Bidder[]}` urut `amount` naik, 1 baris per vendor (CR-03) |
| POST | `/jobs/{id}/bids` | Vendor | `{amount: number, message?: string}` | 201 `{data: Bid}` |
| GET | `/my/bids` | Vendor | `?page` | 200 `{data: Bid[], meta}` memuat `job` & `is_winner` |
| POST | `/jobs/{id}/award` | Pencari Jasa | `AwardBody` | 201 `{data: Contract}` status `awaiting_approval` |

```ts
interface AwardBody {
  bid_id: number;
  payment_scheme: PaymentScheme;   // dipilih Pencari Jasa saat memilih vendor (Q-03)
  dp_percent?: number;             // wajib jika payment_scheme = 'dp_percentage' (bilangan bulat 10..90)
  skip_reason?: string;            // wajib jika bid yang dipilih bukan valid termurah
}
```

### 3.4 Kontrak & pelaksanaan

| Method | Path | Akses | Request | Response |
|---|---|---|---|---|
| GET | `/contracts` | Pihak kontrak | `?status=&page=` | 200 `{data: Contract[], meta}` (dengan `payments_summary`) |
| GET | `/contracts/{id}` | Pihak kontrak | — | 200 `{data: Contract}` (dengan `work_updates`, `payments_summary`) |
| POST | `/contracts/{id}/approve` | Pihak kontrak | — | 200 `{data: Contract}` |
| POST | `/contracts/{id}/updates` | Vendor | multipart: `update_type`, `description`, `attachment?` | 201 `{data: WorkUpdate}` |
| POST | `/contracts/{id}/request-revision` | Pencari Jasa | `{reason: string}` | 200 `{data: Contract}` |
| POST | `/contracts/{id}/accept-completion` | Pencari Jasa | — | 200 `{data: Contract}` |

Frontend hanya mengirim `update_type`: `progress` (pembaruan biasa) atau `completion` (hasil selesai / hasil revisi). `revision_request` dibuat backend saat Pencari Jasa meminta perbaikan.

### 3.5 Pembayaran

| Method | Path | Akses | Request | Response |
|---|---|---|---|---|
| GET | `/contracts/{id}/payments` | Pihak kontrak | — | 200 `{data: Payment[]}` — **termasuk** yang `not_due` (backend membuat catatan sejak kontrak dibuat) |
| POST | `/contracts/{id}/payments` | Pencari Jasa | multipart: `stage`, `method`, `transaction_reference`, `paid_at`, `proof` | 201 `{data: Payment}` status `awaiting_confirmation` |
| POST | `/payments/{id}/confirm` | Vendor | — | 200 `{data: Payment}` |
| POST | `/payments/{id}/reject` | Vendor | `{reason: string}` | 200 `{data: Payment}` |

**Frontend TIDAK mengirim `amount`.** Nominal dihitung backend dari nilai kontrak & skema. Untuk pencatatan ulang setelah `rejected`, kirim POST lagi dengan `stage` yang sama (backend memperbarui catatan stage tersebut).

### 3.6 Dashboard & notifikasi

| Method | Path | Akses | Response |
|---|---|---|---|
| GET | `/requester/dashboard` | Pencari Jasa | `{data: RequesterDashboard}` |
| GET | `/vendor/dashboard` | Vendor | `{data: VendorDashboard}` |
| GET | `/notifications` | Login | `{data: AppNotification[], meta}` *(opsional)* |
| POST | `/notifications/{id}/read` | Pemilik | 204 *(opsional)* |

## 4. Query Params Daftar [USULAN]

`GET /jobs`: `page`, `per_page` (default 12), `q` (kata kunci judul, opsional), `category_id`, `location` (teks), `status` (`open` default | `closed`), `sort` (`ends_at` | `-created_at` default | `current_lowest_amount`).
`GET /my/bids`, `GET /contracts`, `GET /notifications`: `page`, `per_page`, `status` (kontrak).

## 5. Pagination & Waktu Server

- Respons daftar: `{ data: T[], meta: { timestamp, current_page, last_page, per_page, total } }`.
- Frontend membaca `meta.timestamp` di **interceptor** → menyimpan `serverOffsetMs = Date.parse(timestamp) - Date.now()`. `getServerNow()` = `Date.now() + serverOffsetMs`. Countdown lelang memakai `getServerNow()`.

## 6. Error

Format [DOC]:
```json
{ "message": "Penawaran harus lebih rendah dari harga terendah saat ini.",
  "error_code": "BID_NOT_LOWER_THAN_CURRENT_LOWEST",
  "errors": { "amount": ["Masukkan nominal penawaran yang valid."] } }
```

| HTTP | Perlakuan frontend |
|---|---|
| 401 | Bersihkan cache `me`, arahkan ke `/login?redirect=<path>` |
| 403 | Tampilkan `ForbiddenState` ("Anda tidak punya akses ke halaman ini") |
| 404 | Tampilkan `NotFoundState` (data tak ditemukan/tidak boleh diungkap) |
| 409 | Toast `message` + refetch data (status berubah di server) |
| 419 | CSRF kedaluwarsa: panggil `/sanctum/csrf-cookie`, ulangi request **sekali** |
| 422 | Petakan `errors` ke field form (`setError`) + alert form berisi `message` |
| 429 | Toast "Terlalu banyak percobaan. Coba lagi beberapa saat." |
| 5xx / jaringan | Toast generik "Terjadi kesalahan di server. Coba lagi." (tanpa detail teknis) |

### Peta `error_code` → pesan
Dua kode pertama berasal dari dokumen [DOC]; sisanya [USULAN]. **Selalu fallback ke `message` dari server** bila kode tidak dikenal.

| `error_code` | Pesan UI (fallback bila `message` kosong) |
|---|---|
| `BID_NOT_VALID` | Penawaran tidak memenuhi aturan lelang. |
| `BID_NOT_LOWER_THAN_CURRENT_LOWEST` | Penawaran harus lebih rendah dari harga terendah saat ini. |
| `BID_BELOW_PRICE_FLOOR` | Penawaran di bawah harga batas bawah. |
| `BID_ABOVE_BUDGET_MAX` | Penawaran melebihi batas harga maksimum. |
| `AUCTION_CLOSED` | Lelang sudah ditutup. |
| `DP_PERCENT_INVALID` | Persentase DP harus bilangan bulat antara 10 dan 90. |
| `OWN_JOB_FORBIDDEN` | Anda tidak dapat menawar pekerjaan sendiri. |
| `INVALID_STATE` | Status data sudah berubah. Muat ulang halaman. |

## 7. Upload File

- Tipe: `application/pdf`, `image/jpeg`, `image/png`. Maks **5 MB** (konstanta `MAX_FILE_MB`, konfirmasi di Q-14).
- Kirim via `FormData`; nama field: `reference_file` (job), `attachment` (work update), `proof` (payment).
- File **privat**: URL dari API (`*_url`) memerlukan cookie sesi. Buka lewat `<a target="_blank" rel="noopener">`/`<img>` (cookie ikut karena same-site). Jangan menyusun path sendiri.

## 8. Akun & Data Mock (seed MSW)

| Peran | Jenis | Email | Password |
|---|---|---|---|
| requester | individual | `rina@contoh.test` | `password123` |
| requester | business | `kantor@contoh.test` | `password123` |
| vendor | individual | `budi@contoh.test` | `password123` |
| vendor | business | `katering@contoh.test` | `password123` |

Seed minimal: 9 kategori; ≥8 pekerjaan dengan status berbeda (`draft`, `open` dengan & tanpa bid, `closed`, `awarded`, `contracted`, `no_award`, `cancelled`); 1 kontrak per skema pada tahap berbeda (satu `awaiting_approval`, satu `in_progress`, satu `completed` dengan pembayaran `awaiting_confirmation`). `ends_at` pekerjaan terbuka dihitung relatif dari waktu sekarang.

## 9. Contoh Payload [DOC Lampiran A]

```json
// Job (A.1)
{ "title": "Penyediaan 50 nasi kotak untuk rapat", "category": "Makanan dan Katering",
  "description": "Membutuhkan makan siang untuk rapat internal.",
  "scope_of_work": "Menyiapkan dan mengirim 50 nasi kotak sesuai menu yang disepakati.",
  "quantity": 50, "location": "Bandung", "deadline": "2026-12-10",
  "budget_max": 1500000, "price_floor": 900000, "ends_at": "2026-12-05T10:00:00+07:00" }

// Bid (A.2)
{ "job_id": 125, "amount": 1250000, "message": "Harga termasuk pengemasan dan pengiriman ke lokasi.",
  "submitted_at": "2026-12-04T08:15:00+07:00" }

// Contract (A.3)
{ "job_id": 125, "requester_id": 15, "vendor_id": 42, "selected_bid_id": 882, "total_price": 1250000,
  "payment_scheme": "dp_percentage", "dp_percent": 50, "dp_amount": 625000, "final_amount": 625000,
  "deadline": "2026-12-10", "status": "awaiting_approval" }

// Payment (A.4)
{ "contract_id": 77, "stage": "dp", "amount": 625000, "method": "bank_transfer",
  "transaction_reference": "TRX-2026-00125", "paid_at": "2026-12-06",
  "proof_path": "private/payments/proof-001.jpg", "status": "awaiting_confirmation" }
```
> Di API frontend, `proof_path` muncul sebagai `proof_url` (URL ber-izin). Lihat Q-05.

## 10. Aturan Sinkronisasi

1. Tipe di `src/types/api.ts` = bagian §2 dokumen ini. Satu sumber.
2. Handler mock (`src/mocks/handlers/*`) mengembalikan bentuk yang persis sama.
3. Perubahan kontrak: edit dokumen ini → edit tipe → edit mock → catat di `backend-sync.md`.
4. Jangan membuat endpoint/field yang tidak ada di sini tanpa menambahkannya ke §11.

## 11. Usulan di Luar Dokumen (UI tidak dibangun sampai backend setuju)

| # | Usulan | Alasan | Perlakuan frontend sekarang |
|---|---|---|---|
| U-1 | `POST /contracts/{id}/cancel` (alasan) / `reject` | Vendor menolak kontrak; pembatalan setelah aktif | Tidak ada tombol. Pesan info di kontrak `awaiting_approval`: "Jika Vendor tidak menyetujui, buat permintaan pekerjaan baru." |
| U-2 | `DELETE /jobs/{id}` untuk draft | Dokumen menyebut DELETE hanya untuk draft | Tidak ada tombol hapus; draft bisa dibiarkan/dibatalkan |
| U-3 | `POST /jobs/{id}/no-award` (alasan) | Menutup tanpa memilih vendor saat bid ada | Tidak ada; hanya `no_award` otomatis oleh backend |
| U-4 | `GET /payments` (agregat) | Halaman "Pembayaran" lintas kontrak | Pakai `GET /contracts` + `payments_summary` |
| U-5 | `POST /auth/forgot-password`, `/auth/reset-password` | Halaman lupa kata sandi (dokumen: "bila diaktifkan") | Halaman tidak dibuat |
