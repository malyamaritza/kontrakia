import { format, formatDistanceToNow, parseISO } from 'date-fns'
import { id } from 'date-fns/locale'

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`
}

export function estimateDp(total: number): { dp: number; final: number } {
  const dp = Math.floor(total / 2)
  const final = total - dp
  return { dp, final }
}

export function formatDate(dateString: string): string {
  try {
    const date = typeof dateString === 'string' && dateString.includes('T')
      ? parseISO(dateString)
      : new Date(dateString)
    return format(date, 'd MMM yyyy', { locale: id })
  } catch {
    return dateString
  }
}

export function formatDateTime(dateString: string): string {
  try {
    const date = parseISO(dateString)
    return format(date, 'd MMM yyyy, HH.mm', { locale: id })
  } catch {
    return dateString
  }
}

export function formatRelative(dateString: string): string {
  try {
    const date = parseISO(dateString)
    return formatDistanceToNow(date, { addSuffix: true, locale: id })
  } catch {
    return dateString
  }
}
