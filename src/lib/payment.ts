import { MIN_DP_PERCENT, MAX_DP_PERCENT } from '@/config/constants'
import type { PaymentScheme, PaymentStage } from '@/types/api'

export interface DpAmounts {
  dpAmount: number
  finalAmount: number
}

/**
 * Menghitung nominal DP dan pelunasan (integer Rupiah).
 * dp_amount = floor(total * percent / 100)
 * final_amount = total - dp_amount
 */
export function calcDpAmounts(total: number, percent: number): DpAmounts {
  const dpAmount = Math.floor((total * percent) / 100)
  const finalAmount = total - dpAmount
  return { dpAmount, finalAmount }
}

/**
 * Validasi persentase DP: bilangan bulat antara MIN_DP_PERCENT (10) dan MAX_DP_PERCENT (90).
 */
export function isValidDpPercent(percent: unknown): boolean {
  if (percent === null || percent === undefined || percent === '') {
    return false
  }
  const num = Number(percent)
  if (!Number.isInteger(num)) {
    return false
  }
  return num >= MIN_DP_PERCENT && num <= MAX_DP_PERCENT
}

interface ContractLike {
  payment_scheme?: PaymentScheme | null
  dp_percent?: number | null
}

/**
 * Mengembalikan label skema pembayaran secara dinamis.
 * Contoh: "Pelunasan 100% setelah selesai" atau "DP 30% + Pelunasan 70%"
 */
export function getSchemeLabel(
  contractOrScheme?: ContractLike | PaymentScheme | null,
  dpPercent?: number | null
): string {
  if (!contractOrScheme) {
    return '-'
  }

  const scheme: PaymentScheme | undefined =
    typeof contractOrScheme === 'string'
      ? contractOrScheme
      : contractOrScheme.payment_scheme ?? undefined

  const percent: number | null =
    typeof contractOrScheme === 'object' && contractOrScheme !== null
      ? contractOrScheme.dp_percent ?? dpPercent ?? null
      : dpPercent ?? null

  if (scheme === 'full_after_completion') {
    return 'Pelunasan 100% setelah selesai'
  }

  if (scheme === 'dp_percentage' || (scheme as string) === 'dp_50_50') {
    if (percent && percent > 0 && percent < 100) {
      return `DP ${percent}% + Pelunasan ${100 - percent}%`
    }
    return 'Uang Muka (DP) + Pelunasan'
  }

  return 'Skema Pembayaran'
}

/**
 * Mengembalikan label tahap pembayaran secara dinamis.
 * stage 'full' -> "Pelunasan 100%"
 * stage 'dp' -> "DP 30%" atau "Uang Muka (DP)"
 * stage 'final' -> "Pelunasan 70%" atau "Pelunasan"
 */
export function getStageLabel(
  stage: PaymentStage,
  contractOrPercent?: ContractLike | number | null
): string {
  if (stage === 'full') {
    return 'Pelunasan 100%'
  }

  let percent: number | null = null
  if (typeof contractOrPercent === 'number') {
    percent = contractOrPercent
  } else if (contractOrPercent && typeof contractOrPercent === 'object') {
    percent = contractOrPercent.dp_percent ?? null
  }

  if (stage === 'dp') {
    if (percent && percent > 0 && percent < 100) {
      return `DP ${percent}%`
    }
    return 'Uang Muka (DP)'
  }

  if (stage === 'final') {
    if (percent && percent > 0 && percent < 100) {
      return `Pelunasan ${100 - percent}%`
    }
    return 'Pelunasan'
  }

  return stage
}
