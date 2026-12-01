import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '@/components/ui/Button'
import { LandingImage } from '@/components/shared/LandingImage'
import { APP_NAME } from '@/config/constants'

gsap.registerPlugin(ScrollTrigger)

const TITLE_LINES = ['Satu pekerjaan.', 'Banyak penawar.', 'Harga terus turun.']

export function HeroStory() {
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add(
      {
        desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
        reduce: '(prefers-reduced-motion: reduce)',
      },
      (ctx) => {
        const { desktop, reduce } = ctx.conditions as Record<string, boolean>
        if (reduce) return

        const gCtx = gsap.context(() => {
          gsap.from('.hero-word > span', {
            yPercent: 110,
            duration: 0.9,
            ease: 'power4.out',
            stagger: 0.06,
          })

          if (desktop) {
            gsap.utils.toArray<HTMLElement>('[data-speed]').forEach((layer) => {
              gsap.to(layer, {
                yPercent: -Number(layer.dataset.speed) * 24,
                ease: 'none',
                scrollTrigger: {
                  trigger: rootRef.current,
                  start: 'top top',
                  end: 'bottom top',
                  scrub: true,
                },
              })
            })
          }
        }, rootRef)

        return () => gCtx.revert()
      }
    )

    return () => mm.revert()
  }, [])

  return (
    <section ref={rootRef} className="max-w-[1200px] mx-auto px-5 md:px-8 pt-8 pb-12 overflow-x-clip">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Typography */}
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-brand-700">
            01 Butuh
          </span>

          <h1 className="font-display font-extrabold text-[clamp(2.75rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.03em] text-ink">
            {TITLE_LINES.map((line) => (
              <span key={line} className="block">
                {line.split(' ').map((word, idx) => (
                  <span key={`${word}-${idx}`} className="hero-word inline-block overflow-hidden align-top mr-[0.22em]">
                    <span className="inline-block">{word}</span>
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="text-base text-ink-soft max-w-lg leading-relaxed">
            {APP_NAME} mempertemukan yang butuh jasa dengan yang siap mengerjakan lewat lelang harga terendah.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link to="/register">
              <Button variant="primary" size="lg">
                Pasang pekerjaan
              </Button>
            </Link>
            <Link to="/jobs">
              <Button variant="secondary" size="lg">
                Lihat lelang yang dibuka
              </Button>
            </Link>
          </div>
        </div>

        {/* Right: Layered Collage (5 placeholders on desktop, 3 on mobile) + Hand-drawn SVG */}
        <div className="lg:col-span-6 relative">
          <svg
            viewBox="0 0 220 24"
            fill="none"
            className="w-44 h-5 text-brand-600 mb-3"
            aria-hidden="true"
          >
            <path
              d="M4 16C52 6 142 4 214 14"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <div className="grid grid-cols-3 gap-3 items-end">
            <div data-speed="0.8" className="col-span-1">
              <LandingImage assetId="H1" priority />
            </div>
            <div data-speed="1.3" className="col-span-1 translate-y-4">
              <LandingImage assetId="H2" priority />
            </div>
            <div data-speed="0.6" className="col-span-1">
              <LandingImage assetId="H3" priority />
            </div>
            <div data-speed="1.1" className="hidden lg:block col-span-1 translate-x-4">
              <LandingImage assetId="H4" />
            </div>
            <div data-speed="0.9" className="hidden lg:block col-span-1 translate-x-6 -translate-y-2">
              <LandingImage assetId="H5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
