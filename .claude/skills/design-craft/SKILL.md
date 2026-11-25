---
name: design-craft
description: Gunakan SETIAP KALI membuat atau merevisi tampilan di frontend Kontarkia — landing page, dashboard, komponen UI, ilustrasi, ikon, animasi, tipografi, warna, copywriting UI. Memaksa proses rencana → tinjau slop → bangun → kritik diri agar hasil punya sudut pandang khusus dan tidak terlihat seperti hasil generik buatan AI. Wajib dibaca untuk tugas CR-03, CR-04, CR-05, CR-06 dan permintaan apa pun yang menyangkut visual, layout, gerak, atau teks antarmuka.
---

# design-craft — Desain yang Punya Sudut Pandang

Tujuan: hasil yang terlihat **dirancang untuk Kontarkia** (lelang harga turun untuk jasa sehari-hari di Indonesia), bukan templat yang bisa ditempel ke produk SaaS mana pun.

> **Tes tukar:** ganti nama produk dengan nama lain. Jika halaman masih terasa "pas" untuk produk lain, desainnya generik. Ulangi.

## 1. Proses Wajib (jangan lompat)

1. **Baca konteks:** `docs/design.md`, CR yang sedang dikerjakan, `docs/landing-assets-guide.md` bila ada.
2. **Rencana Desain** (tulis di bagian "Rencana Desain" file CR *sebelum* kode):
   - **Ide khas per bagian/layar** — satu kalimat: metafora atau mekanik yang hanya cocok untuk lelang/jasa/kesepakatan.
   - **Satu momen berani** per layar (hal yang diingat orang). Sisanya tenang.
   - **Palet & tipografi** yang dipakai (dari token; jangan menambah warna tanpa alasan).
   - **Koreografi gerak** (apa bergerak, kenapa, pemicunya).
   - **Daftar slop yang sengaja dihindari** (ambil dari §3).
3. **Bangun** per bagian, satu per satu. Setelah tiap bagian, lakukan *kritik cepat* §7.
4. **Tinjau** memakai `references/review-checklist.md`; catat skor dan perbaikan. Jika ada alat browser/tangkapan layar: ambil gambar di 360, 768, 1280px dan *lihat* hasilnya, jangan menilai dari kode saja.
5. **Laporkan** rencana, skor, dan hal yang masih lemah secara jujur.

Jangan menulis seluruh halaman dalam satu langkah lalu "memoles". Rencana dulu.

## 2. DNA Desain Kontarkia (jangan dilanggar)

| Unsur | Aturan |
|---|---|
| Konsep | **Label harga**. Harga turun adalah cerita utamanya. Angka uang adalah bintang: font tampilan, `tabular-nums`, besar |
| Palet | Kertas `#F6F7F4`, Tinta `#10241A`, Hutan `#1F7A4D`, Label (kuning) `#F2C14E` hanya untuk harga terendah/lelang; Anggur `#6B3FA0` hanya aksen ruang Vendor (CR-05) |
| Font | Bricolage Grotesque (judul/angka), Figtree (isi). Jangan menambah font |
| Bentuk | Hierarki radius (chip 8, field 12, card 20, hero 32, pill). Jangan satu radius untuk semua |
| Nada teks | Bahasa Indonesia sehari-hari, pendek, kata kerja aktif, sentence case |
| Dashboard | Tenang dan jelas. Gerak hanya sebagai umpan balik aksi |
| Landing | Boleh ekspresif, tetapi tiap gerak punya alasan |

## 3. Daftar Slop (dilarang) dan Gantinya

| Ciri generik AI | Mengapa buruk | Gantinya di Kontarkia |
|---|---|---|
| Gradien ungu-biru, bola cahaya kabur, "aurora" | Penanda paling umum, tak punya hubungan dengan produk | Bidang solid palet sendiri; bentuk geometris dari motif label harga |
| Kartu fitur 3 kolom identik dengan ikon di lingkaran berwarna | Templat | Tata letak tak seragam (bento, ritme besar-kecil), ikon unik per konsep |
| Emoji sebagai ikon, ✨ di judul | Murahan | Ikon SVG buatan sendiri satu keluarga |
| Fade-up seragam pada semua bagian | Gerak tanpa makna | Koreografi berbeda per bagian yang menceritakan sesuatu (harga turun, kartu dibagikan, gembok terbuka) |
| Efek angkat + bayangan pada setiap kartu saat hover | Seragam | Respons hanya pada elemen yang bisa diklik; ubah border/warna, bukan angkat |
| Glassmorphism, blur berlapis | Mengurangi keterbacaan | Permukaan solid + garis tipis |
| Teks bergradien, kata di judul disorot warna sebagai hiasan | Klise | Penekanan lewat ukuran/bobot |
| Rata tengah di mana-mana | Monoton | Rata kiri; tengah hanya untuk CTA/empty state |
| Label HURUF KAPITAL kecil di atas setiap judul | Tanda khas | Judul langsung; label hanya jika membawa informasi |
| Tanda panah `→` di akhir tombol/tautan | Kebiasaan | Kata kerja yang jelas |
| Statistik/testimoni/logo klien palsu ("10.000+ pengguna") | Tidak jujur | Fakta nyata produk (9 kategori, 2 skema bayar) atau tidak ada |
| Nama contoh "John Doe", "Acme", lorem ipsum | Tidak realistis | Nama dan harga Indonesia yang wajar (Katering Bu Sari, Rp1.250.000) |
| Ilustrasi blob/orang bersalaman stok | Generik | Ilustrasi benda kerja nyata (nasi kotak, mesin jahit) satu gaya |
| 4 kartu statistik dashboard sama persis + sparkline | Pengisi | Daftar "Perlu tindakan Anda" dengan urgensi dan kepentingan (CR-05) |
| Copy "Solusi terbaik", "platform terpercaya #1", "revolusioner" | Kosong | Kalimat konkret: "Vendor menawar makin murah, Anda pilih yang cocok" |
| Skeleton, spinner, bayangan di mana-mana | Berisik | Skeleton hanya saat memuat daftar; bayangan hanya modal/dropdown |
| Semua elemen satu ukuran dan bobot | Tak ada hierarki | Satu hal dominan per layar, kontras ukuran yang jelas |

## 4. Aturan Kerajinan

**Hierarki.** Tiap layar: 1 elemen dominan, 2–3 pendukung, sisanya diam. Squint test: jika dikaburkan, apakah masih jelas mana yang utama?

**Tipografi.** Skala di `design.md` §3.2; panjang baris ≤ 65 karakter; angka uang `tabular-nums`; tidak lebih dari 3 ukuran per kartu.

**Warna.** Pakai token. Warna kuning hanya untuk harga terendah. Warna status semantik tidak dipakai untuk dekorasi. Jangan mengandalkan warna saja (selalu ikon/teks).

**Tata letak.** Ritme: variasikan lebar kolom, kepadatan, dan latar bagian (terang, gelap, hijau penuh) supaya halaman tidak datar. Jarak antarbagian 64–96px.

**Ilustrasi & gambar.** Satu gaya (lihat `landing-assets-guide.md`). Fokus benda kerja, tanpa wajah. Sesuaikan dengan konten, bukan hiasan. Selalu `alt`, `width`/`height`, `loading="lazy"`.

**Ikon.** Keluarga gaya konsisten (grid 48, goresan 2px, duotone). Untuk momen merek (kategori, hero) buat ikon khusus; ikon antarmuka umum boleh `lucide-react`.

**Interaksi.** Tiap interaksi menjawab pertanyaan pengguna ("berapa harga turun jika DP 30%?"). Beri umpan balik langsung (<100ms) dan keadaan jelas: normal, hover, fokus, aktif, nonaktif, memuat, error.

**Copywriting.** Spesifik, ada angka/benda nyata, bebas jargon pengadaan. Pesan error: apa yang terjadi + cara memperbaiki.

**Data realistis.** Nama, harga, kota, tenggat Indonesia yang masuk akal; jangan angka bulat berulang (Rp1.000.000 semua).

## 5. Aturan Gerak

1. **Setiap gerak punya alasan** yang bisa disebut dalam satu kalimat ("harga turun", "kontrak dicap", "dana terbuka").
2. **Koreografi berbeda per bagian**; jangan satu preset untuk semua.
3. Hanya animasikan `transform`, `opacity`, `clip-path`, stroke SVG. Hindari animasi `width/height/top/left`.
4. Durasi 400–800ms, easing `cubic-bezier(.2,.7,.2,1)`, stagger ≤ 80ms, total urutan ≤ 1,5 dtk.
5. Gerak ambient berhenti di luar layar/tab tersembunyi; ada tombol jeda bila > 5 dtk.
6. `prefers-reduced-motion`: tampilkan keadaan akhir; semua informasi dan fungsi tetap ada.
7. Gerak tidak boleh menggeser tata letak (CLS) atau menghalangi pembacaan.

## 6. Lantai Aksesibilitas & Performa

- Kontras teks ≥ 4.5:1; fokus keyboard terlihat; target sentuh ≥ 44px; status tidak hanya warna.
- Dialog: fokus terkunci, ESC menutup, `aria-modal`; pembaruan dinamis dengan `aria-live` yang sopan.
- Tanpa scroll horizontal di 360px. CLS < 0.1. Tidak menambah dependency tanpa mencatat alasan.

## 7. Kritik Diri Cepat (setelah tiap bagian)

1. **Tes tukar** (§ atas): masih cocok untuk produk lain? → ulang.
2. **Tes sipit:** apa yang paling dominan? Sesuaikah dengan tujuan bagian?
3. **Tes buang satu:** hapus satu hiasan. Apakah lebih baik? Jika ya, biarkan terhapus.
4. **Tes daftar slop** §3: adakah yang lolos? Hapus.
5. **Tes 5 detik:** orang baru paham bagian ini tentang apa dalam 5 detik?
6. **Tes geser:** apakah ada satu hal yang bergerak tanpa alasan? Hentikan.

## 8. Kapan Bertanya ke Pemilik Proyek

Hanya bila keputusan memengaruhi identitas (warna merek, logo, nama) atau kontrak API. Untuk hal lain: pilih opsi paling khas yang masih sederhana, catat di CR.

## 9. Keluaran yang Wajib Ada di Laporan

- Rencana Desain (ringkas) dan siapa/apa "momen berani" tiap layar.
- Tabel skor `references/review-checklist.md`.
- Slop yang sempat muncul dan cara memperbaikinya.
- Hal yang masih lemah dan saran perbaikan.
