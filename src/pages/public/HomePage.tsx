import { Link } from 'react-router-dom'
import { useJobs, useCategories } from '@/features/jobs/hooks'
import { JobCard } from '@/features/jobs/JobCard'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Accordion } from '@/components/ui/Accordion'
import { APP_NAME } from '@/config/constants'
import { HeroLiveMarket } from '@/features/landing/HeroLiveMarket'
import { MessyToCleanSection } from '@/features/landing/MessyToCleanSection'
import { HowItWorksPinned } from '@/features/landing/HowItWorksPinned'
import { CategoryBento } from '@/features/landing/CategoryBento'
import {
  ArrowRight,
  CheckCircle2,
  Users,
  CreditCard,
  Building,
} from 'lucide-react'

export function HomePage() {
  const { data: jobsData } = useJobs({ per_page: 6, status: 'open' })
  const { data: categories } = useCategories()

  const recentJobs = jobsData?.data || []

  return (
    <div className="space-y-20 md:space-y-28 pb-16">
      {/* 1. Hero Section */}
      <HeroLiveMarket />

      {/* 2. Pernah begini? (Pain points) */}
      <MessyToCleanSection />

      {/* 3. Cara Kerja */}
      <HowItWorksPinned />

      {/* 4. Kategori Jasa */}
      <CategoryBento categories={categories || []} />

      {/* 5. Pekerjaan Terbaru */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-ink">Pekerjaan Terbuka Terbaru</h2>
            <p className="text-sm text-ink-soft mt-1">Lelang pekerjaan yang sedang aktif menerima penawaran.</p>
          </div>
          <Link to="/jobs">
            <Button variant="secondary" size="sm" className="flex items-center gap-1.5">
              <span>Lihat Semua Pekerjaan</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      {/* 6. Dua Cara Membayar */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-ink">Dua Skema Pembayaran</h2>
          <p className="text-sm text-ink-soft mt-2">Pilih skema pembayaran yang disepakati saat kontrak dibentuk.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="p-6 md:p-8 space-y-4 border-2 border-line">
            <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-ink">Pelunasan 100% Setelah Selesai</h3>
            <p className="text-xs text-ink-soft leading-relaxed">
              Pembayaran baru ditransfer setelah seluruh hasil pekerjaan selesai dan diterima baik oleh Pencari Jasa.
            </p>
            <div className="p-3 bg-paper rounded-field font-mono text-xs text-ink space-y-1">
              <p>Contoh Nilai Kontrak: Rp1.000.000</p>
              <p className="font-bold text-brand-600">Pelunasan: Rp1.000.000 (100%)</p>
            </div>
          </Card>

          <Card className="p-6 md:p-8 space-y-4 border-2 border-line">
            <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center">
              <CreditCard className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-ink">Uang Muka (DP) + Pelunasan</h3>
            <p className="text-xs text-ink-soft leading-relaxed">
              Pembayaran dua tahap dengan persentase DP 10%–90% yang bebas ditentukan Pencari Jasa saat memilih vendor. DP dibayarkan sebelum pengerjaan dimulai, lalu sisa pelunasan setelah hasil disetujui.
            </p>
            <div className="p-3 bg-paper rounded-field font-mono text-xs text-ink space-y-1">
              <p>Contoh Nilai Kontrak: Rp1.000.000 (DP 30%)</p>
              <p className="font-bold text-brand-600">DP: Rp300.000 + Pelunasan: Rp700.000</p>
            </div>
          </Card>
        </div>

        <p className="text-center text-xs text-ink-soft mt-4">
          Catatan: Pembayaran dilakukan langsung antara Anda dan vendor di luar aplikasi. {APP_NAME} mencatat nominal, bukti transfer, dan konfirmasi.
        </p>
      </section>

      {/* 7. Untuk Siapa */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="p-8 space-y-4 bg-surface">
            <div className="flex items-center gap-3">
              <Users className="w-6 h-6 text-brand-600" />
              <h3 className="font-display font-bold text-xl text-ink">Untuk Pencari Jasa</h3>
            </div>
            <ul className="space-y-2 text-xs text-ink-soft">
              <li className="flex items-center gap-2">✓ Pasang lelang pekerjaan gratis & praktis</li>
              <li className="flex items-center gap-2">✓ Bandingkan harga terendah dari vendor tanpa repot chat</li>
              <li className="flex items-center gap-2">✓ Kontrak kerja tercatat rapi dengan perlindungan persetujuan</li>
            </ul>
            <div className="pt-2">
              <Link to="/register">
                <Button variant="primary" size="md">
                  Daftar Sebagai Pencari Jasa
                </Button>
              </Link>
            </div>
          </Card>

          <Card className="p-8 space-y-4 bg-surface">
            <div className="flex items-center gap-3">
              <Building className="w-6 h-6 text-brand-600" />
              <h3 className="font-display font-bold text-xl text-ink">Untuk Vendor</h3>
            </div>
            <ul className="space-y-2 text-xs text-ink-soft">
              <li className="flex items-center gap-2">✓ Akses langsung ke pekerjaan terbuka setiap hari</li>
              <li className="flex items-center gap-2">✓ Tawar harga kompetitif dan perbarui penawaran Anda</li>
              <li className="flex items-center gap-2">✓ Konfirmasi penerimaan pembayaran secara mandiri</li>
            </ul>
            <div className="pt-2">
              <Link to="/register">
                <Button variant="secondary" size="md">
                  Daftar Sebagai Vendor
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* 8. FAQ */}
      <section id="faq" className="max-w-[800px] mx-auto px-5 md:px-8">
        <div className="text-center mb-8">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-ink">Pertanyaan Umum (FAQ)</h2>
          <p className="text-sm text-ink-soft mt-1">Hal yang sering ditanyakan seputar reverse auction {APP_NAME}.</p>
        </div>

        <Accordion
          items={[
            {
              id: 'faq-1',
              question: 'Apakah aplikasi ini memotong biaya transaksi atau escrow?',
              answer: 'Tidak. Pembayaran dilakukan secara manual langsung dari Pencari Jasa ke rekening Vendor. Aplikasi berfungsi untuk mencatat kesepakatan kontrak, nominal, unggah bukti transfer, dan konfirmasi penerimaan.',
            },
            {
              id: 'faq-2',
              question: 'Apakah vendor boleh memperbarui nominal penawaran harga?',
              answer: 'Ya, vendor boleh mengirim penawaran baru yang lebih rendah selama periode lelang masih dibuka. Penawaran sebelumnya akan otomatis berganti status menjadi superseded.',
            },
            {
              id: 'faq-3',
              question: 'Apakah saya bisa membatalkan pekerjaan setelah dipublikasikan?',
              answer: 'Ya, Pencari Jasa dapat membatalkan lelang pekerjaan dengan wajib mengisi alasan pembatalan minimal 10 karakter.',
            },
            {
              id: 'faq-4',
              question: 'Apa bedanya skema DP dan pelunasan 100%?',
              answer: 'Pada skema pelunasan 100%, seluruh pembayaran ditransfer setelah pekerjaan tuntas diterima. Pada skema DP, Pencari Jasa bebas menentukan besaran DP (10% hingga 90%) yang dibayarkan di awal sebelum vendor mulai bekerja, dan sisanya dilunasi setelah hasil pekerjaan disetujui.',
            },
            {
              id: 'faq-5',
              question: 'Bagaimana jika hasil pekerjaan belum sesuai kesepakatan?',
              answer: 'Pencari Jasa dapat mengajukan permintaan perbaikan kepada Vendor dengan mencantumkan rincian perbaikan sebelum pekerjaan dinyatakan selesai.',
            },
          ]}
        />
      </section>

      {/* 9. CTA Penutup */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="bg-brand-600 text-white rounded-hero p-8 md:p-14 text-center space-y-6">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl max-w-xl mx-auto leading-tight">
            Siap Memulai Lelang Pekerjaan Anda Hari Ini?
          </h2>
          <p className="text-white/80 text-sm max-w-md mx-auto">
            Bergabunglah sekarang sebagai Pencari Jasa atau Vendor untuk transaksi jasa harian yang lebih hemat dan teratur.
          </p>
          <div>
            <Link to="/register">
              <Button variant="secondary" size="lg" className="bg-white text-ink hover:bg-paper">
                Daftar Sekarang
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
