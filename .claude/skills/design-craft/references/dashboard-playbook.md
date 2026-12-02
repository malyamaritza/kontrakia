# Playbook Desain Ruang Kerja (Dashboard & Halaman Aplikasi)

Dipakai untuk CR-08. **Hanya tampilan.** Perilaku, data, dan aturan bisnis tidak boleh berubah.
Berlaku untuk ruang Pencari Jasa dan Vendor, bukan untuk landing.

## 1. Filosofi

1. **Pengguna datang untuk menyelesaikan sesuatu**, bukan mengagumi dashboard. Tampilkan *tindakan berikutnya* lebih dulu, angka belakangan.
2. **Lembar kerja, bukan tumpukan kartu.** Struktur dengan ruang kosong, garis tipis, dan hierarki; kartu hanya untuk hal yang bisa ditindaklanjuti.
3. **Tiap jenis informasi punya penyandi sendiri** (peran, bagian, status, urgensi, kepentingan). Jangan memakai satu warna untuk dua arti.
4. **Struktur khas domain.** Lelang punya jalur tahap dan selisih harga; pakai itu sebagai visual utama, bukan grafik hiasan.
5. **Tenang.** Gerak hanya umpan balik; informasi yang penting tidak berebut perhatian.

## 2. Kamus Penyandi (ringkas; rinci di CR-08 §3)

| Saluran | Penyandi | Tidak boleh dipakai untuk |
|---|---|---|
| Peran | Warna aksen (Hutan/Anggur) pada kerangka | Status, modul |
| Bagian (modul) | Ubin ikon berwarna lembut (Pasir, Teluk, Karat, Kabut) | Latar kartu, tombol, badge |
| Status | Pil **lembut** + titik + label | Urgensi |
| Urgensi | Kapsul **berbobot** (teks → garis → isi oranye → isi merah) + teks waktu | Status |
| Kepentingan | Ikon jenis + ketebalan tepi kartu | Warna |

Prinsip pembeda utama: **lembut (status) vs solid/garis (urgensi)**. Mata membedakan bobot sebelum membedakan warna, sehingga tetap terbaca untuk buta warna.

## 3. Pola Standar

### 3.1 Halaman daftar
- Header halaman (judul + aksi utama) → tab berhitungan (mis. "Berjalan 3") → **baris kaya**.
- Baris: ubin modul · judul (bobot 600) · meta satu baris (kategori · lokasi · jumlah) · pil status · kapsul urgensi (jika perlu tindakan) · aksi utama. Tinggi 64–72px.
- Mobile: baris menjadi kartu dua baris; aksi utama tetap terlihat.
- Keadaan kosong: ilustrasi garis kecil + satu kalimat + satu tombol.

### 3.2 Halaman detail
- Breadcrumb → header (ubin modul, judul, pil status, meta, aksi utama) → **banner langkah berikutnya** → stepper → konten (kolom 8) + **panel ringkasan lengket** (kolom 4).
- Mobile: panel ringkasan menjadi seksi pertama; aksi utama di **bilah lengket** bawah layar.
- Satu aksi utama saja; aksi lain di tombol sekunder atau menu "Lainnya".

### 3.3 Dashboard
Urutan: sapaan + ringkasan satu kalimat → **Perlu tindakan** → visual khas peran (jalur pekerjaan / posisi tawaran) → daftar ringkas → kolom samping (uang, aktivitas).
- Pencari Jasa: **jalur pekerjaan** (tahap berhitungan, bisa diklik).
- Vendor: **tangga harga** (batang selisih tawaran vs terendah).
- Maksimal satu elemen visual dominan per layar.

### 3.4 Form
Dibagi seksi bernomor dengan judul dan satu kalimat penjelas; satu kolom; bantuan di bawah field; pratinjau hasil bila relevan; tombol aksi lengket di bawah pada mobile.

### 3.5 Dialog
Judul aksi → ringkasan yang diterima/dilakukan → konsekuensi (butir singkat) → input (jika ada) → tombol. Tampilan saja; jangan mengubah urutan langkah atau aturan validasinya.

### 3.6 Navigasi
- Sidebar: grup berlabel, ubin modul, item 44px, aktif jelas, badge di kanan, tombol aksi utama peran di bawah grup, legenda.
- Topbar: breadcrumb + chip peran + lonceng + avatar.
- Mobile: bar tab bawah 4 tujuan + "Lainnya"; badge tampil.
- Selalu jawab: *Saya di mana? Apa yang bisa saya lakukan di sini? Ke mana berikutnya?*

## 4. Tipografi & Ruang

| Elemen | Aturan |
|---|---|
| Judul halaman | Font tampilan 28–32px, bobot 700 |
| Judul seksi | Figtree 18px bobot 600 |
| Angka uang & hitungan besar | Font tampilan, `tabular-nums` |
| Isi/tabel | Figtree 14–16px; baris ≥ 64px; panjang baris ≤ 65 karakter |
| Label | Sentence case, 12–13px, bobot 600; **bukan** HURUF KAPITAL |
| Jarak seksi | 32–40px; dalam seksi 12–16px |
| Radius | chip 8 · field 12 · lembar/kartu 20 · pil penuh |

## 5. Ikon & Ilustrasi
- Ubin modul: 8 ikon buatan (Lelang, Kontrak, Pembayaran, Aktivitas, Notifikasi, Riwayat, Profil, Cari), grid 24, goresan 1,75px, ujung bulat, satu keluarga gaya.
- Ikon antarmuka lain: `lucide-react` boleh, ukuran dan goresan seragam.
- Keadaan kosong: ilustrasi garis SVG kecil per modul (Pasir/Teluk/Karat/Kabut sebagai aksen tipis). Tanpa emoji, tanpa blob.

## 6. Pola yang Dilarang (ciri "AI slop" pada dashboard)

| Larangan | Gantinya |
|---|---|
| 4 kartu statistik identik (angka besar + sparkline/gradien) | Jalur pekerjaan / tangga harga / daftar "Perlu tindakan" |
| Donat/pie/line chart hiasan tanpa keputusan di baliknya | Hanya visual yang menjawab pertanyaan pengguna |
| Kartu dengan garis tepi kiri berwarna | Ubin ikon + pil status |
| Tag berwarna-warni tanpa arti tetap | Kamus penyandi §2 |
| Sidebar penuh ikon generik tanpa grup | Grup berlabel + ubin modul |
| "Selamat datang kembali 👋" | Sapaan dengan nama + ringkasan tindakan satu kalimat |
| Bayangan abu-abu di semua kartu, glassmorphism | Lembar putih bergaris tipis |
| Tabel zebra dengan teks kecil | Baris kaya dengan hierarki |
| "Quick actions" berupa grid ubin acak | Satu aksi utama per halaman + daftar tindakan nyata |
| Avatar inisial bergradien | Avatar solid warna peran |
| Modal untuk semua hal | Panel/halaman bila isinya panjang; modal hanya konfirmasi dan input singkat |
| Warna yang sama untuk dua arti | Satu saluran, satu penyandi |

## 7. Uji Kejelasan (dilakukan pemilik, dilaporkan agent sebagai kesiapan)

1. **5 detik:** buka dashboard 5 detik → "apa yang paling mendesak?"
2. **Temukan:** cari pembayaran yang harus dikonfirmasi < 10 detik.
3. **Beda status vs urgensi:** tunjuk satu per satu pada satu baris.
4. **Buta warna:** simulasikan protanopia/deuteranopia; status dan urgensi tetap terbaca.
5. **Peran:** dua tangkapan layar tanpa teks; bisa tahu mana ruang Vendor?
6. **Satu tombol:** di tiap halaman detail, aksi utama jelas?
7. **Mobile:** semua tugas utama bisa dilakukan satu tangan di 360px.

## 8. Aksesibilitas & Konsistensi

- Kontras teks ≥ 4.5:1; ikon fungsional ≥ 3:1; target sentuh ≥ 44px; fokus terlihat.
- Status/urgensi **tidak hanya warna**: selalu teks + ikon/bentuk.
- Satu komponen untuk satu arti: semua status lewat `StatusBadge`, semua urgensi lewat `UrgencyChip`, semua judul seksi lewat `SectionHeader`. Tanpa hex di komponen.
- `prefers-reduced-motion` dihormati; dashboard tidak memakai animasi scroll.

## 9. Pemeriksaan Batas "Desain Saja"

```powershell
git diff --name-only main...HEAD | Select-String -Pattern "src/(services|mocks|types)/|lib/priority|permissions|typedConfirm|router|guards|hooks"
```
Hasil harus kosong atau dijelaskan satu per satu. Jalankan juga unit test yang ada (priority, permissions, typedConfirm) dan pastikan tidak diubah dan tetap lulus.
