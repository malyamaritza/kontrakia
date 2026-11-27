import { Link } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { APP_NAME } from '@/config/constants'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-ink text-paper overflow-hidden pt-16 pb-12 mt-20">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-ink-soft/30">
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <Logo tone="inverse" className="text-2xl" />
            </Link>
            <p className="text-sm text-paper/70 max-w-sm leading-relaxed">
              Platform reverse auction untuk pekerjaan dan jasa harian. Tulis kebutuhan pekerjaan Anda, vendor bersaing memberikan penawaran terbaik.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-paper/50 mb-4">
              Jelajah
            </h4>
            <ul className="space-y-2.5 text-sm text-paper/80">
              <li>
                <Link to="/jobs" className="hover:text-signal transition-colors">
                  Katalog Pekerjaan
                </Link>
              </li>
              <li>
                <a href="/#cara-kerja" className="hover:text-signal transition-colors">
                  Cara Kerja
                </a>
              </li>
              <li>
                <a href="/#kategori" className="hover:text-signal transition-colors">
                  Kategori Jasa
                </a>
              </li>
              <li>
                <a href="/#faq" className="hover:text-signal transition-colors">
                  Pertanyaan Umum (FAQ)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-paper/50 mb-4">
              Akun
            </h4>
            <ul className="space-y-2.5 text-sm text-paper/80">
              <li>
                <Link to="/login" className="hover:text-signal transition-colors">
                  Masuk ke Akun
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-signal transition-colors">
                  Daftar Pengguna Baru
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-paper/50">
          <p>© {currentYear} {APP_NAME}. Hak cipta dilindungi undang-undang.</p>
          <p>Dibuat untuk kebutuhan tugas kuliah.</p>
        </div>
      </div>

      {/* Large cropped wordmark background */}
      <div
        className="absolute -bottom-8 left-1/2 -translate-x-1/2 select-none pointer-events-none whitespace-nowrap font-display font-black text-[120px] md:text-[200px] leading-none text-brand-100 opacity-[0.06] tracking-tighter"
        aria-hidden="true"
      >
        {APP_NAME}
      </div>
    </footer>
  )
}
