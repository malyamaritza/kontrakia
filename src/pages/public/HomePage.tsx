import { Accordion } from '@/components/ui/Accordion'
import { LandingSection } from '@/components/shared/LandingSection'
import { APP_NAME } from '@/config/constants'
import { LandingMotionProvider } from '@/features/landing/LandingMotionProvider'
import { Preloader } from '@/features/landing/Preloader'
import { PriceHud } from '@/features/landing/PriceHud'
import { HeroStory } from '@/features/landing/HeroStory'
import { ProblemStory } from '@/features/landing/ProblemStory'
import { HowItWorksHorizontal } from '@/features/landing/HowItWorksHorizontal'
import { CategoryColumns } from '@/features/landing/CategoryColumns'
import { AuctionBoardStory } from '@/features/landing/AuctionBoardStory'
import { LiveAuctionFab } from '@/features/landing/LiveAuctionFab'
import { PaymentStory } from '@/features/landing/PaymentStory'
import { ForWhomStory } from '@/features/landing/ForWhomStory'
import { ClosingStory } from '@/features/landing/ClosingStory'

export function HomePage() {
  return (
    <LandingMotionProvider>
      <Preloader />
      <div className="space-y-20 md:space-y-28 pb-16">
        {/* 1. Hero Section */}
        <HeroStory />

      {/* 2. Pernah begini? (Pain points) */}
      <ProblemStory />

      {/* 3. Cara Kerja */}
      <HowItWorksHorizontal />

      {/* 4. Kategori Jasa */}
      <CategoryColumns />

      {/* 5. Pekerjaan Terbaru */}
      <AuctionBoardStory />

      {/* 6. Dua Cara Membayar */}
      <PaymentStory />

      {/* 7. Untuk Siapa */}
      <ForWhomStory />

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

      {/* 9. Penutup */}
      <ClosingStory />

      <PriceHud />
      <LiveAuctionFab />
    </div>
    </LandingMotionProvider>
  )
}
