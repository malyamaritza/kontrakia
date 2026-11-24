import { DateText } from '@/components/shared/DateText'
import { FileLink } from '@/components/shared/FileLink'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import type { WorkUpdate } from '@/types/api'
import { Clock, CheckCircle2, AlertTriangle } from 'lucide-react'

interface WorkUpdateTimelineProps {
  updates: WorkUpdate[]
}

export function WorkUpdateTimeline({ updates }: WorkUpdateTimelineProps) {
  if (updates.length === 0) {
    return (
      <div className="p-6 rounded-card bg-paper-sunken border border-line text-center space-y-1">
        <p className="font-semibold text-sm text-ink">Belum Ada Pembaruan Pekerjaan</p>
        <p className="text-xs text-ink-soft">
          Catatan perkembangan, lampiran pengerjaan, atau permintaan perbaikan akan tampil di sini.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {updates.map((update, idx) => {
        const isProgress = update.update_type === 'progress'
        const isCompletion = update.update_type === 'completion'
        const isRevision = update.update_type === 'revision_request'

        const authorName =
          update.created_by?.display_name ||
          (update.user?.role === 'vendor' ? 'Vendor Pelaksana' : 'Pencari Jasa')
        const authorRole = update.created_by?.role || update.user?.role || 'vendor'

        return (
          <Card
            key={update.id || idx}
            className={`p-5 transition-all border ${
              isCompletion
                ? 'border-emerald-200 bg-emerald-50/20'
                : isRevision
                ? 'border-amber-200 bg-amber-50/30'
                : 'border-line bg-paper'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line/60 pb-3">
              <div className="flex items-center gap-2 flex-wrap">
                {isCompletion && (
                  <Badge tone="success" className="flex items-center gap-1 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Penyerahan Hasil Akhir</span>
                  </Badge>
                )}
                {isProgress && (
                  <Badge tone="brand" className="flex items-center gap-1 font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Pembaruan Progres</span>
                  </Badge>
                )}
                {isRevision && (
                  <Badge tone="warning" className="flex items-center gap-1 font-bold">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Permintaan Perbaikan</span>
                  </Badge>
                )}

                <span className="text-xs font-semibold text-ink">
                  {authorName}{' '}
                  <span className="font-normal text-ink-soft text-2xs">
                    ({authorRole === 'requester' ? 'Pencari Jasa' : 'Vendor'})
                  </span>
                </span>
              </div>

              <div className="text-2xs text-ink-soft">
                <DateText value={update.created_at} type="datetime" />
              </div>
            </div>

            <div className="pt-3 space-y-3">
              <p className="text-sm text-ink whitespace-pre-line leading-relaxed">
                {update.description || update.message}
              </p>

              {update.attachment_url && (
                <div className="pt-1">
                  <span className="text-2xs font-bold uppercase tracking-wider text-ink-soft block mb-1">
                    Lampiran Berkas:
                  </span>
                  <FileLink
                    url={update.attachment_url}
                    label="Lihat Lampiran Pekerjaan"
                    className="text-xs"
                  />
                </div>
              )}
            </div>
          </Card>
        )
      })}
    </div>
  )
}
