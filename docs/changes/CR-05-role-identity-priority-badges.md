# CR-05 — Interface Lebih Intuitif: Identitas Peran, Urgensi & Kepentingan, Badge Notifikasi

- **Status:** DONE
- **Catatan:** tampilan bagian ini digantikan sebagian oleh CR-08 (tampilan). Perilaku (prioritas, badge, giliran siapa) tetap seperti di sini.
- **Dibuat:** 2026-11-25
- **Branch:** `cr/05-role-identity-priority-badges` · **Tag rollback:** `pre-cr-05`
- **Jenis:** tampilan + perilaku UI + endpoint notifikasi/dashboard (berdampak ke backend)
- **Wajib membaca dulu:** `.claude/skills/design-craft/SKILL.md`
- **Catatan:** notifikasi yang sebelumnya *opsional* (S9-04) kini **wajib**.

## 1. Tiga Bagian

| Bagian | Tujuan |
|---|---|
| A. Identitas peran | Pengguna langsung tahu sedang di "ruang" Pencari Jasa atau Vendor |
| B. Urgensi × kepentingan | Pengguna tahu apa yang harus dikerjakan lebih dulu dan mana yang menyangkut uang/komitmen |
| C. Badge notifikasi | Angka kecil (mis. `1`) di menu terkait, bukan hanya di ikon lonceng |

## 2. Bagian A — Identitas Peran

### 2.1 Token baru (`index.css`, `@theme`)

| Token | Hex | Dipakai |
|---|---|---|
| `--color-role-requester` | `#1F7A4D` (Hutan) | Aksen ruang Pencari Jasa |
| `--color-role-requester-soft` | `#E7F3EC` | Latar lembut |
| `--color-role-vendor` | `#6B3FA0` (Anggur) | Aksen ruang Vendor |
| `--color-role-vendor-soft` | `#F1EAF8` | Latar lembut |
| `--color-role-vendor-fg` | `#4B2A78` | Teks di atas latar lembut Vendor |

Anggur dipilih karena **tidak bentrok** dengan warna semantik (hijau=sukses, kuning=peringatan, merah=bahaya, biru=info). Kontras ≥ 4.5:1 sudah dicek.

### 2.2 Mekanisme
`DashboardLayout` memasang `data-role="requester|vendor"`. Variabel CSS `--accent`, `--accent-soft`, `--accent-fg` di-scope pada atribut itu. Komponen dashboard memakai `accent` (bukan `brand-600` langsung).

### 2.3 Apa yang berbeda per peran

| Elemen | Pencari Jasa | Vendor |
|---|---|---|
| Aksen (menu aktif, tombol utama dashboard, penanda judul) | Hutan | Anggur |
| Chip peran di topbar | ikon papan klip + "Pencari Jasa" | ikon toko + "Vendor" |
| Judul sidebar | "Ruang Pencari Jasa" | "Ruang Vendor" |
| Kalimat pembuka dashboard | "Kelola pekerjaan dan pilih vendor terbaik." | "Temukan pekerjaan dan menangkan lelang." |
| Aksi utama di sidebar | **+ Buat pekerjaan** | **Cari pekerjaan** |
| Ikon menu | set sendiri per menu (bukan satu gaya ikon ke semua) | idem |

Perbedaan **tidak hanya warna**: selalu ada teks chip peran dan ikon (a11y). Warna status (`StatusBadge`) tetap semantik dan **tidak** mengikuti warna peran.

### 2.4 Pengelompokan menu (sidebar)

| Pencari Jasa | Vendor |
|---|---|
| **Lelang**: Dashboard · Pekerjaan saya | **Cari & tawar**: Dashboard · Jelajah pekerjaan · Penawaran saya |
| **Kerja sama**: Kontrak & berjalan | **Kerja sama**: Kontrak saya |
| **Keuangan**: Pembayaran | **Keuangan**: Pembayaran |
| **Lainnya**: Riwayat · Profil · Notifikasi | **Lainnya**: Riwayat · Profil · Notifikasi |

## 3. Bagian B — Urgensi × Kepentingan

Dua sumbu, dua penanda berbeda supaya tidak membingungkan:

- **Urgensi** (seberapa cepat) → **warna + ikon + label**.
- **Kepentingan** (seberapa besar dampaknya) → **ikon jenis + label singkat + ketebalan tampilan**.

### 3.1 Urgensi

| Level | Label | Warna (tone) | Ikon | Kapan |
|---|---|---|---|---|
| `critical` | Segera | danger (merah) | alarm | < 1 jam, terlambat, atau menunggu ≥ 48 jam |
| `today` | Hari ini | warning (kuning) | jam | < 24 jam atau menunggu ≥ 12 jam |
| `soon` | Beberapa hari | info (biru) | kalender | ≤ 7 hari |
| `calm` | Santai | neutral | — | > 7 hari / tanpa tenggat |

Ambang waktu disimpan di `config/priority.ts` (bukan hardcode di komponen).

### 3.2 Kepentingan

| Level | Jenis | Ikon | Label | Aksi contoh |
|---|---|---|---|---|
| `money` | Uang | koin | "Menyangkut uang" | Catat/konfirmasi pembayaran |
| `commitment` | Komitmen | segel/perisai | "Mengikat kerja sama" | Pilih vendor, setujui kontrak, terima hasil |
| `progress` | Pekerjaan | roda gigi | "Kemajuan pekerjaan" | Kirim pembaruan/hasil, revisi |
| `info` | Informasi | info | "Informasi" | Penawaran baru, status berubah |

Penekanan: `money` dan `commitment` mendapat **kartu bertepi tebal 2px** dan judul bobot 600; `progress` dan `info` kartu biasa.

### 3.3 Data & fungsi murni (`lib/priority.ts`)

```ts
type Urgency = 'critical' | 'today' | 'soon' | 'calm';
type Importance = 'money' | 'commitment' | 'progress' | 'info';

interface ActionItem {
  id: string;
  kind: 'approve_contract' | 'evaluate_bids' | 'accept_result' | 'confirm_payment'
      | 'record_payment' | 'send_result' | 'fix_revision' | 'auction_closing' | 'outbid';
  title: string;                 // judul pekerjaan
  counterpart_name?: string | null;
  due_at: string | null;         // tenggat nyata (mis. ends_at, deadline)
  since: string | null;          // sejak kapan menunggu (untuk umur)
  href: string;                  // rute tujuan
}
export function getUrgency(item: ActionItem, now: number): Urgency
export function getImportance(kind: ActionItem['kind']): Importance
export function sortActionItems(items: ActionItem[], now: number): ActionItem[] // urgensi dulu, lalu kepentingan
```

Aturan nilai:

| `kind` | Dasar | Importance |
|---|---|---|
| `auction_closing` (Pencari Jasa, lelang saya) / `outbid` (Vendor terlampaui) | `due_at = ends_at` | info (outbid: commitment) |
| `evaluate_bids` | umur sejak `ends_at` | commitment |
| `approve_contract` | umur sejak kontrak dibuat | commitment |
| `accept_result` | umur sejak hasil dikirim | commitment |
| `record_payment` | umur sejak jatuh tempo | money |
| `confirm_payment` | umur sejak bukti dikirim | money |
| `send_result` | `due_at = deadline` kontrak | progress |
| `fix_revision` | minimal `today`; selebihnya dari `deadline` | progress |

Unit test wajib untuk `getUrgency`/`sortActionItems`.

### 3.4 Komponen

- **`NeedsActionList`**: panel "Perlu tindakan Anda" di atas dashboard; item diurutkan; tiap item memuat chip urgensi (warna+ikon+label), penanda kepentingan, judul, pihak lawan, info waktu ("Tutup dalam 45 menit" / "Menunggu 2 hari"), dan tombol aksi sesuai (`Konfirmasi pembayaran`, `Setujui kontrak`, dst.). Kosong: "Tidak ada yang perlu Anda kerjakan sekarang."
- **`UrgencyChip`**, **`ImportanceMark`**, dan **legenda** (popover "Arti warna dan ikon").
- **`NextStepBanner`** di detail kontrak (dan detail pekerjaan pemilik): menjawab "giliran siapa?"
  - *Giliran Anda* → latar `accent`, teks putih, tombol aksi (mis. "Giliran Anda: konfirmasi pembayaran DP").
  - *Menunggu pihak lain* → netral (mis. "Menunggu Vendor mengirim hasil").
  - Berasal dari `getContractActions`/`getPaymentActions` (satu sumber kebenaran).
- Penanda urgensi pada baris daftar (pekerjaan/kontrak/pembayaran) bila perlu tindakan.

## 4. Bagian C — Badge Notifikasi

### 4.1 Aturan
- Badge = **jumlah notifikasi belum dibaca** yang terkait menu itu. Angka (`1`…`99+`), latar `danger`, teks putih, pill kecil; tidak ditampilkan bila 0.
- Tampil di: item sidebar, ikon lonceng (total), dan tombol menu mobile (titik + total). Judul tab: `(3) Kontarkia`.
- Naik → badge berdenyut **sekali** (transform/opacity; reduced-motion: tanpa animasi).
- Membuka notifikasi, atau membuka halaman objek terkait, menandainya terbaca → badge turun.

### 4.2 Pemetaan menu

| `related_type` | Menu Pencari Jasa | Menu Vendor |
|---|---|---|
| `job`, `bid` | Pekerjaan saya | Penawaran saya |
| `contract`, `work_update` | Kontrak & berjalan | Kontrak saya |
| `payment` | Pembayaran | Pembayaran |

### 4.3 Kontrak API (tambahan, **[USULAN]**)

```ts
export type MenuKey = 'jobs' | 'bids' | 'contracts' | 'payments';
export interface UnreadSummary { total: number; by_menu: Partial<Record<MenuKey, number>> }
// AppNotification (sudah ada) ditambah:  menu: MenuKey | null
// Dashboard ditambah:  needs_action: ActionItem[]   (menggantikan penurunan sisi klien)
```

| Method | Path | Akses | Fungsi |
|---|---|---|---|
| GET | `/notifications/unread-summary` | Login | Hitungan untuk badge (polling 30 dtk) |
| POST | `/notifications/read-all` | Login | Tandai semua terbaca |
| GET/POST | `/notifications`, `/notifications/{id}/read` | Login | (sudah ada) |

Peristiwa yang menghasilkan notifikasi (untuk backend & mock): bid baru di pekerjaan saya; saya terlampaui; lelang ditutup; saya terpilih; kontrak menunggu persetujuan; kontrak aktif; pembaruan/hasil dikirim; perbaikan diminta; hasil diterima; pembayaran perlu dicatat; bukti pembayaran menunggu konfirmasi; pembayaran dikonfirmasi/ditolak.

## 5. Dampak ke Backend (salin ke `docs/backend-sync.md` sebagai Q-27 s.d. Q-29)

- **Q-27** Endpoint `GET /notifications/unread-summary` dan `POST /notifications/read-all`; field `menu` pada notifikasi.
- **Q-28** `needs_action[]` pada kedua endpoint dashboard (backend paling tahu apa yang menunggu tindakan pengguna).
- **Q-29** Daftar peristiwa notifikasi di §4.3 dibuat server-side.

## 6. Dokumen yang Harus Diperbarui

| File | Bagian |
|---|---|
| `docs/design.md` | §3.1 token peran, §5 komponen baru, §7.5 dashboard, §8 (urgensi vs status), tambah **§13 Peran, Urgensi & Notifikasi** |
| `docs/pages-and-routes.md` | §2 navigasi (grup + badge), §3.14 dashboard, §3.15 notifikasi (kini wajib) |
| `docs/api-contract.md` | §2 tipe, §3.6 endpoint notifikasi, dashboard `needs_action`, §8 seed |
| `docs/roadmap.md` / `progress.md` | S9-04 diubah dari *opsional* menjadi wajib |
| `docs/business-rules.md` | ringkasan aturan urgensi/kepentingan (§3.1–§3.2 dokumen ini) |
| `docs/testing.md` | F-16 s.d. F-22 (§8) |
| `docs/backend-sync.md` | Q-27–Q-29 |

## 7. Task (tracking)

| ID | Tugas | Acceptance | Status |
|---|---|---|---|
| CR5-01 | **Analisis dampak** dan isi §9 | Daftar lengkap | DONE |
| CR5-02 | Perbarui dokumen §6 | Konsisten | DONE |
| CR5-03 | Token peran + `data-role` + chip peran + judul sidebar + pengelompokan menu + ikon menu unik + aksi utama sidebar | Dua ruang jelas berbeda tanpa membaca teks | DONE |
| CR5-04 | `config/priority.ts`, `lib/priority.ts`, unit test | Test lulus | DONE |
| CR5-05 | `UrgencyChip`, `ImportanceMark`, legenda, `NeedsActionList` di kedua dashboard (mock `needs_action`) | Sesuai §3 | DONE |
| CR5-06 | `NextStepBanner` di detail kontrak (+ detail pekerjaan pemilik) | "Giliran siapa" selalu jelas di semua status | DONE |
| CR5-07 | Notifikasi wajib: `services/notifications.ts`, hook (polling 30 dtk), mock (peristiwa §4.3), `unread-summary`, `read-all`, halaman notifikasi, dropdown lonceng | Notifikasi tercipta saat aksi di mock | DONE |
| CR5-08 | `CountBadge` di sidebar, lonceng, tombol menu mobile, judul tab; animasi denyut; tandai terbaca saat membuka notifikasi/objek terkait | Badge naik/turun benar | DONE |
| CR5-09 | Penanda urgensi pada baris daftar pekerjaan/kontrak/pembayaran | Konsisten dengan dashboard | DONE |
| CR5-10 | Uji §8 + a11y (tidak hanya warna) + QA 360/1280 + review dengan `references/review-checklist.md` | Semua OK | DONE |
| CR5-11 | Audit, changelog, `progress.md` §7; **berhenti** dan lapor | Terisi | DONE |

## 8. Skenario Uji

| ID | Skenario | Hasil |
|---|---|---|
| F-16 | Masuk sebagai Pencari Jasa lalu Vendor | Aksen, chip peran, judul sidebar, dan menu jelas berbeda |
| F-17 | Lelang yang ditutup dalam < 1 jam | Item "Segera" paling atas di dashboard |
| F-18 | Pembayaran menunggu konfirmasi > 12 jam | "Hari ini" + penanda "Menyangkut uang" |
| F-19 | Dua item urgensi sama, kepentingan beda | `money`/`commitment` di atas `progress`/`info` |
| F-20 | Vendor kirim bukti bayar dari Pencari Jasa → notifikasi | Badge `1` di menu Pembayaran Vendor + lonceng + judul tab |
| F-21 | Buka halaman kontrak terkait | Notifikasi menjadi terbaca; badge hilang |
| F-22 | Detail kontrak pada tiap status | `NextStepBanner` menyebut dengan benar giliran siapa |
| F-23 | Mode reduced-motion | Tidak ada denyut; informasi tetap lengkap |

## 9. Hasil Analisis Dampak & Rencana Desain (diisi agent di CR5-01)

### Rencana Desain (`design-craft`)
- **Ide khas per layar:** Dashboard & ruang kerja Kontrakia memisahkan dua peran secara tegas (*Ruang Pencari Jasa* bernuansa Hutan `#1F7A4D` untuk pengadaan/kontrak, dan *Ruang Vendor* bernuansa Anggur `#6B3FA0` untuk penawaran/pelaksanaan), dengan daftar **Perlu Tindakan Anda** yang memisahkan sumbu **Urgensi** (seberapa cepat) dan **Kepentingan** (uang/komitmen vs kemajuan/info).
- **Satu momen berani:** `NextStepBanner` pada detail kontrak & pekerjaan pemilik yang langsung menjawab *"Giliran siapa sekarang?"* dengan aksi tunggal yang jelas, serta penekanan kartu bertepi tebal 2px untuk item `money` dan `commitment`.
- **Palet & tipografi:** Menggunakan token peran `--color-role-requester` (`#1F7A4D`), `--color-role-vendor` (`#6B3FA0`), `--color-role-vendor-fg` (`#4B2A78`) yang di-scope pada `data-role`, font Bricolage Grotesque untuk judul & angka uang (`tabular-nums`), Figtree untuk isi.
- **Koreografi gerak:** Tenang di dashboard; hanya `CountBadge` yang berdenyut sekali saat jumlah unread naik (dihilangkan saat `prefers-reduced-motion`).
- **Slop yang sengaja dihindari:** Tanpa 4 kartu statistik seragam dengan sparkline pengisi, tanpa gradien ungu-biru/glassmorphism, tanpa panah `→` di akhir tombol, tanpa mengandalkan warna saja (selalu disertai ikon dan label teks).

### Daftar File Terdampak
1. **Token & Layout Peran:** `src/index.css`, `src/components/layout/DashboardLayout.tsx`, `src/components/layout/Sidebar.tsx`, `src/config/navigation.ts`.
2. **Urgensi & Kepentingan:** `src/config/priority.ts` *(baru)*, `src/lib/priority.ts` *(baru)*, `src/lib/priority.test.ts` *(baru)*, `src/components/shared/UrgencyChip.tsx` *(baru)*, `src/components/shared/ImportanceMark.tsx` *(baru)*, `src/features/dashboard/NeedsActionList.tsx` *(baru)*, `src/components/shared/NextStepBanner.tsx` *(baru)*.
3. **Dashboard & Detail:** `src/pages/requester/RequesterDashboardPage.tsx`, `src/pages/vendor/VendorDashboardPage.tsx`, `src/pages/shared/ContractDetailPage.tsx`, `src/pages/requester/RequesterJobDetailPage.tsx`, serta daftar pekerjaan/kontrak/pembayaran.
4. **Notifikasi & Badge:** `src/types/api.ts`, `src/services/notifications.ts` *(baru)*, `src/features/notifications/hooks.ts` *(baru)*, `src/components/shared/CountBadge.tsx` *(baru)*, `src/mocks/handlers/notifications.ts` *(baru)* atau `dashboard.ts`, `src/mocks/handlers/contracts.ts`, `src/mocks/handlers/payments.ts`, `src/mocks/handlers/bids.ts`.
5. **Dokumentasi:** `docs/design.md`, `docs/pages-and-routes.md`, `docs/api-contract.md`, `docs/roadmap.md`, `docs/progress.md`, `docs/business-rules.md`, `docs/testing.md`, `docs/backend-sync.md`.

## 10. Catatan Pelaksanaan (diisi agent)

_Catatan: Seluruh 11 task CR-05 selesai berurutan pada branch `cr/05-role-identity-priority-badges` (dari `main`). Identitas peran (`data-role="requester|vendor"`, aksen Hutan/Anggur, chip peran, pengelompokan menu), sistem prioritas Urgensi × Kepentingan (`config/priority.ts`, `lib/priority.ts`, `NeedsActionList`, `NextStepBanner`, `UrgencyChip`), serta notifikasi wajib (`services/notifications.ts`, `CountBadge` di sidebar/lonceng/mobile/judul tab) telah terpasang dan terverifikasi. Skor review design-craft: 38/40._
