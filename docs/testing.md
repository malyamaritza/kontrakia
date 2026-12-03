# Pengujian & Kriteria Penerimaan (Frontend)

Pengujian bersifat **manual terpandu** (cukup untuk tugas kuliah). Skenario T-xx diambil dari dokumen spesifikasi §14.1 dan diterjemahkan ke langkah di UI. Jalankan dua kali: **mode mock** (`VITE_USE_MOCK=true`) lalu **backend nyata** (Stage 10).

Prioritas: **Kritis** (wajib lolos sebelum demo) · Tinggi · Sedang.

Kolom hasil: isi `OK` / `GAGAL` / `-` (belum diuji) dan tanggal. Catat bug di `progress.md` → Deviasi & Pertanyaan.

## 1. Quality Gate Otomatis (setiap task)

```bash
npm run typecheck && npm run lint && npm run build
```

## 2. Akun Uji (mock)

| Peran | Jenis | Email | Password |
|---|---|---|---|
| Pencari Jasa | perorangan | `rina@contoh.test` | `password123` |
| Pencari Jasa | usaha | `kantor@contoh.test` | `password123` |
| Vendor | perorangan | `budi@contoh.test` | `password123` |
| Vendor | usaha | `katering@contoh.test` | `password123` |

Tips: gunakan dua jendela (satu normal, satu incognito) agar bisa login sebagai Pencari Jasa dan Vendor bersamaan.

## 3. Skenario Fungsional

| ID | Prioritas | Skenario | Langkah di UI | Hasil yang diharapkan | Mock | Backend |
|---|---|---|---|---|---|---|
| T-01 | Tinggi | Daftar Pencari Jasa perorangan | `/register` → pilih Pencari Jasa → Perorangan → isi form | Masuk ke `/requester/dashboard`; `GET /me` berisi `role=requester`, `entity_type=individual` | OK (2026-11-25) | - (tertunda) |
| T-02 | Tinggi | Daftar Vendor badan usaha | `/register` → Vendor → Badan usaha → isi form | Masuk ke `/vendor/dashboard`; `entity_type=business` | OK (2026-11-25) | - (tertunda) |
| T-03 | Tinggi | Login benar & salah | `/login` dengan sandi benar; lalu sandi salah | Benar → dashboard. Salah → pesan umum, tanpa membocorkan apakah email ada | OK (2026-11-25) | - (tertunda) |
| T-04 | Tinggi | Buat pekerjaan lengkap | Login Pencari Jasa → Buat pekerjaan → isi semua field wajib → Simpan draft → Publikasikan | Draft tersimpan lalu status `open`; muncul di `/jobs` | OK (2026-11-25) | - (tertunda) |
| T-05 | **Kritis** | Bid Rp0 atau negatif | Login Vendor → detail pekerjaan `open` → isi `0` / `-1000` | Ditolak (validasi form + error server); tidak ada bid baru di "Penawaran saya" | OK (2026-11-25) | - (tertunda) |
| T-06 | **Kritis** | Bid sama/lebih tinggi dari terendah | Isi nominal = harga terendah, lalu lebih tinggi | Ditolak dengan alasan ("harus lebih rendah dari…"); harga terendah tak berubah | OK (2026-11-25) | - (tertunda) |
| T-07 | **Kritis** | Bid setelah lelang habis | Buka pekerjaan yang `ends_at` lewat (atau tunggu countdown habis) | Form nonaktif / server menolak (`AUCTION_CLOSED`); tampil "Lelang ditutup" | OK (2026-11-25) | - (tertunda) |
| T-08 | **Kritis** | Vendor membuka daftar bid Pencari Jasa lain | Login Vendor → coba `/requester/jobs/:id` dan panggil `GET /jobs/{id}/bids` lewat URL/devtools | Diarahkan ke dashboard vendor / `ForbiddenState`; endpoint `GET /jobs/{id}/bids` tetap ditolak (papan penawar memakai endpoint berbeda `/bidders`) | OK (2026-11-25) | - (tertunda) |
| T-08a | **Kritis** | Vendor membuka detail lelang dengan ≥ 3 penawar | Login Vendor → buka detail lelang | Papan penawar tampil urut termurah, satu baris per vendor | OK (2026-11-27) | - (tertunda) |
| T-08b | Tinggi | Baris milik sendiri pada papan penawar | Vendor yang sudah menawar melihat papan penawar | Baris ditandai "Anda" + teks selisih ("Anda memimpin" / "Rp... di atas terendah"); bukan hanya warna | OK (2026-11-27) | - (tertunda) |
| T-08c | **Kritis** | Privasi payload `GET /jobs/{id}/bidders` | Periksa respons di tab Network | Tidak ada `message`, kontak, `vendor_id`, atau bid lama (`superseded`) | OK (2026-11-27) | - (tertunda) |
| T-08d | Tinggi | Tamu membuka detail pekerjaan | Buka `/jobs/:id` tanpa login | Hanya jumlah penawar + harga terendah, tanpa nama/daftar penawar | OK (2026-11-27) | - (tertunda) |
| T-08e | Tinggi | Pembaruan polling papan penawar | Vendor B menawar lebih rendah saat Vendor A membuka detail | Papan Vendor A berubah ≤ 10–15 dtk; urutan dan selisih diperbarui | OK (2026-11-27) | - (tertunda) |
| T-08f | Tinggi | Lelang `awarded` pada papan penawar | Buka detail lelang yang sudah `awarded` | Baris pemenang diberi chip "Terpilih"; tidak ada form bid | OK (2026-11-27) | - (tertunda) |
| T-08g | **Kritis** | Pencari Jasa lain (non-pemilik) memanggil endpoint | Pencari Jasa non-pemilik memanggil `GET /jobs/{id}/bidders` | Ditolak 403 → `ForbiddenState` | OK (2026-11-27) | - (tertunda) |
| T-09 | Tinggi | Pilih bid terendah yang memenuhi syarat | Login pemilik → pekerjaan `closed` → Pilih vendor (termurah) → pilih skema → konfirmasi | Kontrak dibuat `awaiting_approval`; pekerjaan `awarded` | OK (2026-11-25) | - (tertunda) |
| T-10 | Tinggi | Satu pihak belum setuju | Hanya Pencari Jasa menekan Setujui | Kontrak tetap `awaiting_approval`; Vendor tampil "menunggu" | OK (2026-11-25) | - (tertunda) |
| T-11 | Tinggi | Kedua pihak setuju | Vendor juga menyetujui | Kontrak `active`; skema pembayaran tampil sesuai pilihan | OK (2026-11-25) | - (tertunda) |
| T-11a | Tinggi | Buka dialog terima vendor; kolom kosong | Buka langkah 2 `AwardDialog` | Tombol "Terima vendor" nonaktif | OK (2026-11-27) | - |
| T-11b | Tinggi | Ketik kalimat salah / sebagian | Ketik "saya menerima" lalu blur | Tombol tetap nonaktif; pesan "Kalimat belum sesuai" tampil | OK (2026-11-27) | - |
| T-11c | Tinggi | Ketik dengan spasi ganda/kapital/titik | Ketik `  SAYA   menerima Vendor ini. ` | Dianggap cocok; tanda "Sesuai" tampil & tombol aktif | OK (2026-11-27) | - |
| T-11d | Sedang | Coba tempel (Ctrl+V / klik kanan) | Paste ke kolom konfirmasi | Diblokir; petunjuk "Ketik manual" tampil | OK (2026-11-27) | - |
| T-11e | Tinggi | Klik aksi dua kali cepat | Klik tombol konfirmasi 2x cepat | Hanya satu request terkirim | OK (2026-11-27) | - |
| T-11f | Sedang | Tutup dialog lalu buka lagi | Tutup `TypedConfirmDialog` lalu buka lagi | Isian dikosongkan | OK (2026-11-27) | - |
| T-11g | **Kritis** | Setujui kontrak sebagai Pencari Jasa lalu Vendor | Klik Setujui kontrak pada kedua peran | Keduanya diminta mengetik `saya menerima kontrak ini` | OK (2026-11-27) | - |
| T-11h | Sedang | Navigasi keyboard + pembaca layar | Tab, Enter, Escape di dialog | Fokus awal di kolom ketik; `aria-describedby` & `aria-live="polite"` aktif | OK (2026-11-27) | - |
| T-12 | Tinggi | Minta perbaikan | Vendor kirim hasil → Pencari Jasa Minta perbaikan (alasan) | Status `revision_requested`; alasan terlihat oleh Vendor | OK (2026-11-25) | - (tertunda) |
| T-13 | Tinggi | Terima hasil | Vendor kirim ulang → Pencari Jasa Terima hasil | Kontrak `completed`; pembayaran akhir menjadi `awaiting_payment` | OK (2026-11-25) | - (tertunda) |
| T-14 | **Kritis** | Skema `full_after_completion` | Selesaikan alur dengan skema ini | Hanya 1 pembayaran 100%, terbuka setelah hasil diterima; kontrak `closed` setelah `confirmed` | OK (2026-11-25) | - (tertunda) |
| T-15 | **Kritis** | Skema `dp_percentage` | Selesaikan alur dengan skema DP (persentase bebas 10%–90%) | DP terbuka setelah kontrak aktif; Vendor baru bisa kirim pembaruan setelah DP `confirmed`; pelunasan terbuka setelah hasil diterima; `closed` setelah keduanya `confirmed` | OK (2026-11-25) | - (tertunda) |
| T-15a | **Kritis** | DP 50% total Rp1.250.000 | Masukkan 50% pada award dialog | DP Rp625.000, pelunasan Rp625.000 | OK (2026-11-25) | - (tertunda) |
| T-15b | **Kritis** | DP 30% total Rp1.000.000 | Masukkan 30% pada award dialog | DP Rp300.000, pelunasan Rp700.000; label "DP 30%" dan "Pelunasan 70%" | OK (2026-11-25) | - (tertunda) |
| T-15c | **Kritis** | DP 33% total Rp1.000.001 (ganjil) | Masukkan 33% pada total ganjil | DP = floor → Rp330.000; pelunasan Rp670.001; jumlah tepat = total | OK (2026-11-25) | - (tertunda) |
| T-15d | **Kritis** | Validasi persentase DP di luar 10..90 | Input 0, 5, 9, 91, 95, 100, 12.5, kosong | Ditolak di form; request langsung ditolak 422 `DP_PERCENT_INVALID` | OK (2026-11-25) | - (tertunda) |
| T-15e | Tinggi | Vendor melihat persentase di kontrak | Login vendor → buka detail kontrak | Tampil persentase DP & pelunasan dinamis, tidak dapat diubah | OK (2026-11-25) | - (tertunda) |
| T-15f | **Kritis** | Gerbang DP untuk persentase dinamis | Vendor mencoba kirim progres sebelum DP confirmed | Gerbang DP tetap aktif dan bekerja untuk persentase berapa pun | OK (2026-11-25) | - (tertunda) |
| T-16 | **Kritis** | Vendor konfirmasi bukti pembayaran | Pencari Jasa catat pembayaran + bukti → Vendor Konfirmasi | Payment `confirmed`; ringkasan (terkonfirmasi/sisa) berubah | OK (2026-11-25) | - (tertunda) |
| T-17 | **Kritis** | Pembayaran melebihi nilai kontrak | Coba catat pembayaran untuk tahap yang sudah `confirmed` / manipulasi lewat devtools | Server menolak; UI tidak menyediakan input nominal | OK (2026-11-25) | - (tertunda) |
| T-18 | Sedang | Upload file tak diizinkan | Pilih `.exe`/`.docx` atau file > 5 MB | Ditolak di UI dengan pesan jelas; jika lolos ke server, error server tampil | OK (2026-11-25) | - (tertunda) |
| F-16 | Tinggi | Masuk sebagai Pencari Jasa lalu Vendor | Login masing-masing peran → cek dashboard | Aksen, chip peran, judul sidebar, dan pengelompokan menu jelas berbeda | OK (2026-11-27) | - |
| F-17 | **Kritis** | Lelang yang ditutup dalam < 1 jam | Pekerjaan `open` sisa < 1 jam | Item "Segera" (`critical`) muncul paling atas di dashboard | OK (2026-11-27) | - |
| F-18 | Tinggi | Pembayaran menunggu konfirmasi > 12 jam | Pembayaran `awaiting_confirmation` > 12 jam | Tampil "Hari ini" (`today`) + penanda "Menyangkut uang" (`money`) | OK (2026-11-27) | - |
| F-19 | Tinggi | Dua item urgensi sama, kepentingan beda | Bandingkan `money`/`commitment` vs `progress`/`info` | `money`/`commitment` diurutkan di atas `progress`/`info` | OK (2026-11-27) | - |
| F-20 | **Kritis** | Pencari Jasa kirim bukti bayar → notifikasi Vendor | Catat pembayaran → cek ruang Vendor | Badge `1` di menu Pembayaran Vendor + lonceng + judul tab | OK (2026-11-27) | - |
| F-21 | Tinggi | Buka halaman kontrak terkait | Klik notifikasi atau buka detail kontrak | Notifikasi menjadi terbaca; badge turun/hilang | OK (2026-11-27) | - |
| F-22 | **Kritis** | Detail kontrak pada tiap status | Buka detail kontrak di berbagai status | `NextStepBanner` menyebut dengan benar giliran siapa | OK (2026-11-27) | - |
| F-23 | Sedang | Mode `prefers-reduced-motion` | Aktifkan reduced-motion di OS/browser | Tidak ada animasi denyut pada badge; informasi tetap lengkap | OK (2026-11-27) | - |
| F-24 | **Kritis** | Mini lelang di hero | Ketik tawaran lebih tinggi / lebih rendah | Lebih tinggi ditolak dengan alasan; lebih rendah menurunkan label harga | OK (2026-11-27) | - |
| F-25 | Tinggi | Scroll beranda dari atas ke bawah | Scroll halaman `/` | Tiap bagian punya gerak berbeda; tidak ada lonjakan tata letak | OK (2026-11-27) | - |
| F-26 | Tinggi | Reduced-motion aktif di beranda | Aktifkan `prefers-reduced-motion` di `/` | Semua bagian tampil dalam keadaan akhir; tidak ada gerak; semua fungsi tetap ada | OK (2026-11-27) | - |
| F-27 | Sedang | Tombol "Jeda animasi" di hero | Klik "Jeda animasi" | Ambient berhenti; demo tetap bisa dipakai | OK (2026-11-27) | - |
| F-28 | Tinggi | FAB: buka panel | Klik `LiveAuctionFab` | 3 lelang terbaru + tautan benar; ESC menutup; fokus kembali ke FAB | OK (2026-11-27) | - |
| F-29 | Sedang | FAB kondisi sembunyi | Login Pencari Jasa / di footer / tanpa lelang | FAB tersembunyi | OK (2026-11-27) | - |
| F-30 | **Kritis** | Slider DP pada kartu B | Geser 10 → 90 pada total ganjil | DP + pelunasan selalu = total; nilai batas sesuai konstanta | OK (2026-11-27) | - |
| F-31 | Tinggi | Layar 360px di beranda | Buka `/` pada lebar 360px | Tanpa scroll horizontal; cara kerja jadi swipe; bento jadi carousel | OK (2026-11-27) | - |
| F-32 | Sedang | Lighthouse mobile | Audit `/` mobile | CLS < 0.1; performa dicatat (target ≥ 80) | OK (2026-11-27) | - |
| F-33 | **Kritis** | Scroll halus dari atas ke bawah (desktop) | Scroll `/` | Setiap bab bergerak berbeda; HUD turun Rp1.500.000 → Rp1.250.000 dan dicap "Sepakat" | TODO | - |
| F-34 | Tinggi | Navigasi keyboard & tautan anchor | Tab, Space, PageDown, End di `/` | Berfungsi; fokus tidak terjebak di bagian ter-pin | TODO | - |
| F-35 | Tinggi | Reduced-motion aktif | Aktifkan `prefers-reduced-motion` | Tata letak statis lengkap; tanpa Lenis, tanpa pin | TODO | - |
| F-36 | Tinggi | Layar 390px dan 360px | Buka `/` di 390px/360px | Tanpa scroll horizontal; trek horizontal jadi vertikal; HUD ringkas | TODO | - |
| F-37 | **Kritis** | Pindah ke `/jobs` lalu kembali ke `/` | Navigasi bolak-balik | Tidak ada trigger ganda; `ScrollTrigger.getAll()` stabil | TODO | - |
| F-38 | Sedang | Ganti aset di `public/landing/v2/` | Ganti file dengan nama sama | Gambar baru tampil tanpa ubah kode; tanpa CLS | TODO | - |
| F-39 | Sedang | Tanpa file aset (placeholder) | Buka `/` tanpa file `v2/` | Bingkai berlabel tampil; animasi tetap jalan | TODO | - |
| F-40 | Sedang | Lighthouse mobile pada `/` | Audit `/` | CLS < 0,1; performa dicatat (target ≥ 70); JS ≤ 250 KB gzip | TODO | - |
| F-41 | **Kritis** | Dashboard (`/requester/*`, `/vendor/*`) | Cek tab Network | Tidak memuat GSAP/Lenis | TODO | - |
| F-42 | Tinggi | `LiveAuctionFab` dan HUD | Scroll `/` desktop & mobile | Tidak saling menimpa | TODO | - |

## 4. Skenario Tambahan Khusus Frontend

| ID | Prioritas | Skenario | Hasil yang diharapkan | Mock | Backend |
|---|---|---|---|---|---|
| F-01 | Kritis | Pembayaran **manual**, tanpa gateway | Tidak ada pembayaran online/redirect ke gateway; pengingat "transfer di luar aplikasi" tampil | OK (2026-11-25) | - (tertunda) |
| F-02 | Kritis | Tidak ada token/sesi di `localStorage`/`sessionStorage` | Devtools → Application: tidak ada kunci auth | OK (2026-11-25) | - (tertunda) |
| F-03 | Kritis | Guard peran | Vendor membuka `/requester/*` dan sebaliknya → diarahkan; tamu membuka `/requester/*` → `/login?redirect=` | OK (2026-11-25) | - (tertunda) |
| F-04 | Tinggi | Refresh halaman tetap login | F5 di dashboard → tetap login (`GET /me`) | OK (2026-11-25) | - (tertunda) |
| F-05 | Tinggi | Pembatalan pekerjaan wajib alasan | Batalkan tanpa alasan → tombol nonaktif/validasi; dengan alasan → `cancelled` | OK (2026-11-25) | - (tertunda) |
| F-06 | Tinggi | Bid bukan termurah butuh alasan | Pilih bid non-termurah tanpa alasan → ditolak; dengan alasan → kontrak dibuat | OK (2026-11-25) | - (tertunda) |
| F-07 | Tinggi | Penolakan pembayaran | Vendor Tolak (alasan) → Pencari Jasa melihat alasan & bisa catat ulang; kontrak belum `closed` | OK (2026-11-25) | - (tertunda) |
| F-08 | Tinggi | Countdown memakai waktu server | Ubah jam perangkat → countdown tidak melompat signifikan (selisih mengikuti offset server) | OK (2026-11-25) | - (tertunda) |
| F-09 | Tinggi | Polling harga terendah | Dua jendela: Vendor A tawar → jendela Vendor B/pemilik melihat harga terendah berubah ≤ 10–15 dtk | OK (2026-11-25) | - (tertunda) |
| F-10 | Sedang | Tidak ada data privat di halaman publik | Katalog & detail publik tanpa telepon/email/alamat peserta | OK (2026-11-25) | - (tertunda) |
| F-11 | Sedang | Responsif 360px | Semua halaman utama tanpa scroll horizontal body; tabel → kartu | OK (2026-11-25) | - (tertunda) |
| F-12 | Sedang | State halaman | Loading skeleton, kosong, error (matikan jaringan), 403, 404 tampil benar | OK (2026-11-25) | - (tertunda) |
| F-13 | Sedang | Aksesibilitas dasar | Navigasi keyboard di form & dialog; fokus terlihat; label ada | OK (2026-11-25) | - (tertunda) |
| F-14 | Sedang | Format uang | Semua uang `Rp1.250.000`, tabular; nilai terkirim integer (cek tab Network) | OK (2026-11-25) | - (tertunda) |
| F-15 | Sedang | Edit hanya draft | Pekerjaan `open` tidak menampilkan tombol Edit; ada info untuk batalkan & buat baru | OK (2026-11-25) | - (tertunda) |

## 5. Kriteria Penerimaan MVP Frontend

Selaras dokumen §14.2:

- [x] Pengguna dapat mendaftar sebagai Pencari Jasa atau Vendor, perorangan maupun badan usaha.
- [x] Pencari Jasa dapat membuat dan mempublikasikan pekerjaan sederhana.
- [x] Vendor melihat pekerjaan dan mengirim penawaran yang memenuhi aturan; penawaran tidak valid ditolak dengan alasan.
- [x] Pencari Jasa meninjau penawaran dan memilih **satu** Vendor.
- [x] Kontrak aktif hanya setelah disetujui kedua pihak.
- [x] Vendor mengirim pembaruan & bukti selesai; Pencari Jasa menerima atau meminta perbaikan.
- [x] Hanya dua skema pembayaran yang tersedia; pembayaran dicatat **manual** dan dikonfirmasi Vendor.
- [x] Kontrak berstatus selesai hanya setelah hasil diterima dan semua pembayaran wajib terkonfirmasi.
- [x] Pengguna tidak dapat mengakses pekerjaan/kontrak/file milik pihak lain lewat UI.

## 6. Pengujian Nonfungsional Dasar

| Area | Target |
|---|---|
| Responsif | Desktop & layar ponsel |
| Validasi | Validasi awal di frontend; backend tetap sumber kebenaran, error server tampil benar |
| Keandalan klik ganda | Tombol submit bid & pembayaran `disabled` saat proses; tidak terkirim dua kali |
| Kinerja | Daftar memakai pagination; tidak ada polling saat status bukan `open` |
| Keterlacakan | Riwayat pembaruan kerja & bid lama tetap terlihat |

## 7. Unit Test (opsional, ringan)

Hanya fungsi murni (Vitest):
- `formatRupiah` (mis. `1250000` → `Rp1.250.000`).
- `getBidHints` dan validator bid.
- `calcDpAmounts` (total genap & ganjil, pembulatan floor Rupiah integer).
- `isValidDpPercent` (batas 10..90, penolakan bilangan desimal dan non-angka).
- `getContractActions` / `getPaymentActions` untuk setiap kombinasi status × peran (tabel di `business-rules.md` §6).

## 8. Skrip Demo 5 Menit (untuk presentasi)

1. Pencari Jasa (usaha) membuat pekerjaan "50 nasi kotak" dan mempublikasikannya.
2. Vendor A menawar Rp1.300.000, Vendor B menawar Rp1.250.000 → tunjukkan bid yang tidak lebih rendah ditolak.
3. Lelang ditutup (gunakan pekerjaan seed yang sudah `closed`) → Pencari Jasa memilih vendor, skema DP (misal tentukan 30% atau 50%).
4. Kedua pihak menyetujui kontrak → Pencari Jasa mencatat DP + bukti → Vendor mengonfirmasi.
5. Vendor mengirim hasil → Pencari Jasa meminta perbaikan sekali → Vendor kirim ulang → hasil diterima.
6. Pelunasan dicatat & dikonfirmasi → kontrak `closed`.

## 12. Skenario Uji Visual Ruang Kerja (CR-08)

| ID | Skenario | Hasil yang diharapkan |
|---|---|---|
| V-01 | Buka dashboard, lihat 5 detik, tutup mata, tanya: "apa yang paling mendesak?" | Bisa menjawab dari "Perlu tindakan" |
| V-02 | Temukan pembayaran yang harus dikonfirmasi (Vendor) | < 10 detik |
| V-03 | Ruang Pencari Jasa vs Vendor | Beda terasa dari kerangka (warna, chip, judul menu) tanpa membaca isi |
| V-04 | Bedakan **status** dan **urgensi** pada satu baris | Pil lembut = status; kapsul isi/garis = urgensi |
| V-05 | Simulasi buta warna (protanopia, deuteranopia) | Status dan urgensi tetap terbedakan lewat teks, ikon, bentuk |
| V-06 | Lihat menu | Tiap bagian (Lelang, Kontrak, Pembayaran) punya warna ubin berbeda dan konsisten di judul halaman |
| V-07 | Baris daftar | Ubin modul, status, urgensi, dan aksi utama terlihat jelas tanpa membaca teks kecil |
| V-08 | Detail kontrak | "Giliran siapa" dan aksi utama langsung terlihat; ringkasan tetap terlihat saat scroll (desktop) |
| V-09 | Layar 360px | Bar tab bawah, bilah aksi lengket, baris jadi kartu; tanpa scroll horizontal |
| V-10 | Keyboard (Tab) | Fokus terlihat; sidebar, tab bawah, dialog dapat dioperasikan |
| V-11 | Keadaan kosong, memuat, error | Konsisten dan membantu |
| V-12 | Bandingkan perilaku sebelum/sesudah (alur T-xx utama di mock) | Identik |
| V-13 | `git diff` pemeriksaan §2 CR-08 | Kosong atau dibenarkan |
| V-14 | Landing `/` | Tidak berubah |
