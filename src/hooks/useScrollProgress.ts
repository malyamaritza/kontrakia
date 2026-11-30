import { useEffect, useState, type RefObject } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function useScrollProgress(targetRef?: RefObject<HTMLElement | null>): number {
  const reducedMotion = useReducedMotion()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (reducedMotion) return undefined

    let rafId = 0
    const update = () => {
      if (targetRef?.current) {
        const rect = targetRef.current.getBoundingClientRect()
        const total = rect.height + window.innerHeight
        const raw = (window.innerHeight - rect.top) / Math.max(1, total)
        setProgress(Math.min(1, Math.max(0, raw)))
      } else {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight
        const raw = docHeight > 0 ? window.scrollY / docHeight : 0
        setProgress(Math.min(1, Math.max(0, raw)))
      }
      rafId = 0
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [targetRef, reducedMotion])

  return reducedMotion ? 1 : progress
}
