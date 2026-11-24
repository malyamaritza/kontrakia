export const CATEGORY_HINTS: Record<number, string> = {
  1: 'Sebutkan jumlah porsi/box, pilihan menu/pantangan makanan, jadwal pengiriman, dan apakah perlu alat makan/kemasan khusus.',
  2: 'Sebutkan jenis pakaian/kain, jumlah pcs, ukuran (S-XXL), referensi bordir/sablon, dan deadline pemakaian.',
  3: 'Sebutkan perkiraan berat cucian (kg) atau item khusus (misal bed cover, karpet, jas), jenis layanan (reguler/kilat), dan antar-jemput.',
  4: 'Sebutkan format akhir yang dibutuhkan (PNG, SVG, PDF siap cetak), referensi gaya/warna, dan berapa opsi konsep awal yang diharapkan.',
  5: 'Sebutkan ukuran cetak (A4, A5, brosur lipat), jenis kertas/ketebalan gramatur (art paper, concorde), finishing (laminasi doff/glossy), dan jumlah eksemplar.',
  6: 'Sebutkan luas area ruangan (m²), jumlah kamar/toilet, tingkat kekotoran pasca-renovasi, dan apakah alat pembersih disediakan.',
  7: 'Sebutkan durasi sesi acara (jam), lokasi indoor/outdoor, kebutuhan fotografer/videografer, dan format serah terima foto/video.',
  8: 'Sebutkan tipe/merek perangkat, indikasi kerusakan secara mendalam, riwayat servis terakhir, dan lokasi pengerjaan.',
  9: 'Sebutkan alamat muat & bongkar, perkiraan volume barang, ketersediaan tangga/lift, dan apakah membutuhkan tenaga helper pengangkut.',
}

export function getCategoryHint(categoryId?: number | null): string {
  if (!categoryId) return 'Jelaskan rincian dan spesifikasi pekerjaan yang Anda butuhkan secara lengkap.'
  return CATEGORY_HINTS[categoryId] || 'Jelaskan rincian dan spesifikasi pekerjaan yang Anda butuhkan secara lengkap.'
}
