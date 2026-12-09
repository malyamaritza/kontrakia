import { useState } from 'react'
import { useJobBids } from '@/features/bids/hooks'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { MoneyText } from '@/components/shared/MoneyText'
import { DateText } from '@/components/shared/DateText'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { EmptyState } from '@/components/shared/StateComponents'
import { AwardDialog } from '@/features/bids/AwardDialog'
import { ReasonDialog } from '@/components/shared/ReasonDialog'
import { useNoAwardJob } from '@/features/contracts/hooks'
import { toast } from 'sonner'
import type { Bid, JobStatus, PaymentScheme } from '@/types/api'
import { Trophy, Check, MessageSquare, AlertCircle, XCircle } from 'lucide-react'

interface BidListProps {
  jobId: number
  jobStatus: JobStatus
  paymentScheme?: PaymentScheme
}

export function BidList({ jobId, jobStatus, paymentScheme = 'dp_percentage' }: BidListProps) {
  const { data: bids = [], isLoading, isError, refetch } = useJobBids(jobId)
  const noAwardMutation = useNoAwardJob()

  const [selectedBidForAward, setSelectedBidForAward] = useState<Bid | null>(null)
  const [awardDialogOpen, setAwardDialogOpen] = useState(false)
  const [noAwardDialogOpen, setNoAwardDialogOpen] = useState(false)

  if (isLoading) {
    return (
      <Card className="p-6 space-y-4">
        <div className="h-6 w-48 bg-paper-sunken animate-pulse rounded" />
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-paper-sunken animate-pulse rounded-card" />
          ))}
        </div>
      </Card>
    )
  }

  if (isError) {
    return (
      <Card className="p-6 text-center space-y-3">
        <AlertCircle className="w-8 h-8 text-danger-fg mx-auto" />
        <p className="text-sm text-ink-soft">Gagal memuat daftar penawaran masuk.</p>
        <Button variant="secondary" size="sm" onClick={() => refetch()}>
          Coba Lagi
        </Button>
      </Card>
    )
  }

  const validBids = bids
    .filter((b) => b.status === 'valid')
    .sort((a, b) => a.amount - b.amount)

  const otherBids = bids
    .filter((b) => b.status !== 'valid')
    .sort((a, b) => new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime())

  const lowestBidAmount = validBids.length > 0 ? validBids[0].amount : null

  // Can choose winner if job is open or evaluating / closed and not yet contracted/cancelled
  const canAward = ['open', 'evaluating', 'closed'].includes(jobStatus)

  const handleOpenAward = (bid: Bid) => {
    setSelectedBidForAward(bid)
    setAwardDialogOpen(true)
  }

  const handleNoAward = async (reason: string) => {
    try {
      await noAwardMutation.mutateAsync({ jobId, reason })
      toast.success('Pekerjaan ditutup tanpa memilih pemenang.')
      setNoAwardDialogOpen(false)
      refetch()
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Gagal menutup pekerjaan tanpa pemenang.'
      toast.error(msg)
    }
  }

  return (
    <Card className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <h3 className="font-display font-bold text-lg text-ink">
            Evaluasi Penawaran Masuk
          </h3>
          <p className="text-xs text-ink-soft">
            Total {bids.length} penawaran diterima. Diurutkan dari harga terendah.
          </p>
        </div>

        {canAward && (
          <Button
            variant="ghost"
            size="sm"
            className="text-danger-fg hover:bg-danger-bg/20 flex items-center gap-1.5 self-start sm:self-auto"
            onClick={() => setNoAwardDialogOpen(true)}
          >
            <XCircle className="w-4 h-4" />
            <span>Tutup Tanpa Pemenang</span>
          </Button>
        )}
      </div>

      {validBids.length === 0 ? (
        <EmptyState
          title="Belum Ada Penawaran Valid"
          description="Belum ada vendor yang mengajukan penawaran lelang untuk pekerjaan ini."
        />
      ) : (
        <div className="space-y-4">
          {validBids.map((bid, index) => {
            const isLowest = index === 0
            return (
              <div
                key={bid.id}
                className={`p-4 rounded-card border transition-all ${
                  isLowest
                    ? 'border-brand-500 bg-brand-50/20 shadow-sm ring-1 ring-brand-500/20'
                    : 'border-line bg-paper hover:border-line-strong'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-display font-bold text-base text-ink">
                        {bid.vendor?.display_name || 'Vendor Terdaftar'}
                      </span>
                      <Badge tone="neutral">
                        {bid.vendor?.entity_type === 'business' ? 'Badan Usaha' : 'Perorangan'}
                      </Badge>
                      {bid.vendor?.location && (
                        <span className="text-xs text-ink-soft">
                          • {bid.vendor.location}
                        </span>
                      )}
                      {isLowest && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-2xs font-bold bg-brand-600 text-white shadow-xs">
                          <Trophy className="w-3 h-3" />
                          <span>Harga Terendah</span>
                        </span>
                      )}
                    </div>

                    {bid.message && (
                      <div className="flex items-start gap-2 text-xs text-ink-soft bg-paper-sunken p-2.5 rounded-field border border-line">
                        <MessageSquare className="w-3.5 h-3.5 shrink-0 mt-0.5 text-brand-600" />
                        <span className="italic leading-relaxed">{bid.message}</span>
                      </div>
                    )}

                    <div className="text-2xs text-ink-soft">
                      Diajukan pada <DateText value={bid.submitted_at} type="datetime" />
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-end justify-between sm:justify-start gap-2 sm:text-right shrink-0">
                    <div>
                      <span className="text-2xs text-ink-soft block">Nilai Penawaran</span>
                      <span
                        className={`font-mono font-bold text-lg ${
                          isLowest ? 'text-brand-700 font-extrabold' : 'text-ink'
                        }`}
                      >
                        <MoneyText amount={bid.amount} />
                      </span>
                    </div>

                    {canAward && (
                      <Button
                        variant={isLowest ? 'primary' : 'secondary'}
                        size="sm"
                        className="flex items-center gap-1.5"
                        onClick={() => handleOpenAward(bid)}
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Pilih Vendor</span>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Riwayat Penawaran yang Terlampaui (Superseded) */}
      {otherBids.length > 0 && (
        <div className="pt-4 border-t border-line space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-ink-soft">
            Riwayat Penawaran Lainnya ({otherBids.length})
          </h4>
          <div className="space-y-2 opacity-70">
            {otherBids.map((bid) => (
              <div
                key={bid.id}
                className="p-3 rounded-field bg-paper-sunken border border-line flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-ink">
                    {bid.vendor?.display_name || 'Vendor'}
                  </span>
                  <StatusBadge status={bid.status} domain="bid" />
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-ink-soft">
                    <MoneyText amount={bid.amount} />
                  </span>
                  <span className="text-2xs text-ink-soft">
                    <DateText value={bid.submitted_at} type="datetime" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Dialog Pemilihan Vendor */}
      <AwardDialog
        isOpen={awardDialogOpen}
        onClose={() => setAwardDialogOpen(false)}
        jobId={jobId}
        selectedBid={selectedBidForAward}
        lowestBidAmount={lowestBidAmount}
        jobPaymentScheme={paymentScheme}
      />

      {/* Dialog Tutup Tanpa Pemenang */}
      <ReasonDialog
        isOpen={noAwardDialogOpen}
        onClose={() => setNoAwardDialogOpen(false)}
        onSubmit={handleNoAward}
        title="Tutup Lelang Tanpa Pemenang"
        description="Pekerjaan akan ditutup permanen tanpa menentukan vendor pemenang. Masukkan pertimbangan/alasan Anda."
        label="Alasan Tidak Memilih Pemenang"
        placeholder="Tuliskan alasan penutupan lelang tanpa pemenang (minimal 10 karakter)..."
        submitLabel="Tutup Tanpa Pemenang"
      />
    </Card>
  )
}
