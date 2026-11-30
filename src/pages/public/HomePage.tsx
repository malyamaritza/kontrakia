import { Link } from 'react-router-dom'
import { useCategories } from '@/features/jobs/hooks'
import { Button } from '@/components/ui/Button'
import { Accordion } from '@/components/ui/Accordion'
import { LandingSection } from '@/components/shared/LandingSection'
import { CategoryIcon } from '@/components/icons/CategoryIcons'
import { APP_NAME } from '@/config/constants'
import { LandingMotionProvider } from '@/features/landing/LandingMotionProvider'
import { Preloader } from '@/features/landing/Preloader'
import { PriceHud } from '@/features/landing/PriceHud'
import { HeroStory } from '@/features/landing/HeroStory'
import { MessyToCleanSection } from '@/features/landing/MessyToCleanSection'
import { HowItWorksPinned } from '@/features/landing/HowItWorksPinned'
import { CategoryBento } from '@/features/landing/CategoryBento'
import { LiveAuctionBoard } from '@/features/landing/LiveAuctionBoard'
import { LiveAuctionFab } from '@/features/landing/LiveAuctionFab'
import { PaymentSchemesInteractive } from '@/features/landing/PaymentSchemesInteractive'
import { ForWhomSplit } from '@/features/landing/ForWhomSplit'

export function HomePage() {
  const { data: categories } = useCategories()

  return (
    <LandingMotionProvider>
      <Preloader />
      <div className="space-y-20 md:space-y-28 pb-16">
        {/* 1. Hero Section */}
        <HeroStory />

      {/* 2. Pernah begini? (Pain points) */}
      <MessyToCleanSection />

      {/* 3. Cara Kerja */}
      <HowItWorksPinned />

      {/* 4. Kategori Jasa */}
      <CategoryBento categories={categories || []} />

      {/* 5. Pekerjaan Terbaru */}
      <LiveAuctionBoard />

      {/* 6. Dua Cara Membayar */}
      <PaymentSchemesInteractive />

      {/* 7. Untuk Siapa */}
      <ForWhomSplit />

      {/* 8. FAQ */}
      <LandingSection id="faq" className="max-w-[800px] mx-auto px-5 md:px-8">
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
      </LandingSection>

      {/* 9. Pita Kategori + CTA Penutup */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-8">
        {categories && categories.length > 0 && (
          <div className="flex items-center justify-center gap-4 flex-wrap py-2 opacity-80">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/jobs?category_id=${cat.id}`}
                title={cat.name}
                className="p-2 rounded-field bg-surface border border-line hover:border-brand-600 transition-colors"
              >
                <CategoryIcon categoryId={cat.id} className="w-6 h-6" />
              </Link>
            ))}
          </div>
        )}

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

      <PriceHud />
      <LiveAuctionFab />
    </div>
    </LandingMotionProvider>
  )
}
