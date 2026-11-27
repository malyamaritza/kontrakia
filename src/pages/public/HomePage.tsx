import { Link } from 'react-router-dom'
import { useJobs, useCategories } from '@/features/jobs/hooks'
import { JobCard } from '@/features/jobs/JobCard'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Accordion } from '@/components/ui/Accordion'
import { APP_NAME } from '@/config/constants'
import {
  ArrowRight,
  CheckCircle2,
  Briefcase,
  Users,
  Shield,
  TrendingDown,
  FileSpreadsheet,
  MessageSquareX,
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
      <section className="max-w-[1200px] mx-auto px-5 md:px-8 pt-12 md:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-ink tracking-tight leading-[1.15]">
              Butuh jasa? Biar vendor yang bersaing harga.
            </h1>
            <p className="text-base sm:text-lg text-ink-soft leading-relaxed max-w-xl">
              Tulis kebutuhan Anda, vendor menawar makin murah, Anda pilih yang paling cocok. Sederhana, transparan, dan tercatat resmi.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link to="/requester/jobs/new">
                <Button variant="primary" size="lg" className="shadow-sm">
                  Buat permintaan pekerjaan
                </Button>
              </Link>
              <Link to="/jobs">
                <Button variant="secondary" size="lg">
                  Lihat pekerjaan yang dibuka
                </Button>
              </Link>
            </div>

            {/* 3 Badges */}
            <div className="pt-4 flex flex-wrap items-center gap-3 text-xs font-semibold text-ink-soft">
              <span className="flex items-center gap-1.5 bg-surface border border-line px-3 py-1.5 rounded-full">
                <Users className="w-3.5 h-3.5 text-brand-600" />
                Perorangan & badan usaha
              </span>
              <span className="flex items-center gap-1.5 bg-surface border border-line px-3 py-1.5 rounded-full">
                <TrendingDown className="w-3.5 h-3.5 text-signal" />
                Harga terbuka dan bersaing
              </span>
              <span className="flex items-center gap-1.5 bg-surface border border-line px-3 py-1.5 rounded-full">
                <Shield className="w-3.5 h-3.5 text-brand-600" />
                Pembayaran langsung, tercatat
              </span>
            </div>
          </div>

          {/* Right Hero: Tumpukan Bid Contoh */}
          <div className="lg:col-span-5">
            <div className="bg-surface border border-line rounded-hero p-6 shadow-sm space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-line">
                <div>
                  <span className="text-xs uppercase font-bold text-brand-600 tracking-wider">Simulasi Lelang</span>
                  <h4 className="font-display font-bold text-sm text-ink">50 Nasi Kotak Rapat</h4>
                </div>
                <span className="text-[10px] bg-neutral-bg px-2 py-0.5 rounded-full text-ink-soft">
                  Contoh tampilan
                </span>
              </div>

              {/* Bid stack animation sequence */}
              <div className="space-y-3">
                <div className="p-3 rounded-field bg-paper border border-line flex items-center justify-between opacity-70">
                  <span className="text-xs font-medium text-ink">Penawaran 1 • Katering Melati</span>
                  <span className="font-mono text-sm font-semibold text-ink line-through">Rp1.450.000</span>
                </div>

                <div className="p-3 rounded-field bg-paper border border-line flex items-center justify-between opacity-85">
                  <span className="text-xs font-medium text-ink">Penawaran 2 • CV Selera Rasa</span>
                  <span className="font-mono text-sm font-semibold text-ink line-through">Rp1.350.000</span>
                </div>

                <div className="p-4 rounded-field bg-signal border border-amber-300 flex items-center justify-between shadow-xs animate-in zoom-in-95 duration-500">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-ink/70">Terendah Saat Ini</span>
                    <p className="text-xs font-bold text-ink">Penawaran 3 • Berkah Katering</p>
                  </div>
                  <span className="font-mono text-xl font-extrabold text-ink tabular-nums">Rp1.250.000</span>
                </div>
              </div>

              <p className="text-[11px] text-ink-soft text-center pt-2">
                Pencari jasa menghemat hingga <strong>Rp200.000</strong> dari batas harga awal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pernah begini? (Pain points) */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-ink">Pernah mengalami ini?</h2>
          <p className="text-sm text-ink-soft mt-2">Mencari vendor jasa harian secara manual sering kali melelahkan.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 space-y-3">
            <MessageSquareX className="w-6 h-6 text-danger-fg" />
            <h4 className="font-bold text-base text-ink">Tanya harga satu per satu</h4>
            <p className="text-xs text-ink-soft leading-relaxed">
              Menghubungi puluhan vendor via chat tanpa tahu standar harga wajar di pasaran.
            </p>
          </Card>

          <Card className="p-6 space-y-3">
            <FileSpreadsheet className="w-6 h-6 text-warning-fg" />
            <h4 className="font-bold text-base text-ink">Format penawaran beda-beda</h4>
            <p className="text-xs text-ink-soft leading-relaxed">
              Sulit membandingkan rincian biaya karena setiap vendor menyajikan format proposal yang acak.
            </p>
          </Card>

          <Card className="p-6 space-y-3">
            <Briefcase className="w-6 h-6 text-brand-600" />
            <h4 className="font-bold text-base text-ink">Kesepakatan cuma di chat</h4>
            <p className="text-xs text-ink-soft leading-relaxed">
              Detail pekerjaan tercecer dalam obrolan chat dan rawan lupa ketika ada ketidaksesuaian hasil.
            </p>
          </Card>

          <Card className="p-6 space-y-3">
            <CreditCard className="w-6 h-6 text-blue-600" />
            <h4 className="font-bold text-base text-ink">Bingung status pembayaran</h4>
            <p className="text-xs text-ink-soft leading-relaxed">
              Ragu kapan harus transfer DP, kapan melunasi, dan tidak ada pencatatan bukti yang rapi.
            </p>
          </Card>
        </div>
      </section>

      {/* 3. Cara Kerja */}
      <section id="cara-kerja" className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-ink">Cara Kerja {APP_NAME}</h2>
          <p className="text-sm text-ink-soft mt-2">Tiga langkah mudah menyelesaikan kebutuhan jasa Anda.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-line rounded-card bg-surface p-6 space-y-3 relative">
            <span className="w-8 h-8 rounded-full bg-brand-600 text-white font-bold font-mono text-sm flex items-center justify-center">
              1
            </span>
            <h3 className="font-display font-bold text-lg text-ink">Tulis pekerjaan</h3>
            <p className="text-xs text-ink-soft leading-relaxed">
              Tulis kebutuhan spesifik Anda, lokasi, tenggat waktu, dan batas anggaran maksimum.
            </p>
          </div>

          <div className="border border-line rounded-card bg-surface p-6 space-y-3 relative">
            <span className="w-8 h-8 rounded-full bg-brand-600 text-white font-bold font-mono text-sm flex items-center justify-center">
              2
            </span>
            <h3 className="font-display font-bold text-lg text-ink">Vendor saling menawar</h3>
            <p className="text-xs text-ink-soft leading-relaxed">
              Para vendor mengajukan penawaran harga yang makin bersaing sebelum masa lelang berakhir.
            </p>
          </div>

          <div className="border border-line rounded-card bg-surface p-6 space-y-3 relative">
            <span className="w-8 h-8 rounded-full bg-brand-600 text-white font-bold font-mono text-sm flex items-center justify-center">
              3
            </span>
            <h3 className="font-display font-bold text-lg text-ink">Pilih, kerjakan, selesaikan</h3>
            <p className="text-xs text-ink-soft leading-relaxed">
              Pilih penawaran terbaik, setujui kontrak resmi, pantau progres, dan catat pelunasan setelah hasil diterima.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Kategori Jasa */}
      <section id="kategori" className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-ink">Kategori Jasa Pilihan</h2>
            <p className="text-sm text-ink-soft mt-1">Jelajahi pekerjaan berdasarkan kategori spesialisasi.</p>
          </div>
          <Link to="/jobs">
            <Button variant="secondary" size="sm" className="flex items-center gap-1.5">
              <span>Semua Kategori</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
          {categories?.map((cat) => (
            <Link key={cat.id} to={`/jobs?category_id=${cat.id}`}>
              <Card clickable className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-field bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <h4 className="font-bold text-sm text-ink truncate">{cat.name}</h4>
                  <p className="text-xs text-ink-soft truncate">{cat.description || 'Pekerjaan harian'}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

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
