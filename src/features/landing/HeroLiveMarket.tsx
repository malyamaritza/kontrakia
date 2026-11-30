import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { CategoryIcon } from '@/components/icons/CategoryIcons'
import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useCountUp } from '@/hooks/useCountUp'
import { formatRupiah } from '@/lib/format'
import { Pause, Play, CheckCircle2, AlertCircle } from 'lucide-react'

interface HeroPreset {
  id: number
  label: string
  jobTitle: string
  startPrice: number
  floorPrice: number
}

const HERO_PRESETS: HeroPreset[] = [
  { id: 1, label: 'Katering', jobTitle: '50 nasi kotak rapat kantor', startPrice: 1450000, floorPrice: 900000 },
  { id: 2, label: 'Jahit', jobTitle: '30 kaos polo bordir logo', startPrice: 2400000, floorPrice: 1500000 },
  { id: 3, label: 'Laundry', jobTitle: 'Cuci 15 kg seragam & gorden', startPrice: 350000, floorPrice: 180000 },
  { id: 4, label: 'Desain', jobTitle: 'Desain 12 halaman profil usaha', startPrice: 1800000, floorPrice: 800000 },
  { id: 6, label: 'Kebersihan', jobTitle: 'General cleaning rumah 2 lantai', startPrice: 650000, floorPrice: 350000 },
]

export function HeroLiveMarket() {
  const { ref, inView } = useInView(0.1)
  const reducedMotion = useReducedMotion()

  const [selectedIdx, setSelectedIdx] = useState(0)
  const preset = HERO_PRESETS[selectedIdx]

  const [currentPrice, setCurrentPrice] = useState(preset.startPrice)
  const [bidInput, setBidInput] = useState('')
  const [bidError, setBidError] = useState<string | null>(null)
  const [isUserLowest, setIsUserLowest] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [paused, setPaused] = useState(false)

  const animatedPrice = useCountUp(currentPrice, 400)

  const handleSelectPreset = (idx: number) => {
    const next = HERO_PRESETS[idx]
    setSelectedIdx(idx)
    setCurrentPrice(next.startPrice)
    setBidInput('')
    setBidError(null)
    setIsUserLowest(false)
    setHasInteracted(false)
  }

  // Ambient vendor bid drop every 3s until user interacts or paused
  useEffect(() => {
    if (paused || hasInteracted || !inView || reducedMotion) return undefined
    const timer = setInterval(() => {
      setCurrentPrice((prev) => {
        const next = prev - 25000
        return next >= preset.floorPrice ? next : preset.startPrice
      })
    }, 3000)
    return () => clearInterval(timer)
  }, [paused, hasInteracted, inView, reducedMotion, preset])

  const handleTryBid = (e: React.FormEvent) => {
    e.preventDefault()
    setHasInteracted(true)
    const num = parseInt(bidInput.replace(/\D/g, ''), 10)
    if (!num || num <= 0) {
      setBidError('Masukkan nominal penawaran yang valid.')
      return
    }
    if (num >= currentPrice) {
      setBidError(`Harus lebih rendah dari ${formatRupiah(currentPrice)}.`)
      return
    }
    if (num < preset.floorPrice) {
      setBidError(`Nominal minimal ${formatRupiah(preset.floorPrice)}.`)
      return
    }
    setBidError(null)
    setCurrentPrice(num)
    setIsUserLowest(true)
    setBidInput('')
  }

  return (
    <section ref={ref} className="max-w-[1200px] mx-auto px-5 md:px-8 pt-6 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Copy + CTA */}
        <div className="lg:col-span-6 space-y-6">
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink leading-[1.12] tracking-tight">
            Vendor menawar makin murah, Anda pilih yang cocok.
          </h1>
          <p className="text-base text-ink-soft max-w-lg leading-relaxed">
            Pasang kebutuhan pekerjaan harian Anda secara terbuka, biarkan vendor bersaing menurunkan harga, lalu sepakati kontrak dengan pencatatan pembayaran yang rapi.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link to="/register">
              <Button variant="primary" size="lg">
                Pasang Pekerjaan
              </Button>
            </Link>
            <Link to="/jobs">
              <Button variant="secondary" size="lg">
                Jelajah Lelang
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-ink-soft pt-1">
            <span>9 kategori jasa</span>
            <span>·</span>
            <span>2 skema pembayaran</span>
            <span>·</span>
            <span>Kontrak dua pihak</span>
          </div>
        </div>

        {/* Right: Pasar Jasa Hidup + Mini Lelang Interaktif */}
        <div className="lg:col-span-6">
          <div className="rounded-hero bg-surface border border-line p-5 sm:p-6 space-y-5 shadow-xs">
            {/* Top bar: Category chips + Pause ambient */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 flex-wrap" role="tablist" aria-label="Pilih kategori simulasi">
                {HERO_PRESETS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === selectedIdx}
                    onClick={() => handleSelectPreset(idx)}
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                      idx === selectedIdx
                        ? 'bg-brand-600 text-white'
                        : 'bg-paper text-ink-soft hover:text-ink border border-line'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-medium text-ink-soft hover:text-ink px-2 py-1 rounded-chip border border-line bg-paper"
                aria-pressed={paused}
              >
                {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                <span>{paused ? 'Putar animasi' : 'Jeda animasi'}</span>
              </button>
            </div>

            {/* Layered SVG Market Scene + Hanging PriceTag */}
            <div className="rounded-card bg-paper border border-line p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-14 h-14 rounded-field bg-surface border border-line flex items-center justify-center shrink-0">
                  <CategoryIcon categoryId={preset.id} className="w-10 h-10" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-medium text-ink-soft block">Contoh lelang aktif</span>
                  <p className="font-display font-bold text-base text-ink truncate">
                    {preset.jobTitle}
                  </p>
                </div>
              </div>

              {/* PriceTag */}
              <div className="rounded-card bg-signal px-4 py-2.5 text-ink shrink-0 w-full sm:w-auto text-center sm:text-right">
                <span className="text-[11px] font-semibold block opacity-80">
                  Harga terendah saat ini
                </span>
                <span className="font-display font-extrabold text-xl sm:text-2xl tabular-nums">
                  {formatRupiah(animatedPrice)}
                </span>
              </div>
            </div>

            {/* Mini Lelang Interaktif */}
            <form onSubmit={handleTryBid} className="space-y-2">
              <label htmlFor="hero-mini-bid" className="block text-xs font-semibold text-ink">
                Coba tawar lebih rendah dari {formatRupiah(currentPrice)}:
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="hero-mini-bid"
                  type="number"
                  value={bidInput}
                  onChange={(e) => {
                    setBidInput(e.target.value)
                    setBidError(null)
                  }}
                  placeholder={String(Math.max(preset.floorPrice, currentPrice - 50000))}
                  className="flex-1 text-sm px-3 py-2 rounded-field border border-line bg-paper text-ink font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-brand-500/30"
                />
                <Button type="submit" variant="primary" size="md">
                  Tawar
                </Button>
              </div>
              {bidError && (
                <p className="text-xs text-danger-fg font-medium flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{bidError}</span>
                </p>
              )}
              {isUserLowest && !bidError && (
                <p className="text-xs text-brand-700 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Anda jadi yang terendah!</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
