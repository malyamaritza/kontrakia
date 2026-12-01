export interface LandingAssetSpec {
  id: string
  path: string
  alt: string
  ratio: '1/1' | '4/3' | '4/5' | '16/9'
  sizeLabel: string
}

export const LANDING_ASSETS: Record<string, LandingAssetSpec> = {
  H1: { id: 'H1', path: '/landing/v2/hero/nasi-kotak.webp', alt: 'Tumpukan nasi kotak katering', ratio: '1/1', sizeLabel: '1000×1000' },
  H2: { id: 'H2', path: '/landing/v2/hero/jahit.webp', alt: 'Kain batik dan perlengkapan jahit', ratio: '1/1', sizeLabel: '1000×1000' },
  H3: { id: 'H3', path: '/landing/v2/hero/laundry.webp', alt: 'Keranjang anyaman berisi pakaian lipat', ratio: '1/1', sizeLabel: '1000×1000' },
  H4: { id: 'H4', path: '/landing/v2/hero/kamera.webp', alt: 'Kamera dokumentasi acara', ratio: '1/1', sizeLabel: '900×900' },
  H5: { id: 'H5', path: '/landing/v2/hero/kebersihan.webp', alt: 'Perlengkapan kebersihan rumah', ratio: '1/1', sizeLabel: '900×900' },
  M1: { id: 'M1', path: '/landing/v2/masalah/nota-kusut.webp', alt: 'Nota catatan harga kusut', ratio: '4/3', sizeLabel: '1200×900' },
  M2: { id: 'M2', path: '/landing/v2/masalah/ponsel-chat.webp', alt: 'Ponsel dengan pesan menumpuk', ratio: '4/5', sizeLabel: '900×1125' },
  W1: { id: 'W1', path: '/landing/v2/cara-kerja/1-tulis.webp', alt: 'Menulis kebutuhan pekerjaan', ratio: '4/3', sizeLabel: '1200×900' },
  W1_APP: { id: 'W1_APP', path: '/landing/v2/cara-kerja/1-tulis-app.png', alt: 'Tampilan aplikasi menulis pekerjaan', ratio: '4/3', sizeLabel: '1200×900' },
  W2: { id: 'W2', path: '/landing/v2/cara-kerja/2-tawar.webp', alt: 'Vendor saling menawar', ratio: '4/3', sizeLabel: '1200×900' },
  W2_APP: { id: 'W2_APP', path: '/landing/v2/cara-kerja/2-tawar-app.png', alt: 'Tampilan aplikasi lelang penawaran', ratio: '4/3', sizeLabel: '1200×900' },
  W3: { id: 'W3', path: '/landing/v2/cara-kerja/3-pilih.webp', alt: 'Memilih vendor dan menyetujui kontrak', ratio: '4/3', sizeLabel: '1200×900' },
  W3_APP: { id: 'W3_APP', path: '/landing/v2/cara-kerja/3-pilih-app.png', alt: 'Tampilan aplikasi memilih pemenang', ratio: '4/3', sizeLabel: '1200×900' },
  W4: { id: 'W4', path: '/landing/v2/cara-kerja/4-kerjakan.webp', alt: 'Hasil pekerjaan diserahkan', ratio: '4/3', sizeLabel: '1200×900' },
  W4_APP: { id: 'W4_APP', path: '/landing/v2/cara-kerja/4-kerjakan-app.png', alt: 'Tampilan aplikasi pembayaran manual', ratio: '4/3', sizeLabel: '1200×900' },
  K1: { id: 'K1', path: '/landing/v2/hero/nasi-kotak.webp', alt: 'Katering dan konsumsi', ratio: '4/5', sizeLabel: '800×1000' },
  K2: { id: 'K2', path: '/landing/v2/kategori/jahit.webp', alt: 'Jahit dan konveksi', ratio: '4/5', sizeLabel: '800×1000' },
  K3: { id: 'K3', path: '/landing/v2/kategori/laundry.webp', alt: 'Laundry dan setrika', ratio: '4/5', sizeLabel: '800×1000' },
  K4: { id: 'K4', path: '/landing/v2/kategori/desain-cetak.webp', alt: 'Desain dan percetakan', ratio: '4/5', sizeLabel: '800×1000' },
  K5: { id: 'K5', path: '/landing/v2/kategori/kebersihan.webp', alt: 'Kebersihan dan pindahan', ratio: '4/5', sizeLabel: '800×1000' },
  K6: { id: 'K6', path: '/landing/v2/kategori/dokumentasi.webp', alt: 'Dokumentasi dan acara', ratio: '4/5', sizeLabel: '800×1000' },
  K7: { id: 'K7', path: '/landing/v2/kategori/perbaikan.webp', alt: 'Perbaikan dan tukang', ratio: '4/5', sizeLabel: '800×1000' },
  K8: { id: 'K8', path: '/landing/v2/kategori/dekorasi.webp', alt: 'Dekorasi dan logistik', ratio: '4/5', sizeLabel: '800×1000' },
  K9: { id: 'K9', path: '/landing/v2/kategori/lainnya.webp', alt: 'Jasa harian lainnya', ratio: '4/5', sizeLabel: '800×1000' },
  U1: { id: 'U1', path: '/landing/v2/untuk-siapa/pencari-jasa.webp', alt: 'Meja kerja Pencari Jasa', ratio: '4/5', sizeLabel: '960×1200' },
  U2: { id: 'U2', path: '/landing/v2/untuk-siapa/vendor.webp', alt: 'Pengrajin vendor bekerja', ratio: '4/5', sizeLabel: '960×1200' },
  C1: { id: 'C1', path: '/landing/v2/penutup/suasana.webp', alt: 'Suasana pasar jasa yang hidup', ratio: '16/9', sizeLabel: '2000×1125' },
}
