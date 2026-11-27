import { APP_NAME } from '@/config/constants'

export interface LogoProps {
  variant?: 'mark' | 'full'
  tone?: 'default' | 'inverse'
  className?: string
}

export function Logo({
  variant = 'full',
  tone = 'default',
  className = '',
}: LogoProps) {
  const colorClass = tone === 'inverse' ? 'text-white' : 'text-brand-600'

  if (variant === 'mark') {
    return (
      <span
        className={`inline-flex items-center justify-center font-display font-extrabold tracking-tight select-none ${colorClass} ${className}`}
        aria-label={APP_NAME}
      >
        K
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center font-display font-extrabold tracking-tight select-none ${colorClass} ${className}`}
    >
      {APP_NAME}
    </span>
  )
}
