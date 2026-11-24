import { useState, useEffect } from 'react'
import { getServerNow } from '@/lib/serverTime'

export interface CountdownResult {
  formatted: string
  isExpired: boolean
  remainingMs: number
  tone: 'brand' | 'warning' | 'danger' | 'neutral'
}

export function useCountdown(targetIsoString: string | null | undefined): CountdownResult {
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
      formatted: 'Lelang ditutup',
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

  let formatted: string
  let tone: 'brand' | 'warning' | 'danger' | 'neutral' = 'brand'

  if (totalSeconds < 600) {
    // < 10 mins
    tone = 'danger'
    formatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  } else if (totalSeconds < 3600) {
    // < 1 hour
    tone = 'warning'
    formatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  } else if (days > 0) {
    formatted = `${days} hari ${hours} jam`
  } else {
    formatted = `${hours} jam ${minutes} mnt`
  }

  return {
    formatted,
    isExpired: false,
    remainingMs: diff,
    tone,
  }
}
