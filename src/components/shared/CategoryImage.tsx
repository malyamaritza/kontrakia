import { CategoryIcon } from '@/components/icons/CategoryIcons'

interface CategoryImageProps {
  categoryId: number
  name: string
  className?: string
}

const ACCENT_BG: Record<number, string> = {
  1: 'bg-mod-sand-bg',
  2: 'bg-mod-sand-bg',
  3: 'bg-mod-bay-bg',
  4: 'bg-mod-bay-bg',
  5: 'bg-mod-bay-bg',
  6: 'bg-mod-bay-bg',
  7: 'bg-mod-sand-bg',
  8: 'bg-mod-bay-bg',
  9: 'bg-mod-sand-bg',
}

export function CategoryImage({ categoryId, name, className = '' }: CategoryImageProps) {
  const bg = ACCENT_BG[categoryId] || 'bg-paper-sunken'

  return (
    <div
      className={`aspect-[4/3] w-full rounded-field ${bg} border border-line relative overflow-hidden flex items-center justify-center ${className}`}
      role="img"
      aria-label={`Ilustrasi kategori ${name}`}
    >
      {/* Bentuk geometris datar pengganti aset webp */}
      <div
        className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-brand-100/60"
        aria-hidden="true"
      />
      <div
        className="absolute left-3 top-3 w-8 h-2 rounded-full bg-signal/60"
        aria-hidden="true"
      />
      <CategoryIcon categoryId={categoryId} className="w-16 h-16 relative z-10" />
    </div>
  )
}
