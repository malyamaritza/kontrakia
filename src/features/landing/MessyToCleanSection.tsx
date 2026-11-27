import { useRef, useState } from 'react'
import { LandingSection } from '@/components/shared/LandingSection'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface PainRow {
  id: string
  messy: string
  clean: string
}

const PAIN_ROWS: PainRow[] = [
  {
    id: 'price',
    messy: '"Kak, harga pastinya berapa ya? Kok beda sama yang kemarin?"',
    clean: 'Harga penawaran terbuka dan urut dari yang termurah.',
  },
  {
    id: 'scope',
    messy: '"Maaf, kemarin di chat bilangnya cuma 30 pcs, bukan 50..."',
    clean: 'Ruang lingkup, jumlah, dan tenggat terkunci di kontrak.',
  },
  {
    id: 'payment',
    messy: '"Ini DP-nya sudah ditransfer atau belum ya? Buktinya tenggelam."',
    clean: 'Tahap DP & pelunasan tercatat rapi beserta bukti transfer.',
  },
]

export function MessyToCleanSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const progress = useScrollProgress(containerRef)
  const reducedMotion = useReducedMotion()
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const t = reducedMotion ? 1 : Math.min(1, Math.max(0, (progress - 0.15) * 2))

  return (
    <LandingSection className="max-w-[1200px] mx-auto px-5 md:px-8">
      <div ref={containerRef} className="space-y-8">
        <div className="max-w-xl">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-ink">
            Pernah begini?
          </h2>
          <p className="text-sm text-ink-soft mt-2">
            Obrolan chat yang berantakan berubah menjadi kesepakatan yang tertata rapi.
          </p>
        </div>

        <div className="rounded-card bg-surface border border-line overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-line bg-paper-sunken px-5 py-3 text-xs font-bold text-ink-soft">
            <span>Cara lama (chat tercecer)</span>
            <span className="hidden md:inline text-brand-700">Lewat Kontrakia</span>
          </div>

          <div className="divide-y divide-line">
            {PAIN_ROWS.map((row, idx) => {
              const tilt = (1 - t) * (idx % 2 === 0 ? -2.5 : 2.5)
              const shiftX = (1 - t) * (idx % 2 === 0 ? -10 : 10)
              const isHighlighted = hoveredId === row.id

              return (
                <div
                  key={row.id}
                  onMouseEnter={() => setHoveredId(row.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setHoveredId(isHighlighted ? null : row.id)}
                  className={`grid grid-cols-1 md:grid-cols-2 gap-4 p-5 transition-colors ${
                    isHighlighted ? 'bg-brand-50/40' : 'bg-surface'
                  }`}
                >
                  <div>
                    <div
                      className="inline-block rounded-card bg-paper border border-line px-3.5 py-2.5 text-xs text-ink-soft transition-transform duration-300 motion-reduce:transition-none"
                      style={{
                        transform: `translateX(${shiftX}px) rotate(${tilt}deg)`,
                      }}
                    >
                      {row.messy}
                    </div>
                  </div>
                  <div className="flex items-center text-sm font-medium text-ink">
                    {row.clean}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </LandingSection>
  )
}
