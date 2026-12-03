import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContracts } from '@/features/contracts/hooks';
import { PageHeader } from '@/components/shared/PageHeader';
import { RichRow } from '@/components/shared/RichRow';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { UrgencyChip } from '@/components/shared/UrgencyChip';
import { ImportanceMark } from '@/components/shared/ImportanceMark';
import { getUrgency } from '@/lib/priority';
import { MoneyText } from '@/components/shared/MoneyText';
import { DateText } from '@/components/shared/DateText';
import { Tabs } from '@/components/ui/Tabs';
import { Pagination } from '@/components/ui/Pagination';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState, ErrorState } from '@/components/shared/StateComponents';
import { Button } from '@/components/ui/Button';
import { getSchemeLabel } from '@/lib/payment';
import type { Role } from '@/types/api';

interface ContractsListPageProps {
  role: Role;
}

const TABS = [
  { id: 'all', label: 'Semua' },
  { id: 'awaiting_approval', label: 'Perlu persetujuan', statuses: ['awaiting_approval'] },
  {
    id: 'active',
    label: 'Sedang berjalan',
    statuses: ['active', 'in_progress', 'awaiting_acceptance', 'revision_requested'],
  },
  { id: 'completed', label: 'Menunggu pembayaran', statuses: ['completed'] },
  { id: 'closed', label: 'Selesai', statuses: ['closed'] },
  { id: 'cancelled', label: 'Dibatalkan', statuses: ['cancelled'] },
];

export function ContractsListPage({ role }: ContractsListPageProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [page, setPage] = useState(1);
  const [now] = useState(() => Date.now());

  const selectedTab = TABS.find((t) => t.id === activeTab);
  const statusFilter =
    selectedTab?.statuses && selectedTab.statuses.length > 0
      ? selectedTab.statuses.join(',')
      : undefined;

  const { data, isLoading, isError, refetch } = useContracts({
    status: statusFilter,
    page,
    per_page: 10,
  });

  const counterpartLabel = role === 'requester' ? 'Vendor' : 'Pencari Jasa';
  const detailBasePath = role === 'requester' ? '/requester/contracts' : '/vendor/contracts';
  const contracts = data?.data || [];
  const meta = data?.meta;

  return (
    <div className="space-y-6">
      <PageHeader
        module="contracts"
        title={role === 'requester' ? 'Kontrak & berjalan' : 'Kontrak saya'}
        description={
          role === 'requester'
            ? 'Kelola persetujuan kontrak, progres pengerjaan, dan status pembayaran jasa.'
            : 'Pantau kontrak kerja sama, progres pekerjaan, dan penerimaan pembayaran.'
        }
      />

      <Tabs
        items={TABS.map((t) => ({
          id: t.id,
          label: t.label,
          count: activeTab === t.id && !isLoading ? (meta?.total ?? contracts.length) : undefined,
        }))}
        activeId={activeTab}
        onChange={(id) => {
          setActiveTab(id);
          setPage(1);
        }}
      />

      {isLoading ? (
        <div className="space-y-3" aria-busy="true" aria-label="Memuat kontrak">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full rounded-card" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState
          title="Gagal memuat kontrak"
          description="Terjadi kesalahan saat memuat daftar kontrak dari server."
          action={{ label: 'Coba lagi', onClick: () => void refetch() }}
        />
      ) : contracts.length === 0 ? (
        <EmptyState
          title="Tidak ada kontrak"
          description={
            activeTab === 'all'
              ? 'Belum ada kontrak kerja sama yang tercatat untuk akun Anda.'
              : `Tidak ada kontrak pada tahap "${selectedTab?.label}".`
          }
        />
      ) : (
        <div className="space-y-3">
          {contracts.map((contract) => {
            const counterpart = role === 'requester' ? contract.vendor : contract.requester;
            const needsMyApproval =
              contract.status === 'awaiting_approval' &&
              (role === 'requester'
                ? !contract.requester_approved_at
                : !contract.vendor_approved_at);

            const urgency = !['closed', 'cancelled'].includes(contract.status)
              ? getUrgency(
                  {
                    id: String(contract.id),
                    kind: 'approve_contract',
                    title: contract.job?.title || '',
                    due_at: contract.deadline,
                    since: contract.created_at,
                    href: '',
                  },
                  now,
                )
              : null;

            return (
              <RichRow
                key={contract.id}
                module="contracts"
                emphasize={needsMyApproval}
                title={contract.job?.title || `Kontrak pekerjaan #${contract.job_id}`}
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
                      · Tenggat <DateText value={contract.deadline} type="date" />
                    </span>
                    <span>· {getSchemeLabel(contract)}</span>
                    {needsMyApproval && (
                      <ImportanceMark importance="commitment" className="ml-1" />
                    )}
                  </div>
                }
                status={<StatusBadge status={contract.status} domain="contract" />}
                urgency={urgency ? <UrgencyChip urgency={urgency} /> : undefined}
                action={
                  <Link to={`${detailBasePath}/${contract.id}`}>
                    <Button
                      variant={needsMyApproval ? 'primary' : 'secondary'}
                      size="sm"
                      className={
                        needsMyApproval
                          ? 'bg-accent border-transparent text-white hover:opacity-90'
                          : ''
                      }
                    >
                      {needsMyApproval ? 'Setujui kontrak' : 'Buka kontrak'}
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
