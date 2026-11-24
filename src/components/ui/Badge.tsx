import React from 'react'
import { cn } from '@/lib/cn'

export type BadgeTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'brand'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
  withDot?: boolean
}

export function Badge({
  className,
  tone = 'neutral',
  withDot = false,
  children,
  ...props
}: BadgeProps) {
  const toneClasses: Record<BadgeTone, string> = {
    success: 'bg-success-bg text-success-fg',
    warning: 'bg-warning-bg text-warning-fg',
    danger: 'bg-danger-bg text-danger-fg',
    info: 'bg-info-bg text-info-fg',
    neutral: 'bg-neutral-bg text-neutral-fg',
    brand: 'bg-brand-50 text-brand-700',
  }

  const dotClasses: Record<BadgeTone, string> = {
    success: 'bg-emerald-600',
    warning: 'bg-amber-600',
    danger: 'bg-rose-600',
    info: 'bg-blue-600',
    neutral: 'bg-gray-500',
    brand: 'bg-brand-600',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold select-none',
        toneClasses[tone],
        className
      )}
      {...props}
    >
      {withDot && <span className={cn('h-1.5 w-1.5 rounded-full shrink-0', dotClasses[tone])} />}
      {children}
    </span>
  )
}
