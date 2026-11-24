import React from 'react'
import { cn } from '@/lib/cn'

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  rounded?: 'chip' | 'field' | 'card' | 'full'
}

export function Skeleton({ className, rounded = 'field', ...props }: SkeletonProps) {
  const roundedClasses = {
    chip: 'rounded-chip',
    field: 'rounded-field',
    card: 'rounded-card',
    full: 'rounded-full',
  }[rounded]

  return (
    <div
      className={cn('animate-pulse bg-neutral-bg', roundedClasses, className)}
      {...props}
    />
  )
}
