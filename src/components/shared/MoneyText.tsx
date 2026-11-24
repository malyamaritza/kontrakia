import React from 'react'
import { formatRupiah } from '@/lib/format'
import { cn } from '@/lib/cn'

export interface MoneyTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  amount: number | null | undefined
  fallback?: string
}

export function MoneyText({ amount, fallback = '-', className, ...props }: MoneyTextProps) {
  if (amount === null || amount === undefined) {
    return <span className={cn('text-ink-soft', className)} {...props}>{fallback}</span>
  }

  return (
    <span className={cn('font-mono tabular-nums font-semibold', className)} {...props}>
      {formatRupiah(amount)}
    </span>
  )
}
