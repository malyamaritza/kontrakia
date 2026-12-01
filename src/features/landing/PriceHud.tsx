import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { formatRupiah } from '@/lib/format'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function PriceHud() {
  const reducedMotion = useReducedMotion()
  const [price, setPrice] = useState(1500000)
  const [stamped, setStamped] = useState(false)
  const hudRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion) return undefined

    const state = { v: 1500000 }
    const ctx = gsap.context(() => {
      gsap.to(state, {
        v: 1250000,
        ease: 'none',
        snap: { v: 5000 },
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          onUpdate: (self) => {
            setPrice(Math.round(state.v))
            setStamped(self.progress > 0.9)
          },
        },
      })
    }, hudRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <div
      ref={hudRef}
      className="fixed z-30 bottom-4 left-4 sm:bottom-6 sm:left-6 pointer-events-none select-none"
      aria-live="off"
    >
      <div className="rounded-card bg-signal text-ink px-3.5 py-2.5 shadow-float border border-ink/15 relative">
        <span className="text-[10px] font-semibold uppercase tracking-wider block opacity-75">
          Contoh: 50 nasi kotak
        </span>
        <div className="flex items-baseline gap-2">
          <span className="text-[11px] font-medium">Harga terendah</span>
          <strong className="font-display font-extrabold text-base sm:text-lg tabular-nums">
            {formatRupiah(reducedMotion ? 1250000 : price)}
          </strong>
        </div>
        {(stamped || reducedMotion) && (
          <span className="absolute -top-2.5 -right-2 rotate-[-6deg] bg-ink text-signal font-display font-extrabold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-chip border border-signal">
            Sepakat
          </span>
        )}
      </div>
    </div>
  )
}
