import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContracts } from '@/features/contracts/hooks';
import { PageHeader } from '@/components/shared/PageHeader';
import { RichRow } from '@/components/shared/RichRow';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { MoneyText } from '@/components/shared/MoneyText';
import { DateText } from '@/components/shared/DateText';
import { Tabs } from '@/components/ui/Tabs';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState, ErrorState } from '@/components/shared/StateComponents';
import type { Role } from '@/types/api';

interface HistoryListPageProps {
  role: Role;
}

const TABS = [
  { id: 'all', label: 'Semua riwayat' },
  { id: 'closed', label: 'Selesai penuh' },
  { id: 'cancelled', label: 'Dibatalkan' },
];

export function HistoryListPage({ role }: HistoryListPageProps) {
  const [activeTab, setActiveTab] = useState('all');

  const { data, isLoading, isError, refetch } = useContracts({
    status: activeTab === 'all' ? 'closed,cancelled' : activeTab,
  });

  const counterpartLabel = role === 'requester' ? 'Vendor' : 'Pencari Jasa';
  const detailBasePath = role === 'requester' ? '/requester/contracts' : '/vendor/contracts';

  const contracts = data?.data || [];
  const meta = data?.meta;

  return (
    <div className="space-y-6">
      <PageHeader
        module="history"
        title={role === 'requester' ? 'Riwayat kerja sama' : 'Riwayat pekerjaan'}
        description="Daftar pekerjaan dan kontrak yang telah selesai tuntas atau dibatalkan."
      />

      <Tabs
        items={TABS.map((t) => ({
          id: t.id,
          label: t.label,
          count: activeTab === t.id && !isLoading ? (meta?.total ?? contracts.length) : undefined,
        }))}
        activeId={activeTab}
        onChange={(id) => setActiveTab(id)}
      />

      {isLoading ? (
        <div className="space-y-3" aria-busy="true" aria-label="Memuat riwayat">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 w-full rounded-card" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState
          title="Gagal memuat riwayat"
          action={{ label: 'Coba lagi', onClick: () => void refetch() }}
        />
      ) : contracts.length === 0 ? (
        <EmptyState
          title="Belum ada riwayat"
          description={
            activeTab === 'all'
              ? 'Belum ada kontrak yang telah selesai atau dibatalkan.'
              : `Tidak ada riwayat dengan status "${TABS.find((t) => t.id === activeTab)?.label}".`
          }
        />
      ) : (
        <div className="space-y-3">
          {contracts.map((contract) => {
            const counterpart = role === 'requester' ? contract.vendor : contract.requester;

            return (
              <RichRow
                key={contract.id}
                module="history"
                title={contract.job?.title || `Pekerjaan #${contract.job_id}`}
                href={`${detailBasePath}/${contract.id}`}
                extra={<span className="font-mono text-xs text-ink-soft">#{contract.id}</span>}
                meta={
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span>
                      {counterpartLabel}:{' '}
                      <span className="font-medium text-ink">
                        {counterpart?.display_name || 'Tidak diketahui'}
                      </span>
                    </span>
                    <span>
                      · Nilai{' '}
                      <strong className="font-display tabular-nums text-ink">
                        <MoneyText amount={contract.total_price} />
                      </strong>
                    </span>
                    <span>
                      · <DateText value={contract.updated_at || contract.created_at} type="date" />
                    </span>
                  </div>
                }
                status={<StatusBadge status={contract.status} domain="contract" />}
                action={
                  <Link to={`${detailBasePath}/${contract.id}`}>
                    <Button variant="secondary" size="sm">
                      Lihat kontrak
                    </Button>
                  </Link>
                }
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
