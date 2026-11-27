import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LandingSection } from '@/components/shared/LandingSection'
import { CategoryIcon } from '@/components/icons/CategoryIcons'
import { CategoryImage } from '@/components/shared/CategoryImage'
import { Button } from '@/components/ui/Button'
import { useInView } from '@/hooks/useInView'
import { formatRupiah } from '@/lib/format'
import type { Category } from '@/types/api'

interface CategoryBentoProps {
  categories: Category[]
}

export function CategoryBento({ categories }: CategoryBentoProps) {
  const { ref, inView } = useInView(0.1)
  const [activeId, setActiveId] = useState<number | null>(null)

  const featured = categories[0]
  const rest = categories.slice(1)

  return (
    <LandingSection id="kategori" className="max-w-[1200px] mx-auto px-5 md:px-8">
      <div ref={ref} className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-ink">
              Kategori Jasa Pilihan
            </h2>
            <p className="text-sm text-ink-soft mt-1">
              Jelajahi pekerjaan berdasarkan kategori spesialisasi.
            </p>
          </div>
          <Link to="/jobs">
            <Button variant="secondary" size="sm">
              Semua Kategori
            </Button>
          </Link>
        </div>

        {/* Bento Grid (desktop) / Horizontal scroll (mobile 360px) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featured && (
            <Link
              to={`/jobs?category_id=${featured.id}`}
              onMouseEnter={() => setActiveId(featured.id)}
              onMouseLeave={() => setActiveId(null)}
              className={`sm:col-span-2 lg:row-span-2 rounded-card bg-surface border p-5 flex flex-col justify-between gap-4 transition-all duration-500 motion-reduce:transition-none ${
                activeId === featured.id ? 'border-brand-600' : 'border-line hover:border-ink/25'
              } ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <CategoryImage categoryId={featured.id} name={featured.name} />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <CategoryIcon categoryId={featured.id} className="w-6 h-6" />
                  <h3 className="font-display font-bold text-lg text-ink">{featured.name}</h3>
                </div>
                <p className="text-xs text-ink-soft">
                  {featured.description || 'Katering rapat, konsumsi acara, nasi kotak'}
                </p>
                {typeof featured.open_jobs_count === 'number' && (
                  <p className="text-xs font-semibold text-brand-700 pt-1">
                    {featured.open_jobs_count} pekerjaan dibuka
                    {featured.lowest_current_amount ? ` · mulai ${formatRupiah(featured.lowest_current_amount)}` : ''}
                  </p>
                )}
              </div>
            </Link>
          )}

          {rest.map((cat, idx) => (
            <Link
              key={cat.id}
              to={`/jobs?category_id=${cat.id}`}
              onMouseEnter={() => setActiveId(cat.id)}
              onMouseLeave={() => setActiveId(null)}
              style={{ transitionDelay: `${Math.min(idx * 50, 300)}ms` }}
              className={`rounded-card bg-surface border p-4 flex items-start gap-3 transition-all duration-500 motion-reduce:transition-none ${
                activeId === cat.id ? 'border-brand-600' : 'border-line hover:border-ink/25'
              } ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <div className="w-11 h-11 rounded-field bg-paper border border-line flex items-center justify-center shrink-0">
                <CategoryIcon categoryId={cat.id} className="w-7 h-7" />
              </div>
              <div className="min-w-0">
                <h4 className="font-display font-bold text-sm text-ink truncate">{cat.name}</h4>
                <p className="text-xs text-ink-soft line-clamp-2 mt-0.5">
                  {cat.description || 'Pekerjaan harian'}
                </p>
                {typeof cat.open_jobs_count === 'number' && (
                  <p className="text-[11px] font-semibold text-brand-700 mt-1">
                    {cat.open_jobs_count} dibuka
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </LandingSection>
  )
}
