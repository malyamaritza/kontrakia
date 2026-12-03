# AGENTS.md — Frontend Website Lelang Pekerjaan Sederhana

> **Baca file ini PERTAMA di setiap sesi.** Kalau kamu memakai Claude Code, salin file ini menjadi `CLAUDE.md` (atau buat `CLAUDE.md` berisi satu baris: `@AGENTS.md`).

## 1. Konteks Proyek

- Ini proyek **tugas kuliah**: website *reverse auction* untuk pekerjaan/jasa sederhana sehari-hari (katering, jahit, laundry, desain, percetakan, kebersihan, dokumentasi, dll).
- Tugasmu: membangun **FRONTEND saja** dengan **React.js + TypeScript**. Backend (Laravel + PostgreSQL) dibangun terpisah. Frontend **harus selaras** dengan kontrak API di `docs/api-contract.md`.
- Dua peran pengguna: **Pencari Jasa** (kode: `requester`) dan **Vendor** (kode: `vendor`). Masing-masing bisa **perorangan** (`individual`) atau **badan usaha** (`business`). "Sistem" hanyalah otomasi backend, bukan akun.
- **Pembayaran MANUAL.** Tidak ada payment gateway, escrow, atau transfer otomatis. Pencari Jasa transfer langsung ke Vendor di luar aplikasi, lalu **mencatat pembayaran + mengunggah bukti**. Vendor **mengonfirmasi atau menolak** secara manual. Aplikasi hanya mencatat nominal, tanggal, bukti, dan status.
- **Prinsip utama: SEDERHANA.** Jangan menambah fitur, abstraksi, atau library di luar yang tertulis di dokumen ini.

## 2. Peta Dokumen

| File | Isi | Kapan dibaca |
|---|---|---|
| `AGENTS.md` | Aturan kerja agent (file ini) | Setiap sesi |
| `docs/progress.md` | **Tracker progres** (stage, task, log, blocker) | Awal & akhir setiap sesi |
| `docs/roadmap.md` | Stage 0–10 beserta detail task & Definition of Done | Sebelum mengerjakan stage |
| `docs/prd.md` | Ringkasan produk, aktor, alur bisnis, ruang lingkup | Saat butuh konteks bisnis |
| `docs/business-rules.md` | Status, aturan lelang, aturan pembayaran, **matriks aksi UI** | Saat membuat logika tampil/sembunyi tombol |
| `docs/pages-and-routes.md` | Route, guard, halaman, form, navigasi | Saat membuat halaman |
| `docs/api-contract.md` | Endpoint, tipe TypeScript, format error | Saat membuat service/hook/mock |
| `docs/architecture.md` | Stack, struktur folder, konvensi kode | Setup & saat ragu soal struktur |
| `docs/design.md` | Design tokens, komponen, wireframe, copywriting | Saat membuat UI |
| `docs/testing.md` | Skenario uji manual & quality gate | Akhir stage & Stage 10 |
| `docs/backend-sync.md` | Sinkronisasi dengan backend, pertanyaan terbuka | Saat API belum jelas / integrasi |
| `docs/agent-prompts.md` | Contoh prompt untuk manusia | Untuk pemilik proyek, bukan agent |

## 3. Sumber Kebenaran (urutan prioritas jika bertentangan)

1. `docs/business-rules.md` dan `docs/api-contract.md` (turunan langsung dari dokumen spesifikasi resmi).
2. `docs/pages-and-routes.md` dan `docs/prd.md`.
3. `docs/design.md` (hanya untuk tampilan, tidak boleh mengubah perilaku).
4. `docs/architecture.md` (konvensi kode).

Jika ada yang bertentangan atau ambigu: **jangan menebak diam-diam**. Pilih opsi paling sederhana, tulis di `docs/progress.md` bagian *Deviasi & Pertanyaan*, lalu lanjut.

## 4. Alur Kerja Setiap Sesi

1. Buka `docs/progress.md` → tentukan **stage aktif** dan **task `TODO` pertama**.
2. Baca bagian stage tersebut di `docs/roadmap.md` + dokumen rujukan yang disebut di task.
3. Kerjakan task **berurutan sesuai ID**. Satu task = satu perubahan yang bisa diverifikasi.
4. Setelah tiap task: jalankan *quality gate* (bagian 7), ubah status task di `progress.md` menjadi `DONE`.
5. Setelah semua task stage selesai: cek **Definition of Done** stage → ubah status stage → tambah baris **Log Sesi** → **BERHENTI** dan laporkan ringkasan ke pemilik proyek. **Jangan mulai stage berikutnya** tanpa diminta.
6. Jangan mengerjakan task di luar stage aktif, kecuali perbaikan bug kecil yang menghalangi task saat ini (catat di log).

## 5. Aturan Keras

### WAJIB
- Seluruh teks UI dalam **Bahasa Indonesia** (sentence case, nada ramah, lihat `design.md` §9). Identifier kode dalam bahasa Inggris.
- Nama field, nilai enum, dan struktur data **persis** seperti `api-contract.md` (snake_case dari API; jangan diubah ke camelCase di tipe data API).
- **Uang = integer Rupiah.** Jangan pernah memakai float/desimal. Format tampilan lewat satu util `formatRupiah()` (hasil: `Rp1.250.000`). Kirim ke API sebagai integer JSON, bukan string berformat.
- **Backend adalah sumber kebenaran.** Frontend boleh validasi awal, tetapi tidak boleh menghitung angka final (total DP/pelunasan) lalu mengirimnya sebagai data tepercaya. Tampilkan nominal dari response API. (Preview perkiraan di dialog pemilihan pemenang boleh, diberi label "perkiraan".)
- Tombol/menu aksi ditampilkan **berdasarkan peran + status** memakai fungsi terpusat (lihat `business-rules.md` §6). Menyembunyikan tombol **bukan** pengamanan; backend tetap memvalidasi.
- Semua halaman punya state: **loading, kosong, error, dan sukses**.
- Error API dipetakan lewat util terpusat (`lib/errors.ts`): tampilkan `message` dari server; error 422 dipetakan ke field form.
- Setiap endpoint baru yang dipakai UI harus punya **handler mock (MSW)** yang bentuknya identik dengan `api-contract.md`, supaya frontend bisa jalan tanpa backend.
- Upload file hanya: **PDF, JPG, JPEG, PNG**, maksimal **5 MB** (validasi di frontend + tangani error server).
- Responsif: bisa dipakai di layar 360px sampai desktop.
- Waktu: tampilkan dalam zona waktu pengguna; timer lelang memakai **offset waktu server** (dari `meta.timestamp`), bukan jam perangkat semata.
- Aksi mengikat (award, setujui kontrak) memakai `TypedConfirmDialog` (validasi ketik kalimat persetujuan).
- Pekerjaan visual wajib mengikuti `.claude/skills/design-craft/SKILL.md`.
- Landing mengikuti CR-07; pekerjaan visual wajib mengikuti `SKILL.md` dan berhenti di gerbang persetujuan.
- Tampilan ruang kerja mengikuti `.claude/skills/design-craft/references/dashboard-playbook.md` dan kamus visual CR-08.

### DILARANG
- Payment gateway, escrow, rekening bersama, integrasi bank, transfer otomatis, tanda tangan elektronik.
- Auto-bid, anti-sniping, WebSocket/real-time khusus (cukup **polling** TanStack Query), chat, review/rating.
- Milestone, retensi, termin lebih dari dua tahap, invoice, amendment kontrak, multi-pemenang, multi-lot.
- Panel admin platform, verifikasi badan usaha kompleks.
- Menyimpan token/sesi/password di `localStorage`/`sessionStorage`. Auth memakai **cookie Sanctum** (lihat `architecture.md` §6).
- Menambah library di luar daftar `architecture.md` §2 tanpa mencatatnya di `progress.md` → *Keputusan Teknis*.
- State management global tambahan (Redux, Zustand, dsb.). Server state = TanStack Query; sisanya state lokal React.
- Menampilkan identitas/kontak peserta lain di halaman publik (lihat `business-rules.md` §7).
- Mengarang endpoint baru. Kalau butuh data yang belum ada di kontrak, catat sebagai usulan di `api-contract.md` §11 dan `backend-sync.md`.

### BOLEH (opsional, hanya jika waktu ada; ditandai *opsional* di roadmap)
- Notifikasi in-app, filter lanjutan, foto profil, lampiran lebih dari satu, pencarian kata kunci, print ringkasan kontrak.

## 6. Konvensi Singkat

- Struktur folder: ikuti `architecture.md` §3. Halaman (`pages/`) tipis, logika di `features/`.
- Komponen: function component + TypeScript, props bertipe, tanpa `any`.
- Styling: Tailwind CSS memakai token dari `design.md`. Jangan hardcode warna/ukuran acak di komponen.
- Form: React Hook Form + Zod. Skema Zod ada di `features/<fitur>/schemas.ts`.
- Penamaan: komponen `PascalCase.tsx`, hook `useXxx.ts`, util `camelCase.ts`.
- Commit (jika diminta membuat commit): `feat(stage-3): katalog pekerjaan` / `fix(stage-5): validasi nominal bid`.

## 7. Quality Gate (wajib lulus sebelum task ditandai DONE)

```bash
npm run typecheck   # tsc --noEmit, 0 error
npm run lint        # 0 error
npm run build       # build sukses
```

Selain itu: cek manual halaman yang baru dibuat di lebar **360px** dan **1280px**, serta di mode mock (`VITE_USE_MOCK=true`).

## 8. Format Laporan Akhir Sesi

```
Stage/Task: S3-01 s.d. S3-05
Selesai: <ringkas apa yang jadi>
Cara cek: <halaman/route yang bisa dibuka + akun mock yang dipakai>
Quality gate: typecheck OK | lint OK | build OK
Deviasi/Pertanyaan: <jika ada, rujuk progress.md>
Berikutnya: Stage 4 (menunggu instruksi)
```

## 9. Jika Ragu

1. Cari jawabannya di dokumen (gunakan pencarian teks).
2. Pilih opsi **paling sederhana** yang tidak melanggar aturan keras.
3. Catat di `progress.md` → *Deviasi & Pertanyaan*.
4. Jangan berhenti menunggu jawaban untuk hal kecil; berhenti hanya jika keputusan memengaruhi arsitektur atau kontrak API.
