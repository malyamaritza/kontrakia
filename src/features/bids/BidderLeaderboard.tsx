import { Link } from 'react-router-dom'
import { useBidders } from '@/features/bids/hooks'
import { useMe } from '@/features/auth/hooks'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { MoneyText } from '@/components/shared/MoneyText'
import { DateText } from '@/components/shared/DateText'
import { ErrorState } from '@/components/shared/StateComponents'
import { formatRupiah } from '@/lib/format'
import type { Job } from '@/types/api'
import { Trophy, Users, LogIn, Award } from 'lucide-react'

interface BidderLeaderboardProps {
  job: Job
}

export function BidderLeaderboard({ job }: BidderLeaderboardProps) {
  const { data: user } = useMe()

  const isVendor = user?.role === 'vendor'
  const isOwner = user?.role === 'requester' && user.id === job.requester_id
  const canViewLeaderboard = (isVendor || isOwner) && job.status !== 'draft'

  const {
    data: bidders,
    isLoading,
    isError,
    refetch,
  } = useBidders(job.id, job.status === 'open', canViewLeaderboard)

  // Tamu (belum login)
  if (!user) {
    const count = job.bids_count ?? 0
    return (
      <Card className="p-5 space-y-3 bg-surface border border-line" aria-label="Ringkasan Penawar">
        <div className="flex items-center gap-2 text-ink">
          <Users className="w-4 h-4 text-brand-600 shrink-0" />
          <h3 className="font-display font-bold text-sm">Papan Penawar</h3>
        </div>
        <p className="text-xs text-ink-soft leading-relaxed">
          {count > 0
            ? `${count} penawar sudah masuk. Masuk sebagai Vendor untuk melihat daftarnya.`
            : 'Belum ada penawar. Masuk sebagai Vendor untuk mengajukan penawaran.'}
        </p>
        <Link to="/login" className="block">
          <Button variant="secondary" size="sm" className="w-full flex items-center justify-center gap-1.5">
            <LogIn className="w-3.5 h-3.5" />
            <span>Masuk sebagai Vendor</span>
          </Button>
        </Link>
      </Card>
    )
  }

  // Pencari Jasa bukan pemilik tidak melihat papan penawar
  if (!canViewLeaderboard) {
    return null
  }

  const lowestAmount = bidders && bidders.length > 0 ? bidders[0].amount : null

  return (
    <Card
      className="p-5 space-y-4 bg-surface border border-line"
      aria-label="Papan Penawar"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-brand-600 shrink-0" />
          <h3 className="font-display font-bold text-sm text-ink">Papan Penawar</h3>
        </div>
        {bidders && bidders.length > 0 && (
          <span className="text-xs font-medium text-ink-soft">
            {bidders.length} vendor
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-2.5" aria-busy="true" aria-label="Memuat papan penawar">
          <div className="h-14 bg-paper-sunken animate-pulse rounded-field" />
          <div className="h-14 bg-paper-sunken animate-pulse rounded-field" />
          <div className="h-14 bg-paper-sunken animate-pulse rounded-field" />
        </div>
      ) : isError ? (
        <ErrorState
          title="Gagal Memuat"
          description="Gagal memuat papan penawar."
          action={{ label: 'Coba Lagi', onClick: () => refetch() }}
        />
      ) : !bidders || bidders.length === 0 ? (
        <p className="text-xs text-ink-soft py-3 text-center">
          Belum ada penawar. Jadilah yang pertama.
        </p>
      ) : (
        <ul
          className="space-y-2.5"
          aria-label="Daftar penawar urut harga terendah"
        >
          {bidders.map((b) => {
            const diff = lowestAmount !== null ? b.amount - lowestAmount : 0
            return (
              <li
                key={`${b.rank}-${b.vendor.display_name}`}
                className={`p-3 rounded-field border transition-transform duration-200 motion-reduce:transition-none ${
                  b.is_me
                    ? 'bg-brand-50/70 border-brand-300'
                    : 'bg-paper border-line'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-mono font-bold shrink-0 ${
                        b.rank === 1
                          ? 'bg-signal-accent text-ink'
                          : 'bg-paper-sunken text-ink-soft border border-line'
                      }`}
                    >
                      {b.rank}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-semibold text-xs text-ink truncate">
                          {b.vendor.display_name}
                        </span>
                        <Badge tone="neutral" className="text-[10px] px-1.5 py-0">
                          {b.vendor.entity_type === 'business' ? 'Badan Usaha' : 'Perorangan'}
                        </Badge>
                        {b.is_me && (
                          <Badge tone="info" className="text-[10px] px-1.5 py-0">
                            Anda
                          </Badge>
                        )}
                        {b.is_winner && (
                          <Badge tone="success" className="text-[10px] px-1.5 py-0 inline-flex items-center gap-0.5">
                            <Award className="w-2.5 h-2.5" />
                            Terpilih
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 mt-1 text-[11px] text-ink-soft">
                        <DateText value={b.submitted_at} type="relative" />
                        {b.is_me && (
                          <span className="font-medium text-brand-700">
                            · {b.rank === 1 ? 'Anda memimpin' : `${formatRupiah(diff)} di atas terendah`}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono font-bold text-xs text-ink tabular-nums">
                      <MoneyText amount={b.amount} />
                    </span>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
