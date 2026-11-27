import { useEffect, useState } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function useCountUp(target: number, durationMs = 450): number {
  const reducedMotion = useReducedMotion()
  const [value, setValue] = useState(target)

  useEffect(() => {
    if (reducedMotion) return undefined

    let rafId = 0
    const startVal = value
    const startTime = performance.now()

    const step = (now: number) => {
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / durationMs)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(startVal + (target - startVal) * eased))
      if (t < 1) {
        rafId = window.requestAnimationFrame(step)
      }
    }

    rafId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, durationMs, reducedMotion])

  return reducedMotion ? target : value
}
