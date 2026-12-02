---
name: design-craft
description: Gunakan SETIAP KALI membuat atau merevisi tampilan di frontend Kontrakia — landing page, dashboard, komponen UI, ilustrasi, gambar, ikon, animasi, tipografi, warna, copywriting UI. Memaksa proses referensi → rencana → tinjau slop → bangun per fase → gerbang persetujuan manusia agar hasil punya sudut pandang khusus dan tidak terlihat seperti hasil generik buatan AI. Wajib dibaca untuk tugas CR-03, CR-04, CR-05, CR-06, CR-07, CR-08 dan permintaan apa pun yang menyangkut visual, layout, gerak, gambar, atau teks antarmuka. Untuk landing bergaya showcase/scroll storytelling baca juga references/scroll-storytelling-playbook.md; untuk dashboard/ruang kerja (Pencari Jasa & Vendor) baca references/dashboard-playbook.md.
---

# design-craft v2 — Desain yang Punya Sudut Pandang

Tujuan: hasil yang terlihat **dirancang untuk produk ini** (lelang harga turun untuk jasa sehari-hari di Indonesia), bukan templat yang bisa ditempel ke produk mana pun.

> **Tes tukar:** ganti nama produk dengan nama lain. Jika halaman masih terasa "pas", desainnya generik. Ulangi.

## 0. Pelajaran dari kegagalan sebelumnya (jangan diulang)

Landing hasil CR-04 dinilai pemilik proyek generik. Penyebabnya, dan pencegahnya:

| Penyebab | Pencegah |
|---|---|
| Mengisi halaman dengan kartu bento, ikon, dan "demo interaktif" | Tipografi besar + gambar nyata + gerak yang digerakkan scroll |
| Menilai diri sendiri "lulus" | **Penilaian akhir ada di pemilik proyek.** Skor agent hanya sementara |
| Membangun semua dalam satu-dua sesi | Fase kecil dengan **gerbang persetujuan visual** |
| Tidak punya referensi selera | **Wajib baca `docs/landing-references.md`**; kosong = berhenti dan minta |
| Gambar tidak ada, ditambal gradien/ilustrasi karangan | **Placeholder berlabel**, bukan gradien/blob; aset nyata diisi pemilik |
| Gerak seragam di semua bagian | Kosakata gerak terbatas, dipilih per bab dengan alasan |

## 1. Proses Wajib (jangan lompat)

1. **Baca konteks:** `docs/design.md`, file CR aktif. Landing: `docs/landing-references.md` + `docs/landing-references/`, `docs/landing-v2-assets.md`, playbook scroll storytelling. Dashboard: `docs/dashboard-references.md` + `docs/dashboard-references/`, `references/dashboard-playbook.md`. Jika referensi kosong untuk pekerjaan visual besar (landing atau dashboard): **berhenti dan minta pemilik mengisinya**. Jangan menebak selera.
2. **Teardown (bila merevisi):** tangkap hasil saat ini, tandai bagian generik beserta alasannya.
3. **Rencana Desain** (tertulis di file CR *sebelum* kode): ide khas per bagian, satu momen berani per layar, peta referensi → teknik, palet & tipografi, koreografi gerak, daftar slop yang dihindari, aset yang masih kurang. **Berhenti di gerbang G0** untuk persetujuan.
4. **Bangun per fase** (bukan seluruh halaman sekaligus). Setelah tiap bagian lakukan kritik cepat §8.
5. **Tinjau visual:** bila Playwright/alat tangkapan layar tersedia, ambil gambar di beberapa posisi scroll dan lebar (1440, 390), *lihat* gambarnya. Jika tidak tersedia, katakan terus terang. **Jangan mengklaim "sudah dicek visual" tanpa melihat gambar.**
6. **Berhenti di gerbang** (akhir tiap fase), serahkan: cara membuka, tangkapan layar, temuan jujur termasuk yang lemah. Lanjut hanya setelah pemilik menyetujui.

## 2. DNA Desain Produk (jangan dilanggar)

| Unsur | Aturan |
|---|---|
| Konsep | **Label harga**: harga turun adalah cerita utama. Angka uang = bintang (font tampilan, `tabular-nums`, besar) |
| Palet | Kertas `#F6F7F4`, Tinta `#10241A`, Hutan `#1F7A4D`, Label `#F2C14E` (hanya harga terendah/lelang dan satu momen penutup), Anggur `#6B3FA0` (aksen ruang Vendor) |
| Font | Bricolage Grotesque (judul/angka), Figtree (isi). Jangan menambah font |
| Nada teks | Bahasa Indonesia sehari-hari, pendek, kata kerja aktif, sentence case |
| Dashboard | Tenang dan jelas; gerak hanya sebagai umpan balik aksi. Lima saluran penyandi (peran, bagian, status, urgensi, kepentingan) tidak boleh tercampur (lihat dashboard-playbook) |
| Landing | Boleh dramatis dan beranimasi **mengikuti scroll**, asalkan setiap gerak punya alasan |
| Nama produk | Selalu dari `APP_NAME` di `config/constants.ts` |

## 3. Daftar Slop (dilarang) dan Gantinya

| Ciri generik AI | Gantinya |
|---|---|
| Gradien ungu-biru, bola cahaya kabur, "aurora", glassmorphism | Bidang solid palet sendiri; bab berwarna |
| Kartu fitur/bento seragam dengan ikon di lingkaran | Gambar penuh, tipografi raksasa, komposisi asimetris |
| "Demo interaktif" atau slider sebagai pengisi | Gerak yang berjalan sendiri mengikuti scroll |
| Fade-up seragam di semua bagian | Kosakata gerak terbatas, berbeda per bab, ada alasannya |
| Emoji sebagai ikon, ✨ di judul | Ikon/coretan SVG satu keluarga |
| Hover-lift + bayangan di setiap kartu | Respons hanya pada elemen yang bisa diklik |
| Teks bergradien, kata disorot warna sebagai hiasan | Penekanan lewat ukuran/bobot |
| Rata tengah di mana-mana | Asimetris, rata kiri; tengah hanya untuk CTA/empty state |
| Label HURUF KAPITAL kecil di atas setiap judul | Judul langsung |
| Tanda panah `→` di label tombol | Kata kerja yang jelas |
| Statistik/testimoni/logo klien palsu | Fakta nyata atau tidak ada |
| "John Doe", Acme, lorem ipsum | Nama, harga, kota Indonesia yang wajar |
| Ilustrasi blob, orang bersalaman stok | **Foto nyata** + coretan tangan |
| Gambar ditambal gradien/foto karangan saat aset belum ada | Placeholder berlabel |
| 4 kartu statistik dashboard identik + sparkline | Daftar "Perlu tindakan Anda", jalur pekerjaan, tangga harga (CR-05, CR-08) |
| Copy "Solusi terbaik", "platform terpercaya #1" | Kalimat konkret dengan benda/angka nyata |

## 4. Aturan Kerajinan

**Hierarki.** Satu elemen dominan per layar. Squint test.
**Tipografi.** Skala `design.md` §3.2; landing boleh jauh lebih besar (lihat playbook). Angka uang `tabular-nums`.
**Warna.** Pakai token. Setiap pasangan latar-teks bab lolos kontras ≥ 4.5:1.
**Tata letak.** Ritme lewat variasi lebar, kepadatan, dan latar bab. Boleh melanggar grid dengan sengaja.
**Gambar.** Nyata dan satu perlakuan warna. `alt`, `width`/`height`/`aspect-ratio`, `loading="lazy"` (kecuali hero).
**Interaksi (dashboard).** Menjawab pertanyaan pengguna; semua state ada (normal, hover, fokus, aktif, nonaktif, memuat, error).
**Copywriting.** Spesifik, ada benda/angka nyata, bebas jargon pengadaan.
**Data.** Realistis dan bervariasi (jangan Rp1.000.000 di mana-mana).

## 5. Aturan Gerak

1. Setiap gerak punya alasan yang bisa disebut satu kalimat ("harga turun", "kontrak dicap").
2. **Kosakata terbatas** (maks. 8 kata kerja, lihat playbook), maksimal dua per bab.
3. **Dashboard:** gerak 150–200ms hanya untuk umpan balik. **Landing:** scroll storytelling dengan GSAP/Lenis diperbolehkan hanya jika CR yang aktif mengizinkannya (CR-07).
4. Animasikan `transform`, `opacity`, `clip-path`, stroke SVG. Hindari `width/height/top/left`.
5. Gerak ambient berhenti di luar layar/tab tersembunyi; tombol jeda bila > 5 dtk.
6. `prefers-reduced-motion`: tata letak statis lengkap, semua informasi tetap ada.
7. Gerak tidak menggeser tata letak (CLS) dan tidak menghalangi pembacaan.

## 6. Lantai Aksesibilitas & Performa

- Kontras teks ≥ 4.5:1; fokus keyboard terlihat; target sentuh ≥ 44px; status tidak hanya warna.
- Dialog: fokus terkunci, ESC menutup, `aria-modal`. Pembaruan dinamis dengan `aria-live` sopan.
- Keyboard, anchor, dan tombol Back tetap berfungsi di halaman ber-scroll animasi; tidak menjebak fokus.
- Tanpa scroll horizontal di 360px. CLS < 0,1. Dependency baru hanya bila CR mengizinkan dan dicatat.

## 7. Aset

- Jangan mengambil gambar dari internet, jangan mengarang foto. Sumber aset: pemilik proyek (`docs/landing-v2-assets.md`).
- Boleh dibuat agent: coretan tangan SVG, gelembung chat, garis waktu, gembok, bilah, ikon antarmuka.
- Aset belum ada → placeholder berlabel (`id aset · ukuran`) dan catat di laporan.

## 8. Kritik Diri Cepat (setelah tiap bagian)

1. **Tes tukar** (atas): masih cocok untuk produk lain? → ulang.
2. **Tes sipit:** apa yang paling dominan? sesuai tujuan bagian?
3. **Tes buang satu:** hapus satu hiasan; lebih baik? biarkan terhapus.
4. **Tes slop** §3: adakah yang lolos?
5. **Tes 5 detik:** orang baru paham bagian ini tentang apa?
6. **Tes gerak:** adakah yang bergerak tanpa alasan? Hentikan.
7. **Tes tempel:** adakah elemen yang terlihat dari kategori "templat"? Ganti.

## 9. Kapan Bertanya ke Pemilik Proyek

Wajib bertanya/berhenti bila: referensi kosong, aset kunci tidak ada dan memengaruhi komposisi, keputusan menyangkut identitas (nama, logo, warna merek) atau kontrak API, atau hasil tinjau visual meragukan. Untuk hal kecil: pilih opsi paling khas yang masih sederhana dan catat di CR.

## 10. Keluaran Wajib di Laporan Tiap Gerbang

- Rencana/perubahan yang dikerjakan dan "momen berani" tiap layar.
- Cara membuka dan tangkapan layar (atau keterbatasan alat).
- Skor sementara `references/review-checklist.md` (**bukan keputusan akhir**).
- Slop yang sempat muncul dan perbaikannya.
- Hal yang masih lemah dan aset yang masih kurang, dijelaskan jujur.
