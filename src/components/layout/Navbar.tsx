import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { Button } from '@/components/ui/Button'
import { useMe, useLogout } from '@/features/auth/hooks'
import { Menu, X, ArrowUpRight, User, LogOut, LayoutDashboard, ClipboardList, Store } from 'lucide-react'
import { toast } from 'sonner'

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const scrollProgress = useScrollProgress()
  const isHome = location.pathname === '/'
  const isScrolled = isHome && scrollProgress > 0.02
  const navigate = useNavigate()
  const { data: user } = useMe()
  const logoutMutation = useLogout()

  const navLinks = [
    { label: 'Cara kerja', href: '/#cara-kerja' },
    { label: 'Kategori', href: '/#kategori' },
    { label: 'Pekerjaan', href: '/jobs' },
    { label: 'FAQ', href: '/#faq' },
  ]

  useEffect(() => {
    if (!isHome || !location.hash) return
    const targetId = location.hash.slice(1)
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 120)
    return () => window.clearTimeout(timer)
  }, [isHome, location.hash])

  const isLinkActive = (href: string) => {
    if (href === '/jobs') {
      return location.pathname.startsWith('/jobs')
    }
    if (href.startsWith('/#')) {
      return isHome && location.hash === href.slice(1)
    }
    return false
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('/#')) return
    const targetId = href.slice(2)
    if (isHome) {
      e.preventDefault()
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      navigate(href, { replace: true })
    }
  }

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync()
      toast.success('Berhasil keluar dari akun.')
      navigate('/', { replace: true })
    } catch {
      toast.error('Gagal keluar.')
    }
  }

  const dashboardRoute = user?.role === 'requester' ? '/requester/dashboard' : '/vendor/dashboard'
  const profileRoute = user?.role === 'requester' ? '/requester/profile' : '/vendor/profile'

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b border-line bg-paper/90 backdrop-blur-md transition-[height] duration-300 motion-reduce:transition-none ${isScrolled ? 'h-13' : 'h-16'
        }`}
    >
      {isHome && (
        <div
          className="absolute top-0 left-0 h-[2px] bg-brand-600 transition-[width] duration-75 motion-reduce:hidden"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
          aria-hidden="true"
        />
      )}
      <div className="max-w-[1200px] mx-auto h-full px-5 md:px-8 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 group">
          <Logo className="text-2xl group-hover:text-brand-700 transition-colors" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => {
            const active = isLinkActive(link.href)
            return (
              <Link
                key={link.label}
                to={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${active
                    ? 'bg-brand-600 text-white'
                    : 'text-ink-soft hover:text-ink hover:bg-surface/80'
                  }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Desktop Auth Section */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${
                  user.role === 'requester'
                    ? 'bg-role-requester-soft text-brand-700'
                    : 'bg-role-vendor-soft text-role-vendor-fg'
                }`}
              >
                {user.role === 'requester' ? (
                  <>
                    <ClipboardList className="w-3.5 h-3.5" />
                    <span>Pencari Jasa</span>
                  </>
                ) : (
                  <>
                    <Store className="w-3.5 h-3.5" />
                    <span>Vendor</span>
                  </>
                )}
              </span>
              <Link to={dashboardRoute}>
                <Button variant="secondary" size="sm" className="flex items-center gap-1.5">
                  <LayoutDashboard className="w-4 h-4 text-brand-600" />
                  <span>Kembali ke dashboard</span>
                </Button>
              </Link>
              <Link to={profileRoute} className="flex items-center gap-2 px-3 py-1.5 rounded-field hover:bg-neutral-bg/60 text-sm font-medium text-ink transition-colors">
                <User className="w-4 h-4 text-ink-soft" />
                <span>{user.profile.display_name}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="p-2 rounded-field text-ink-soft hover:text-danger-fg hover:bg-danger-bg/20 transition-colors"
                title="Keluar"
                aria-label="Keluar"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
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
            </>
          )}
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
            {user ? (
              <>
                <Link to={dashboardRoute} onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" size="md" className="w-full">
                    Buka Dashboard
                  </Button>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    handleLogout()
                  }}
                  className="w-full py-2.5 px-4 rounded-full border border-danger-fg/30 text-danger-fg hover:bg-danger-bg/20 text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Keluar Akun</span>
                </button>
              </>
            ) : (
              <>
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
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
