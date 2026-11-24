import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { APP_NAME } from '@/config/constants'
import { Button } from '@/components/ui/Button'
import { Menu, X, ArrowUpRight } from 'lucide-react'

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { label: 'Cara kerja', href: '/#cara-kerja' },
    { label: 'Kategori', href: '/#kategori' },
    { label: 'Pekerjaan', href: '/jobs' },
    { label: 'FAQ', href: '/#faq' },
  ]

  return (
    <header className="sticky top-0 z-40 w-full h-16 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto h-full px-5 md:px-8 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="font-display font-extrabold text-2xl text-brand-600 tracking-tight group-hover:text-brand-700 transition-colors">
            {APP_NAME}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-sm font-medium text-ink-soft hover:text-ink transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm">
              Masuk
            </Button>
          </Link>
          <Link to="/register">
            <Button variant="primary" size="sm">
              Daftar
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-field text-ink-soft hover:text-ink hover:bg-neutral-bg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bg-surface border-b border-line p-6 shadow-float flex flex-col gap-4 animate-in slide-in-from-top-2">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-ink py-1.5 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4 text-ink-soft" />
              </Link>
            ))}
          </nav>
          <div className="pt-4 border-t border-line flex flex-col gap-2">
            <Link to={`/login?redirect=${encodeURIComponent(location.pathname)}`} onClick={() => setMobileMenuOpen(false)}>
              <Button variant="secondary" size="md" className="w-full">
                Masuk
              </Button>
            </Link>
            <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="primary" size="md" className="w-full">
                Daftar sekarang
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
