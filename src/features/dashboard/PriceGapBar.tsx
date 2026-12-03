import { Link } from 'react-router-dom';
import { MoneyText } from '@/components/shared/MoneyText';
import { DateText } from '@/components/shared/DateText';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/shared/StateComponents';
import { Clock } from 'lucide-react';
import { formatRupiah } from '@/lib/format';
import { cn } from '@/lib/cn';

export interface LeadingBidSummary {
  bid_id: number;
  job_id: number;
  job_title: string;
  my_amount: number;
  current_lowest_amount: number | null;
  is_lowest: boolean;
  ends_at: string;
}

export interface PriceGapBarProps {
  bids: LeadingBidSummary[];
}

export function PriceGapBar({ bids }: PriceGapBarProps) {
  if (bids.length === 0) {
    return (
      <div className="rounded-card border border-line bg-surface p-6">
        <EmptyState
          title="Belum ada penawaran aktif"
          description="Jelajahi pekerjaan terbuka dan ajukan penawaran harga terbaik Anda."
          action={{
            label: 'Cari pekerjaan',
            onClick: () => {
              window.location.href = '/jobs';
            },
          }}
        />
      </div>
    );
  }

  return (
    <div className="rounded-card border border-line bg-surface divide-y divide-line">
      {bids.map((bid) => {
        const lowest = bid.current_lowest_amount ?? bid.my_amount;
        const gap = Math.max(0, bid.my_amount - lowest);
        const ratio =
          bid.is_lowest || bid.my_amount <= 0
            ? 100
            : Math.max(25, Math.min(95, Math.round((lowest / bid.my_amount) * 100)));

        return (
          <div
            key={bid.bid_id}
            className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex-1 min-w-0 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link
                  to={`/jobs/${bid.job_id}`}
                  className="font-sans text-sm font-semibold text-ink hover:text-accent-fg truncate"
                >
                  {bid.job_title}
                </Link>
                <span className="inline-flex items-center gap-1 text-xs text-ink-soft shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                  <DateText value={bid.ends_at} type="datetime" />
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-ink-soft">
                <span>
                  Tawaran Anda:{' '}
                  <strong className="font-display text-sm font-bold tabular-nums text-ink">
                    <MoneyText amount={bid.my_amount} />
                  </strong>
                </span>
                {!bid.is_lowest && bid.current_lowest_amount !== null && (
                  <span>
                    Terendah:{' '}
                    <strong className="font-display text-sm font-bold tabular-nums text-ink">
                      <MoneyText amount={bid.current_lowest_amount} />
                    </strong>
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <div className="h-2.5 w-full rounded-full bg-paper overflow-hidden">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all',
                      bid.is_lowest ? 'bg-success-fg' : 'bg-urgency-today-bg',
                    )}
                    style={{ width: `${ratio}%` }}
                  />
                </div>
                <p
                  className={cn(
                    'text-xs font-semibold',
                    bid.is_lowest ? 'text-success-fg' : 'text-warning-fg',
                  )}
                >
                  {bid.is_lowest
                    ? 'Anda memimpin harga terendah'
                    : `${formatRupiah(gap)} di atas harga terendah`}
                </p>
              </div>
            </div>

            <Link to={`/jobs/${bid.job_id}`} className="shrink-0">
              <Button
                variant={bid.is_lowest ? 'secondary' : 'primary'}
                size="sm"
                className={
                  !bid.is_lowest
                    ? 'bg-accent border-transparent text-white hover:opacity-90'
                    : ''
                }
              >
                {bid.is_lowest ? 'Pantau' : 'Tawar lagi'}
              </Button>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
