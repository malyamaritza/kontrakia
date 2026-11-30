# Playbook Scroll Storytelling (halaman pemasaran bergaya showcase)

Dipakai untuk landing (CR-07). **Tidak berlaku untuk dashboard.** Semua potongan kode adalah pola; verifikasi API dengan dokumentasi versi yang terpasang di `package.json`.

## 1. Filosofi

1. **Cerita, bukan daftar fitur.** Halaman adalah perjalanan satu pekerjaan: Butuh → Tawar → Pilih → Kerjakan → Bayar → Sepakat.
2. **Satu perangkat pengikat** yang hadir di seluruh halaman (HUD label harga yang turun mengikuti scroll). Pengunjung mengingat satu hal.
3. **Tipografi dan gambar adalah visual utama.** Bukan kartu, bukan ikon dalam lingkaran.
4. **Bab berwarna** (color-blocking) memberi ritme. Latar berganti halus antar bab.
5. **Kosakata gerak terbatas, dipakai konsisten.** Banyak gerak berbeda-beda tanpa sistem = berantakan.
6. **Gerak mengikuti scroll** (scrub) menggantikan "klik untuk melihat".

## 2. Kosakata Gerak (maksimum 8 "kata kerja")

| Kata kerja | Kegunaan | Teknik |
|---|---|---|
| **Terbuka (mask reveal)** | Judul dan kalimat besar | Tiap kata dalam kotak `overflow:hidden`, isi naik dari `yPercent:110` |
| **Parallax** | Kedalaman kolase/foto | Lapisan bergerak beda kecepatan (`data-speed`) |
| **Pin + scrub** | Adegan cerita | `ScrollTrigger` `pin:true`, `scrub`, timeline |
| **Hitung mengikuti scroll** | Harga turun | Objek angka di-tween, `onUpdate` menulis teks |
| **Tirai gambar (clip wipe)** | Foto muncul | `clip-path: inset()` dari 100% ke 0% |
| **Trek horizontal** | Cara kerja | Pin + geser `x` seukuran lebar trek |
| **Pita (marquee)** | Pemisah, penutup | CSS `translateX` berulang, jeda saat reduced-motion |
| **Cap (stamp)** | Momen "Sepakat" | Skala besar → 1 dengan sedikit getar, sekali |

Aturan: satu bab memakai **maksimal dua** kata kerja. Durasi reveal 0,7–1,1 dtk, easing `power4.out`; scrub tanpa easing (`ease:'none'`).

## 3. Resep Kode

### 3.1 Lenis + GSAP (hanya di route landing)
```ts
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function startSmoothScroll() {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => { gsap.ticker.remove(tick); lenis.destroy(); };   // cleanup
}
```
Matikan Lenis bila `prefers-reduced-motion: reduce`. Tautan anchor memakai `lenis.scrollTo('#id')`.

### 3.2 Pola komponen React (aman StrictMode)
```tsx
useLayoutEffect(() => {
  const ctx = gsap.context(() => {
    // semua tween/ScrollTrigger di sini; selektor dibatasi ke rootRef
  }, rootRef);
  return () => ctx.revert();
}, []);
```
Atau `useGSAP(() => {...}, { scope: rootRef })` dari `@gsap/react`.

### 3.3 Tiga mode lewat `matchMedia`
```ts
const mm = gsap.matchMedia();
mm.add({
  desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  mobile:  '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
  reduce:  '(prefers-reduced-motion: reduce)',
}, (ctx) => {
  const { desktop, mobile, reduce } = ctx.conditions as Record<string, boolean>;
  if (reduce) return;            // keadaan akhir statis lewat CSS
  if (desktop) { /* pin + horizontal */ }
  if (mobile)  { /* vertikal ringan */ }
});
```

### 3.4 Judul terbuka per kata
```tsx
// markup: <h1 class="reveal"><span class="w"><span>Satu</span></span> ...</h1>
// .w { display:inline-block; overflow:hidden; vertical-align:top }
gsap.from('.reveal .w > span', {
  yPercent: 110, duration: 0.9, ease: 'power4.out', stagger: 0.05,
  scrollTrigger: { trigger: el, start: 'top 80%', once: true },
});
```

### 3.5 Parallax lapisan
```ts
gsap.utils.toArray<HTMLElement>('[data-speed]').forEach((layer) => {
  gsap.to(layer, {
    yPercent: -Number(layer.dataset.speed) * 30, ease: 'none',
    scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
  });
});
```
Untuk foto: bungkus dengan kotak `overflow:hidden`, gambar di dalam `scale(1.15)` lalu geser agar tepi tidak terlihat.

### 3.6 HUD harga mengikuti scroll
```ts
const state = { v: 1_500_000 };
gsap.to(state, {
  v: 1_250_000, ease: 'none', snap: { v: 5_000 },
  scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.5 },
  onUpdate: () => { priceEl.textContent = formatRupiah(Math.round(state.v)); },
});
```
Gunakan `formatRupiah` dari `lib/format.ts`; angka integer; label "Contoh: 50 nasi kotak". Cap "Sepakat" dipicu `ScrollTrigger` di bab penutup.

### 3.7 Tirai gambar
```ts
gsap.fromTo(img,
  { clipPath: 'inset(100% 0% 0% 0%)' },
  { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
    scrollTrigger: { trigger: img, start: 'top 90%', end: 'top 40%', scrub: true } });
```

### 3.8 Trek horizontal ter-pin
```ts
const getDist = () => track.scrollWidth - window.innerWidth;
gsap.to(track, {
  x: () => -getDist(), ease: 'none',
  scrollTrigger: { trigger: section, pin: true, scrub: 1, end: () => '+=' + getDist(), invalidateOnRefresh: true },
});
```

### 3.9 Ganti warna bab
```ts
sections.forEach((s) => ScrollTrigger.create({
  trigger: s, start: 'top 50%', end: 'bottom 50%',
  onToggle: (self) => self.isActive && gsap.to(document.documentElement, {
    '--chapter-bg': s.dataset.bg, '--chapter-fg': s.dataset.fg, duration: 0.6, ease: 'power2.out',
  }),
}));
```
Pasangan warna harus lolos kontras ≥ 4.5:1 (cek tiap pasangan).

### 3.10 Menggambar garis SVG (garis waktu, coretan)
```ts
const len = path.getTotalLength();
gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
gsap.to(path, { strokeDashoffset: 0, ease: 'none',
  scrollTrigger: { trigger: svg, start: 'top 70%', end: 'bottom 40%', scrub: true } });
```

### 3.11 Muat gambar lalu `refresh`
Gambar dalam kotak `aspect-ratio` tetap. Panggil `ScrollTrigger.refresh()` setelah font dan gambar penting dimuat (`document.fonts.ready`, event `load`).

## 4. Tata Letak & Tipografi

- Judul bab `clamp(3rem, 12vw, 14rem)`, tinggi baris 0,9, tracking −0,03em; boleh dua baris dengan sisi kiri/kanan tidak sejajar (asimetris).
- Grid 12 kolom, tapi **langgar dengan sengaja**: gambar menembus margin, teks melintasi gambar, ukuran tidak seragam.
- Jarak bab 20–30vh; setiap bab setidaknya satu elemen yang memenuhi lebar layar.
- Teks isi tetap terbaca: ≥ 18px, panjang baris ≤ 65 karakter, kontras ≥ 4.5:1 di setiap latar bab.
- Coretan tangan SVG (lingkaran, garis bawah, panah kecil, cap) konsisten: goresan tidak sempurna, 3–4px, warna Tinta atau Label.

## 5. Perlakuan Gambar

- Satu preset warna untuk semua foto; kotak `aspect-ratio` tetap; `object-fit: cover` dengan `object-position` sesuai titik fokus (`focal` di konfigurasi aset).
- Kolase hero: 3–5 potongan transparan, ukuran bervariasi, saling tumpang, bayangan lembut seragam (`drop-shadow` satu nilai).
- Tangkapan layar aplikasi: dalam bingkai perangkat sederhana (SVG), sudut membulat, bayangan float.
- Placeholder berlabel bila aset belum ada. **Dilarang** menambal dengan gradien/blob/gambar karangan.

## 6. Performa

- Landing di-`lazy`; GSAP/Lenis tidak ikut dashboard.
- Hanya animasi `transform`, `opacity`, `clip-path`, stroke. Tidak ada animasi `width/height/top/left`.
- `will-change: transform` hanya pada elemen yang sedang dianimasikan; lepas setelahnya.
- Hindari membaca layout (`offsetHeight`) di dalam `onUpdate`; hitung sekali dan cache.
- Gambar: `loading="lazy"` kecuali hero; `decoding="async"`; `srcset`/`sizes`.
- Target: lihat CR-07 §5.3.

## 7. Aksesibilitas & Kenyamanan

- `prefers-reduced-motion`: tata letak statis lengkap; tanpa Lenis, pin, scrub, marquee.
- Tombol "Jeda animasi" untuk gerak ambient > 5 dtk.
- Tab/Space/PageDown/End dan anchor berfungsi; pin tidak menjebak fokus; tidak ada scroll-jacking yang membuat pengguna tidak bisa keluar dari bagian.
- Tidak ada kilatan cepat; tidak ada gerak yang menutupi teks yang sedang dibaca.
- Teks pada gambar punya kontras (tambahkan scrim solid, bukan gradien dekoratif).

## 8. Pola yang Dilarang (ciri "AI slop" di halaman bergaya showcase)

| Larangan | Gantinya |
|---|---|
| Grid kartu bento/fitur dengan ikon di lingkaran | Gambar penuh + tipografi besar |
| Widget demo "coba sendiri" sebagai pengisi | Gerak yang berjalan sendiri mengikuti scroll |
| Fade-up yang sama pada semua blok | Kosakata gerak §2, dipilih per bab |
| Gradien aurora, blob, glassmorphism | Bidang warna solid per bab |
| Ilustrasi vektor generik / orang bersalaman | Foto nyata + coretan tangan |
| Pita (marquee) berisi emoji | Pita teks atau foto kecil kategori |
| Semua teks rata tengah | Komposisi asimetris, rata kiri |
| Hover-lift pada setiap kartu | Respons hanya pada tombol/tautan |
| Statistik dan testimoni karangan | Fakta nyata atau tanpa |

## 9. Protokol Tinjau Visual (wajib di tiap gerbang)

1. Jalankan `npm run dev`; bila Playwright tersedia, ambil tangkapan layar pada scroll 0/25/50/75/100% di 1440 dan 390 px (simpan di `docs/landing-review/<gerbang>/`). **Lihat** gambarnya.
2. Untuk tiap bab jawab: apa yang paling dominan? gerak apa yang dipakai dan kenapa? apa yang masih terasa templat?
3. Uji manual: scroll cepat, scroll lambat, scroll balik, resize, refresh di tengah halaman, pindah halaman lalu kembali.
4. Periksa konsol: tidak ada peringatan GSAP (target tidak ditemukan), tidak ada trigger ganda.
5. Laporkan temuan jujur, termasuk yang lemah. **Pemilik proyek yang memutuskan lulus.**
