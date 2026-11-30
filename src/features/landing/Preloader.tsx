import { useEffect, useState } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

let hasShownPreloader = false

export function Preloader() {
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(() => !reducedMotion && !hasShownPreloader)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!visible) return undefined
    hasShownPreloader = true

    const start = performance.now()
    const duration = 900
    let rafId = 0

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setCount(Math.round(t * 100))
      if (t < 1) {
        rafId = window.requestAnimationFrame(step)
      } else {
        setTimeout(() => setVisible(false), 180)
      }
    }

    rafId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafId)
  }, [visible])

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-ink text-paper flex flex-col items-center justify-center gap-4"
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12">
        <rect x="12" y="10" width="11" height="44" rx="4" fill="#FFFFFF" />
        <path d="M27 32L44 12H52L36 30.5L52 46H42L27 32Z" fill="#1F7A4D" />
        <rect x="42" y="48" width="10" height="6" rx="3" fill="#F2C14E" />
      </svg>
      <span className="font-mono text-xs font-bold tracking-widest tabular-nums text-paper/80">
        {count}%
      </span>
    </div>
  )
}
