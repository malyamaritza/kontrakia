# TawarKerja — Frontend Platform Lelang Pekerjaan Sederhana

> **Tugas Kuliah:** Aplikasi web *reverse auction* (lelang terbalik) untuk jasa dan pekerjaan praktis sehari-hari (katering, konveksi/jahit, laundry, kebersihan, desain grafis, percetakan, dan dokumentasi acara).

---

## 1. Tentang Aplikasi

**TawarKerja** memfasilitasi bertemunya **Pencari Jasa** (*requester*) yang mempublikasikan kebutuhan pekerjaan dengan **Vendor** (*vendor*) yang bersaing menawarkan harga terendah (*reverse auction*) hingga batas waktu lelang berakhir.

### Karakteristik & Aturan Utama:
- **Dua Peran Utama:** Pencari Jasa dan Vendor, masing-masing dapat berupa **perorangan** (*individual*) atau **badan usaha** (*business*).
- **Aturan Penawaran (*Bidding*):** Setiap penawaran vendor harus bernilai positif, berada di atas batas bawah (*price floor*), dan **wajib lebih rendah** dari penawaran terendah saat ini.
- **Dua Skema Pembayaran:**
  1. *Pelunasan Penuh (100%)*: Pembayaran dilakukan satu kali setelah seluruh pekerjaan selesai dan disetujui.
  2. *Uang Muka (DP) & Pelunasan*: Persentase DP bebas ditentukan Pencari Jasa (10% hingga 90%) dan dibayarkan di awal sebelum vendor memulai pekerjaan. Sisa pelunasan dibayarkan setelah hasil kerja disetujui.
- **Pembayaran Manual (Tanpa Payment Gateway):** Transfer dilakukan langsung antar-pihak di luar aplikasi. Aplikasi berfungsi sebagai pencatat transaksi, tempat mengunggah bukti transfer, dan sarana konfirmasi manual oleh vendor.
- **Otentikasi Aman:** Menggunakan session cookie (Laravel Sanctum compliant) tanpa menyimpan token sensitif di `localStorage`/`sessionStorage`.

---

## 2. Tech Stack

- **Framework & Bundler:** [React 18](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) dengan custom semantic design tokens
- **Server State & Networking:** [TanStack Query v5](https://tanstack.com/query), [Axios](https://axios-http.com/)
- **Form & Validasi:** [React Hook Form](https://react-hook-form.com/), [Zod](https://zod.dev/)
- **Mocking & Simulasi:** [Mock Service Worker (MSW) v2](https://mswjs.io/)
- **Ikon & Komponen Tambahan:** [Lucide React](https://lucide.dev/), [Sonner Toast](https://sonner.emilkowal.ski/), [date-fns](https://date-fns.org/)
- **Testing:** [Vitest](https://vitest.dev/)

---

## 3. Prasyarat & Instalasi

### Prasyarat
- **Node.js** v18.0.0 atau lebih baru
- **npm** v9.0.0 atau lebih baru

### Langkah Instalasi
```bash
# 1. Masuk ke direktori proyek
cd tawar-kerja-frontend

# 2. Pasang dependensi
npm install

# 3. Buat file lingkungan lokal (jika belum ada)
# Secara default mode mock aktif: VITE_USE_MOCK=true
cp .env.example .env
```

---

## 4. Perintah yang Tersedia (NPM Scripts)

| Perintah | Deskripsi |
|---|---|
| `npm run dev` | Menjalankan local development server (`http://localhost:5173`) |
| `npm run build` | Melakukan kompilasi TypeScript dan build produksi Vite ke folder `dist/` |
| `npm run preview` | Menjalankan preview lokal dari hasil build produksi |
| `npm run lint` | Menjalankan linter ESLint untuk memeriksa kualitas kode |
| `npm run typecheck` | Menjalankan validasi tipe TypeScript (`tsc --noEmit`) |
| `npm test` | Menjalankan seluruh pengujian unit otomatis dengan Vitest |

---

## 5. Akun Uji Coba Demo (Mock Mode)

Dalam mode mock (`VITE_USE_MOCK=true`), seluruh alur aplikasi dapat dicoba tanpa koneksi ke backend nyata menggunakan akun demo berikut:

| Peran | Jenis Entitas | Email | Kata Sandi | Deskripsi |
|---|---|---|---|---|
| **Pencari Jasa** | Perorangan | `rina@contoh.test` | `password123` | Akun individu untuk mencoba pembuatan & lelang pekerjaan |
| **Pencari Jasa** | Badan Usaha | `kantor@contoh.test` | `password123` | Akun perusahaan/kantor untuk kebutuhan pekerjaan skala besar |
| **Vendor** | Perorangan | `budi@contoh.test` | `password123` | Akun penyedia jasa perseorangan / freelancer |
| **Vendor** | Badan Usaha | `katering@contoh.test` | `password123` | Akun perusahaan katering/jasa berbadan hukum |

> **Tips Presentasi:** Buka dua jendela peramban (misal: satu jendela biasa untuk **Pencari Jasa** dan satu jendela *Incognito* untuk **Vendor**) agar dapat mensimulasikan interaksi dua pihak secara langsung.

---

## 6. Skenario Demo 5 Menit (Panduan Presentasi)

Ikuti alur berikut untuk demonstrasi lengkap dari awal hingga akhir kontrak selesai:

1. **Eksplorasi Publik & Katalog Pekerjaan (Menit 1):**
   - Buka beranda `/` → lihat pengantar platform, tumpukan penawaran lelang terbaru, dan alur cara kerja.
   - Masuk ke menu **Katalog Pekerjaan** (`/jobs`) → coba pencarian, filter kategori, dan pengurutan harga.
2. **Login Pencari Jasa & Buat Pekerjaan (Menit 2):**
   - Login sebagai `rina@contoh.test` (`password123`).
   - Masuk ke **Buat Pekerjaan Baru** (`/requester/jobs/new`).
   - Isi pekerjaan baru (contoh: "Katering 50 Nasi Kotak Acara Seminar", anggaran maks: Rp1.500.000, batas bawah: Rp750.000).
   - Klik **Simpan Draft**, lalu lanjutkan dengan klik **Publikasikan Pekerjaan**.
3. **Simulasi Penawaran Vendor / Reverse Auction (Menit 3):**
   - Di jendela Incognito, login sebagai Vendor `katering@contoh.test` (`password123`).
   - Buka detail pekerjaan yang baru dibuat.
   - Ajukan penawaran: coba masukkan nominal lebih tinggi dari anggaran (ditolak), lalu masukkan penawaran valid (misal: Rp1.250.000) beserta penjelasan proposal.
   - Perhatikan status harga terendah otomatis terbarui.
4. **Evaluasi Penawaran & Pemilihan Pemenang (Menit 4):**
   - Kembali ke jendela Pencari Jasa, buka detail lelang pekerjaan yang berstatus selesai/telah ada penawaran (atau gunakan data seed contoh yang telah berakhir).
   - Klik **Pilih Sebagai Pemenang** pada vendor terpilih.
   - Pilih skema pembayaran: **Uang Muka (DP) & Pelunasan** (misal tentukan DP 30% atau 50%).
   - Konfirmasi pemilihan → kontrak otomatis dibuat dengan status `awaiting_approval`.
5. **Persetujuan Kontrak, Pelaksanaan & Pembayaran Manual (Menit 5):**
   - Kedua pihak menyetujui kontrak via tombol **Setujui Kontrak Ini** → status berubah menjadi `active`.
   - Pencari Jasa mencatat pembayaran Uang Muka (DP) dan mengunggah berkas bukti transfer bank.
   - Vendor memeriksa bukti transfer dan menekan **Konfirmasi Diterima**.
   - Vendor mengirimkan hasil pekerjaan melalui formulir serah terima hasil.
   - Pencari Jasa meninjau berkas hasil kerja lalu menekan **Terima Hasil Pekerjaan**.
   - Pencari Jasa mencatat pembayaran Pelunasan sisa → Vendor mengonfirmasi penerimaan dana.
   - Kontrak otomatis berubah status menjadi `closed` (Tuntas Lunas) dan riwayat dapat dicetak via tombol **Cetak Ringkasan**.

---

## 7. Struktur Direktori Proyek

```
tawar-kerja-frontend/
├── docs/                 # Dokumen spesifikasi, prd, roadmap, rules, dan tracker progres
├── src/
│   ├── app/              # Konfigurasi router, route guards, dan context providers
│   ├── components/
│   │   ├── layout/       # Navbar, Footer, Sidebar, DashboardLayout, PublicLayout
│   │   ├── shared/       # MoneyText, Countdown, PriceTag, StateComponents, FileUpload, StatusBadge
│   │   └── ui/           # Primitif UI (Button, Card, Input, Modal, Tabs, Select, dll)
│   ├── features/         # Logika fitur terisolasi (auth, bids, contracts, dashboard, jobs, payments, work)
│   ├── lib/              # Utilitas format uang/tanggal, validasi bid, HTTP client, error handler
│   ├── mocks/            # Handler MSW v2, in-memory mock database, dan seed data realistis
│   ├── pages/            # Halaman publik, halaman Pencari Jasa, halaman Vendor, dan error page
│   ├── services/         # API service layer yang memanggil endpoint backend/mock
│   └── types/            # Definisi antarmuka TypeScript dan kontrak API
├── index.html            # Entry point HTML
├── package.json          # Manajemen dependency dan skrip proyek
├── tailwind.config.js    # Konfigurasi token tema Tailwind CSS
├── tsconfig.json         # Konfigurasi TypeScript compiler
└── vite.config.ts        # Konfigurasi bundler Vite & vitest
```

---

## 8. Lisensi & Hak Cipta

Proyek ini dikembangkan untuk keperluan akademik dan tugas perkuliahan rekayasa perangkat lunak web.
