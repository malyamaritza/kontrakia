import { cn } from '@/lib/cn'
import { formatRupiah } from '@/lib/format'
import { Countdown } from '@/components/shared/Countdown'

export interface PriceTagProps {
  amount: number | null | undefined
  bidsCount?: number
  budgetMax?: number | null
  endsAt?: string | null
  variant?: 'full' | 'compact'
  className?: string
}

export function PriceTag({
  amount,
  bidsCount = 0,
  budgetMax,
  endsAt,
  variant = 'full',
  className,
}: PriceTagProps) {
  const hasBid = amount !== null && amount !== undefined && amount > 0

  if (variant === 'compact') {
    return (
      <div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-chip border border-signal bg-signal-soft/40', className)}>
        <span className="text-xs font-semibold text-ink-soft">Terendah:</span>
        <span className="text-sm font-bold font-mono text-ink tabular-nums">
          {hasBid ? formatRupiah(amount) : budgetMax ? formatRupiah(budgetMax) : '-'}
        </span>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'relative bg-signal text-ink rounded-card p-6 border border-amber-300 shadow-sm flex flex-col justify-between overflow-hidden',
        className
      )}
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-ink/75">
          {hasBid ? 'Harga terendah saat ini' : 'Belum ada penawaran'}
        </p>
        <div className="text-3xl md:text-4xl font-display font-extrabold tabular-nums tracking-tight mt-1 text-ink">
          {hasBid ? (
            formatRupiah(amount)
          ) : budgetMax ? (
            <span className="text-2xl md:text-3xl font-semibold">Maks {formatRupiah(budgetMax)}</span>
          ) : (
            <span className="text-xl font-medium">Jadilah penawar pertama</span>
          )}
        </div>
        {hasBid && (
          <p className="text-xs font-medium text-ink/80 mt-1">
            dari <span className="font-bold">{bidsCount}</span> penawaran
          </p>
        )}
      </div>

      <div className="relative my-4 border-t border-dashed border-ink/30" />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        {endsAt && <Countdown endsAt={endsAt} className="bg-white/80" />}
        {budgetMax && (
          <span className="font-medium text-ink/80">
            Batas atas: <span className="font-bold">{formatRupiah(budgetMax)}</span>
          </span>
        )}
      </div>
    </div>
  )
}
