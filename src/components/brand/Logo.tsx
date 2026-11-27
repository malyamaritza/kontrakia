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
  const isInverse = tone === 'inverse'
  const stemColor = isInverse ? '#FFFFFF' : '#10241A'
  const armColor = isInverse ? '#FFFFFF' : '#1F7A4D'
  const textColor = isInverse ? 'text-white' : 'text-ink'

  const markSvg = (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="h-7 w-7 shrink-0"
      aria-hidden={variant === 'full'}
      role={variant === 'mark' ? 'img' : undefined}
      aria-label={variant === 'mark' ? APP_NAME : undefined}
    >
      <rect x="12" y="10" width="11" height="44" rx="4" fill={stemColor} />
      <path d="M27 32L44 12H52L36 30.5L52 46H42L27 32Z" fill={armColor} />
      <rect x="42" y="48" width="10" height="6" rx="3" fill="#F2C14E" />
    </svg>
  )

  if (variant === 'mark') {
    return (
      <span className={`inline-flex items-center justify-center select-none ${className}`}>
        {markSvg}
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center gap-2 font-display font-bold tracking-tight select-none ${textColor} ${className}`}
    >
      {markSvg}
      <span>{APP_NAME}</span>
    </span>
  )
}
