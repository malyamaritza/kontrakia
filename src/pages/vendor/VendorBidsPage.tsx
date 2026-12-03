import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMyBids } from '@/features/bids/hooks';
import { PageHeader } from '@/components/shared/PageHeader';
import { RichRow } from '@/components/shared/RichRow';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { MoneyText } from '@/components/shared/MoneyText';
import { DateText } from '@/components/shared/DateText';
import { Tabs } from '@/components/ui/Tabs';
import { Button } from '@/components/ui/Button';
import { Pagination } from '@/components/ui/Pagination';
import { Skeleton } from '@/components/ui/Skeleton';
import { Badge } from '@/components/ui/Badge';
import { EmptyState, ErrorState } from '@/components/shared/StateComponents';
import { Search } from 'lucide-react';

const BID_TABS = [
  { id: 'all', label: 'Semua penawaran' },
  { id: 'leading', label: 'Memimpin' },
  { id: 'outbid', label: 'Terlampaui / digantikan' },
];

export function VendorBidsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, refetch } = useMyBids({ page, per_page: 10 });

  const allBids = data?.data || [];
  const meta = data?.meta;

  const isBidLeading = (b: (typeof allBids)[number]) =>
    b.job?.current_lowest_amount !== null &&
    b.job?.current_lowest_amount !== undefined &&
    b.amount === b.job.current_lowest_amount &&
    b.status === 'valid';

  const leadingBids = allBids.filter(isBidLeading);
  const outbidBids = allBids.filter((b) => !isBidLeading(b));

  const visibleBids =
    activeTab === 'leading'
      ? leadingBids
      : activeTab === 'outbid'
        ? outbidBids
        : allBids;

  return (
    <div className="space-y-6">
      <PageHeader
        module="bids"
        title="Penawaran saya"
        description="Pantau harga penawaran Anda dibandingkan penawaran terendah saat ini."
        action={
          <Link to="/jobs">
            <Button
              variant="primary"
              size="md"
              className="flex items-center gap-2 bg-accent border-transparent text-white hover:opacity-90"
            >
              <Search className="w-4 h-4" />
              <span>Cari pekerjaan</span>
            </Button>
          </Link>
        }
      />

      <Tabs
        activeId={activeTab}
        onChange={setActiveTab}
        items={BID_TABS.map((t) => ({
          id: t.id,
          label: t.label,
          count:
            t.id === 'all'
              ? meta?.total ?? allBids.length
              : t.id === 'leading'
                ? leadingBids.length
                : outbidBids.length,
        }))}
      />

      {isLoading ? (
        <div className="space-y-3" aria-busy="true" aria-label="Memuat penawaran">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 w-full rounded-card" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState
          title="Gagal memuat penawaran"
          description="Terjadi kendala saat mengambil riwayat penawaran Anda."
          action={{ label: 'Coba lagi', onClick: () => void refetch() }}
        />
      ) : visibleBids.length === 0 ? (
        <EmptyState
          title="Belum ada penawaran pada kategori ini"
          description="Jelajahi katalog pekerjaan untuk mengajukan penawaran harga terbaik Anda."
          action={{
            label: 'Cari pekerjaan',
            onClick: () => {
              window.location.href = '/jobs';
            },
          }}
        />
      ) : (
        <div className="space-y-3">
          {visibleBids.map((bid) => {
            const leading = isBidLeading(bid);
            const lowest = bid.job?.current_lowest_amount;
            const gap =
              lowest !== null && lowest !== undefined
                ? Math.max(0, bid.amount - lowest)
                : null;

            return (
              <RichRow
                key={bid.id}
                module="bids"
                title={bid.job?.title || `Pekerjaan #${bid.job_id}`}
                href={`/jobs/${bid.job_id}`}
                meta={
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span>
                      Nominal Anda{' '}
                      <strong className="font-display tabular-nums text-ink">
                        <MoneyText amount={bid.amount} />
                      </strong>
                    </span>
                    <span>
                      · Terendah{' '}
                      <strong className="font-display tabular-nums text-ink">
                        <MoneyText amount={lowest} fallback="-" />
                      </strong>
                    </span>
                    {!leading && gap !== null && gap > 0 && (
                      <span className="text-warning-fg font-medium">
                        · Selisih <MoneyText amount={gap} />
                      </span>
                    )}
                    <span>
                      · Diajukan <DateText value={bid.submitted_at} type="datetime" />
                    </span>
                  </div>
                }
                status={
                  leading ? (
                    <Badge tone="success" withDot>
                      Memimpin
                    </Badge>
                  ) : bid.status === 'superseded' ? (
                    <StatusBadge status={bid.status} domain="bid" />
                  ) : (
                    <Badge tone="warning" withDot>
                      Terlampaui
                    </Badge>
                  )
                }
                action={
                  <Link to={`/jobs/${bid.job_id}`}>
                    <Button
                      variant={leading ? 'secondary' : 'primary'}
                      size="sm"
                      className={
                        !leading
                          ? 'bg-accent border-transparent text-white hover:opacity-90'
                          : ''
                      }
                    >
                      {leading ? 'Pantau' : 'Tawar ulang'}
                    </Button>
                  </Link>
                }
              />
            );
          })}

          {meta && (
            <div className="pt-2">
              <Pagination
                currentPage={meta.current_page || 1}
                lastPage={meta.last_page || 1}
                onPageChange={setPage}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
