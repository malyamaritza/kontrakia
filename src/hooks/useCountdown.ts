import { useState, useEffect } from 'react'
import { getServerNow } from '@/lib/serverTime'

export interface CountdownResult {
  formatted: string
  isExpired: boolean
  remainingMs: number
  tone: 'brand' | 'warning' | 'danger' | 'neutral'
}

export function useCountdown(
  targetIsoString: string | null | undefined,
  expiredText = 'Lelang ditutup'
): CountdownResult {
  const [now, setNow] = useState<number>(() => getServerNow().getTime())

  useEffect(() => {
    if (!targetIsoString) return
    const interval = setInterval(() => {
      setNow(getServerNow().getTime())
    }, 1000)
    return () => clearInterval(interval)
  }, [targetIsoString])

  if (!targetIsoString) {
    return {
      formatted: '-',
      isExpired: true,
      remainingMs: 0,
      tone: 'neutral',
    }
  }

  const target = Date.parse(targetIsoString)
  const diff = target - now

  if (diff <= 0) {
    return {
      formatted: expiredText,
      isExpired: true,
      remainingMs: 0,
      tone: 'neutral',
    }
  }

  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  const hh = String(hours).padStart(2, '0')
  const mm = String(minutes).padStart(2, '0')
  const ss = String(seconds).padStart(2, '0')

  const formatted = days > 0 ? `${days} hari ${hh}:${mm}:${ss}` : `${hh}:${mm}:${ss}`
  let tone: 'brand' | 'warning' | 'danger' | 'neutral' = 'brand'

  if (totalSeconds < 600) {
    tone = 'danger'
  } else if (totalSeconds < 3600) {
    tone = 'warning'
  }

  return {
    formatted,
    isExpired: false,
    remainingMs: diff,
    tone,
  }
}
