import { useEffect, useRef, useState } from 'react'

interface CountBadgeProps {
  count?: number
  className?: string
}

export function CountBadge({ count = 0, className = '' }: CountBadgeProps) {
  const prevCountRef = useRef(count)
  const [pulsing, setPulsing] = useState(false)

  useEffect(() => {
    if (count > prevCountRef.current) {
      setPulsing(true)
      const timer = setTimeout(() => setPulsing(false), 700)
      prevCountRef.current = count
      return () => clearTimeout(timer)
    }
    prevCountRef.current = count
    return undefined
  }, [count])

  if (count <= 0) return null

  const label = count > 99 ? '99+' : String(count)

  return (
    <span
      className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1.5 rounded-full bg-danger-fg text-white text-[10px] font-bold leading-none tabular-nums ${
        pulsing ? 'animate-ping motion-reduce:animate-none' : ''
      } ${className}`}
      aria-label={`${count} belum dibaca`}
    >
      {label}
    </span>
  )
}
