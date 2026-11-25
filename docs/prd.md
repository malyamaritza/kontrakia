# PRD Ringkas — Website Lelang Pekerjaan Sederhana (Frontend)

Turunan dari dokumen *Spesifikasi Sistem Lelang Pekerjaan Sederhana, Revisi 1.0 (24 November 2026)*. Dokumen ini hanya memuat hal yang relevan untuk frontend.

## 1. Gambaran Produk

Platform yang mempertemukan **Pencari Jasa** (butuh pekerjaan) dengan **Vendor** (penyedia jasa) lewat **reverse auction**: vendor saling menawar harga **makin rendah**. Setelah lelang ditutup, Pencari Jasa memilih **satu** vendor, kedua pihak menyetujui **kontrak sederhana**, vendor mengerjakan, Pencari Jasa menerima hasil, lalu pembayaran dicatat **manual** sampai lunas.

Tujuan:
- Memudahkan perorangan maupun perusahaan menemukan penyedia jasa untuk pekerjaan sederhana.
- Penawaran harga terbuka dan terstruktur.
- Kesepakatan, status pekerjaan, bukti selesai, dan pembayaran tercatat.

## 2. Glosarium (Indonesia ↔ kode)

| Istilah UI | Kode / nilai API |
|---|---|
| Pencari Jasa | `requester` |
| Vendor | `vendor` |
| Perorangan / Badan usaha | `individual` / `business` |
| Permintaan pekerjaan / Pekerjaan | `job` |
| Lelang | auction (periode bid sampai `ends_at`) |
| Penawaran / Bid | `bid` |
| Harga batas bawah | `price_floor` |
| Batas harga maksimum | `budget_max` |
| Batas akhir lelang | `ends_at` |
| Tanggal selesai / tenggat | `deadline` |
| Kontrak / Kesepakatan | `contract` |
| Pembaruan pekerjaan | `work_update` |
| Pembayaran | `payment` |

## 3. Aktor & Jenis Akun

- Saat registrasi, pengguna memilih **satu peran utama** (Pencari Jasa atau Vendor) lalu **jenis profil** (perorangan/badan usaha). Peran dan jenis profil adalah dua hal berbeda.
- Pergantian peran dalam satu akun **bukan** fitur MVP.
- Satu website, dua pengalaman: setelah login, pengguna diarahkan ke dashboard sesuai peran.

## 4. Kategori Pekerjaan (data master dari `GET /categories`)

Makanan dan katering · Jahit dan pakaian · Laundry dan perawatan · Desain dan percetakan · Kebersihan · Dokumentasi · Dekorasi sederhana · Perbaikan ringan · Jasa lainnya.

Bukan target: proyek konstruksi besar, alat berat, pengadaan skala besar, pekerjaan yang dilarang hukum.

## 5. Alur Bisnis End-to-End

```
Daftar/Login → pilih peran (Pencari Jasa / Vendor)
→ Pencari Jasa: buat & publikasikan pekerjaan
→ Vendor: cari pekerjaan, ajukan harga (makin rendah)
→ Lelang ditutup (waktu server)
→ Pencari Jasa: evaluasi, pilih satu vendor + skema pembayaran
→ Kedua pihak menyetujui kontrak
→ [skema DP] Pencari Jasa bayar DP sesuai persentase → Vendor konfirmasi
→ Vendor mengerjakan & mengirim pembaruan/bukti selesai
→ Pencari Jasa terima hasil ATAU minta perbaikan (alasan wajib)
→ Pencari Jasa bayar pelunasan (100% atau sisa persentase) & unggah bukti
→ Vendor konfirmasi penerimaan dana
→ Kontrak ditutup (hasil diterima + semua pembayaran wajib confirmed)
```

Alur alternatif yang harus punya tampilan:
- Tidak ada penawaran sampai lelang ditutup → status `no_award`; Pencari Jasa bisa membuat pekerjaan baru.
- Bid ditolak server (nol/negatif/di bawah floor/di atas maksimum/tidak lebih rendah dari terendah) → tampilkan alasan, bid tidak tersimpan.
- Bid terendah tidak sesuai kebutuhan → Pencari Jasa boleh memilih bid lain **dengan alasan wajib**.
- Hasil perlu perbaikan → status `revision_requested`; vendor kirim ulang; riwayat tetap terlihat.
- Bukti pembayaran tidak sesuai → Vendor menolak dengan alasan; Pencari Jasa mencatat ulang; kontrak belum ditutup.

## 6. Dua Skema Pembayaran (satu-satunya yang didukung)

| Kode | Label UI | Rincian |
|---|---|---|
| `full_after_completion` | Pelunasan 100% setelah selesai | 1 pembayaran (`stage=full`) = 100% nilai kontrak, dibuka setelah hasil diterima |
| `dp_percentage` | Uang Muka (DP) + Pelunasan | DP (`stage=dp`) ditentukan persentasenya (10%–90%) oleh Pencari Jasa saat pemilihan vendor, dibuka setelah kontrak aktif; pelunasan (`stage=final`) sisanya dibuka setelah hasil diterima. Vendor mulai bekerja setelah DP `confirmed` |

Termin lebih dari dua tahap, retensi, cicilan, reimbursable **tidak ada**.

## 7. Ruang Lingkup Frontend

**Wajib:** registrasi/login/logout/profil, kategori, katalog + detail pekerjaan, buat/publikasi/batal pekerjaan, form bid + validasi tampilan, daftar bid & evaluasi, pilih pemenang, kontrak + persetujuan dua pihak, pembaruan & bukti kerja, terima/minta perbaikan, pencatatan pembayaran manual + konfirmasi vendor, dashboard dasar, kontrol akses tampilan.

**Opsional:** notifikasi in-app, filter lanjutan, foto profil, lampiran >1, pencarian kata kunci, print ringkasan kontrak.

**Ditunda/Dilarang:** lihat `AGENTS.md` §5 *DILARANG*.

## 8. Batas Penting

- Aplikasi **tidak menampung dana** dan **tidak memproses transfer**. Tampilkan pengingat ini di UI pembayaran.
- Waktu server Laravel adalah acuan sah penutupan lelang; jam perangkat hanya untuk tampilan.
- Data peserta lain tidak ditampilkan di halaman publik.
