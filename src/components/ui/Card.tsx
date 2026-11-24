import React from 'react'
import { cn } from '@/lib/cn'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  clickable?: boolean
}

export function Card({ className, clickable = false, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'bg-surface border border-line rounded-card p-5 md:p-6 transition-colors',
        clickable && 'hover:border-brand-600 focus-within:border-brand-600 cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
