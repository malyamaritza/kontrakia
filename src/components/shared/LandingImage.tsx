import { useState } from 'react'
import { LANDING_ASSETS } from '@/config/landingAssets'

interface LandingImageProps {
  assetId: keyof typeof LANDING_ASSETS
  className?: string
  priority?: boolean
}

const RATIO_CLASS: Record<string, string> = {
  '1/1': 'aspect-square',
  '4/3': 'aspect-[4/3]',
  '4/5': 'aspect-[4/5]',
  '16/9': 'aspect-video',
}

export function LandingImage({ assetId, className = '', priority = false }: LandingImageProps) {
  const spec = LANDING_ASSETS[assetId]
  const [failed, setFailed] = useState(false)

  if (!spec) return null

  const ratioCls = RATIO_CLASS[spec.ratio] || 'aspect-[4/3]'

  if (failed) {
    return (
      <div
        className={`${ratioCls} w-full rounded-field bg-paper-sunken border border-dashed border-ink/25 flex flex-col items-center justify-center p-3 text-center select-none ${className}`}
        role="img"
        aria-label={spec.alt}
      >
        <span className="font-mono text-xs font-bold text-ink">{spec.id}</span>
        <span className="font-mono text-[11px] text-ink-soft mt-0.5">{spec.sizeLabel}</span>
      </div>
    )
  }

  return (
    <div className={`${ratioCls} w-full overflow-hidden rounded-field bg-paper-sunken ${className}`}>
      <img
        src={spec.path}
        alt={spec.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  )
}
