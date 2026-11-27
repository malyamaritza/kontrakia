import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { UrgencyChip } from '@/components/shared/UrgencyChip'
import { ImportanceMark } from '@/components/shared/ImportanceMark'
import {
  getUrgency,
  getImportance,
  sortActionItems,
  formatActionTime,
  type ActionItem,
  type ActionKind,
} from '@/lib/priority'
import { HelpCircle, CheckCircle2 } from 'lucide-react'

interface NeedsActionListProps {
  items: ActionItem[]
  now?: number
}

const ACTION_BUTTON_LABEL: Record<ActionKind, string> = {
  approve_contract: 'Setujui kontrak',
  evaluate_bids: 'Pilih vendor',
  accept_result: 'Periksa hasil',
  confirm_payment: 'Konfirmasi pembayaran',
  record_payment: 'Catat pembayaran',
  send_result: 'Kirim hasil',
  fix_revision: 'Perbaiki hasil',
  auction_closing: 'Lihat lelang',
  outbid: 'Tawar lagi',
}

export function NeedsActionList({ items, now }: NeedsActionListProps) {
  const [legendOpen, setLegendOpen] = useState(false)
  const [defaultNow] = useState(() => Date.now())
  const currentNow = now ?? defaultNow
  const sorted = sortActionItems(items, currentNow)

  return (
    <section className="space-y-3" aria-label="Perlu tindakan Anda">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h2 className="font-display font-bold text-lg text-ink">Perlu tindakan Anda</h2>
        <button
          type="button"
          onClick={() => setLegendOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft hover:text-ink transition-colors"
          aria-expanded={legendOpen}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Arti warna dan ikon</span>
        </button>
      </div>

      {legendOpen && (
        <Card className="p-4 bg-paper-sunken border border-line text-xs space-y-2">
          <p className="font-semibold text-ink">Panduan Prioritas</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-ink-soft">
            <div>
              <strong className="text-ink">Urgensi (kapan):</strong> Segera (&lt; 1 jam / ≥ 48 jam), Hari ini (&lt; 24 jam / ≥ 12 jam), Beberapa hari (≤ 7 hari), Santai (&gt; 7 hari).
            </div>
            <div>
              <strong className="text-ink">Kepentingan (dampak):</strong> Menyangkut uang &amp; Mengikat kerja sama diberi tepi tebal 2px.
            </div>
          </div>
        </Card>
      )}

      {sorted.length === 0 ? (
        <Card className="p-6 text-center text-xs text-ink-soft flex flex-col items-center gap-2">
          <CheckCircle2 className="w-6 h-6 text-brand-600" />
          <p>Tidak ada yang perlu Anda kerjakan sekarang.</p>
        </Card>
      ) : (
        <div className="space-y-2.5">
          {sorted.map((item) => {
            const urgency = getUrgency(item, currentNow)
            const importance = getImportance(item.kind)
            const isHighImportance = importance === 'money' || importance === 'commitment'
            const timeText = formatActionTime(item, currentNow)

            return (
              <Card
                key={item.id}
                className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isHighImportance ? 'border-2 border-ink/25' : 'border border-line'
                }`}
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <UrgencyChip urgency={urgency} />
                    <ImportanceMark importance={importance} />
                    {timeText && (
                      <span className="text-xs text-ink-soft">· {timeText}</span>
                    )}
                  </div>
                  <p className={`text-sm text-ink truncate ${isHighImportance ? 'font-semibold' : 'font-medium'}`}>
                    {item.title}
                  </p>
                  {item.counterpart_name && (
                    <p className="text-xs text-ink-soft">
                      Pihak lawan: {item.counterpart_name}
                    </p>
                  )}
                </div>

                <Link to={item.href} className="shrink-0">
                  <Button variant="primary" size="sm" className="w-full sm:w-auto">
                    {ACTION_BUTTON_LABEL[item.kind]}
                  </Button>
                </Link>
              </Card>
            )
          })}
        </div>
      )}
    </section>
  )
}
