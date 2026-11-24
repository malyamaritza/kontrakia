# Prompt Siap Pakai (untuk pemilik proyek)

File ini untuk **manusia**, bukan agent. Salin-tempel prompt ke AI agent (Claude Code, Cursor, Copilot, dll.). Agent akan mengikuti `AGENTS.md` dan `docs/progress.md`.

## Persiapan satu kali

1. Buat folder `frontend/` kosong.
2. Letakkan `AGENTS.md` di root dan seluruh folder `docs/` di `frontend/docs/`.
3. (Claude Code) salin `AGENTS.md` menjadi `CLAUDE.md`, atau buat `CLAUDE.md` berisi `@AGENTS.md`.
4. Buka folder `frontend/` di agent Anda.

## 1. Mulai proyek (Stage 0)

```
Baca AGENTS.md lalu docs/progress.md. Kerjakan Stage S0 (Setup & fondasi) dari docs/roadmap.md,
task S0-01 sampai S0-10 berurutan. Setelah tiap task jalankan quality gate dan centang di
docs/progress.md. Setelah stage selesai, isi Log Sesi, laporkan ringkasan dengan format di
AGENTS.md §8, lalu BERHENTI. Jangan mulai stage berikutnya.
```

## 2. Lanjut ke stage berikutnya

```
Baca AGENTS.md dan docs/progress.md. Lanjutkan ke stage aktif berikutnya (cek tabel Ringkasan Stage).
Baca bagian stage itu di docs/roadmap.md beserta dokumen rujukannya. Kerjakan semua task-nya
berurutan, perbarui progress.md, lalu berhenti dan laporkan.
```

Atau tentukan stage secara eksplisit:

```
Kerjakan Stage S5 (Vendor: lelang & penawaran) sesuai docs/roadmap.md. Ikuti AGENTS.md.
```

## 3. Lanjutkan sesi yang terputus

```
Baca AGENTS.md dan docs/progress.md. Cari task berstatus DOING atau task TODO pertama,
periksa kode yang sudah ada untuk task itu, selesaikan, lalu lanjutkan sampai akhir stage.
```

## 4. Cek progres / audit

```
Baca docs/progress.md lalu verifikasi terhadap kode sebenarnya: apakah semua task berstatus
DONE benar-benar ada dan berfungsi? Jalankan typecheck, lint, build. Laporkan task yang
statusnya tidak sesuai kenyataan tanpa mengubah kode.
```

## 5. Review satu stage terhadap spesifikasi

```
Review hasil Stage S6 terhadap Definition of Done di docs/roadmap.md, aturan di
docs/business-rules.md, dan kontrak di docs/api-contract.md. Daftar semua ketidaksesuaian
(nama field, status, aturan tampil/sembunyi tombol, pesan error) dan perbaiki yang kecil.
Catat sisanya di progress.md bagian Deviasi & Pertanyaan.
```

## 6. Backend sudah siap: integrasi

```
Backend Laravel sudah berjalan di http://localhost:8000. Kerjakan Stage S10 di docs/roadmap.md.
Set VITE_USE_MOCK=false, bandingkan setiap respons dengan docs/api-contract.md, perbarui kontrak,
tipe, dan mock bila berbeda, lalu isi Log Ketidaksesuaian di docs/backend-sync.md.
Jalankan checklist docs/testing.md dan laporkan hasilnya.
```

## 7. Perbaiki bug

```
Bug: <jelaskan langkah & hasil yang salah>. Baca docs/business-rules.md dan docs/api-contract.md
yang relevan, temukan akar masalah, perbaiki seminimal mungkin, jalankan quality gate,
dan catat di Log Sesi progress.md.
```

## 8. Perubahan kontrak dari backend

```
Backend mengubah <endpoint/field>: <rincian>. Perbarui docs/api-contract.md, src/types/api.ts,
handler mock, dan semua pemakaian di UI. Catat di docs/backend-sync.md bagian Log Ketidaksesuaian.
```

## 9. Sesuaikan tampilan dengan referensi

```
Ganti token di src/index.css dan docs/design.md §3 dengan nilai berikut: <hex warna, nama font>.
Pastikan semua komponen tetap memakai token (tanpa warna hardcode) dan kontras teks tetap >= 4.5:1.
```

## Tips

- Satu sesi = satu stage. Stage kecil lebih mudah diperiksa dan dibatalkan jika salah arah.
- Selalu minta agent menampilkan **cara cek** (route + akun mock) di laporan akhir.
- Jika agent mengusulkan fitur di luar daftar (gateway, chat, dll.), tolak dan arahkan ke `AGENTS.md` §5.
