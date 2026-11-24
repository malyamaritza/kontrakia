import React from 'react'
import { formatDate, formatDateTime, formatRelative } from '@/lib/format'
import { cn } from '@/lib/cn'

export interface DateTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: string | null | undefined
  type?: 'date' | 'datetime' | 'relative'
  fallback?: string
}

export function DateText({
  value,
  type = 'date',
  fallback = '-',
  className,
  ...props
}: DateTextProps) {
  if (!value) {
    return <span className={cn('text-ink-soft', className)} {...props}>{fallback}</span>
  }

  let text: string
  if (type === 'datetime') {
    text = formatDateTime(value)
  } else if (type === 'relative') {
    text = formatRelative(value)
  } else {
    text = formatDate(value)
  }

  return (
    <span className={cn('text-ink', className)} {...props}>
      {text}
    </span>
  )
}
