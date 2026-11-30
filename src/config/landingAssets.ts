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
  W2: { id: 'W2', path: '/landing/v2/cara-kerja/2-tawar.webp', alt: 'Vendor saling menawar', ratio: '4/3', sizeLabel: '1200×900' },
  W3: { id: 'W3', path: '/landing/v2/cara-kerja/3-pilih.webp', alt: 'Memilih vendor dan menyetujui kontrak', ratio: '4/3', sizeLabel: '1200×900' },
  W4: { id: 'W4', path: '/landing/v2/cara-kerja/4-kerjakan.webp', alt: 'Hasil pekerjaan diserahkan', ratio: '4/3', sizeLabel: '1200×900' },
  U1: { id: 'U1', path: '/landing/v2/untuk-siapa/pencari-jasa.webp', alt: 'Meja kerja Pencari Jasa', ratio: '4/5', sizeLabel: '960×1200' },
  U2: { id: 'U2', path: '/landing/v2/untuk-siapa/vendor.webp', alt: 'Pengrajin vendor bekerja', ratio: '4/5', sizeLabel: '960×1200' },
  C1: { id: 'C1', path: '/landing/v2/penutup/suasana.webp', alt: 'Suasana pasar jasa yang hidup', ratio: '16/9', sizeLabel: '2000×1125' },
}
