import { Link } from 'react-router-dom';
import { useMe } from '@/features/auth/hooks';
import { useRequesterDashboard } from '@/features/dashboard/hooks';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState, ErrorState } from '@/components/shared/StateComponents';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { ModuleTile } from '@/components/shared/ModuleTile';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { MoneyText } from '@/components/shared/MoneyText';
import { DateText } from '@/components/shared/DateText';
import { NeedsActionList } from '@/features/dashboard/NeedsActionList';
import { PipelineRail } from '@/features/dashboard/PipelineRail';
import { PlusCircle, Clock } from 'lucide-react';

export function RequesterDashboardPage() {
  const { data: user } = useMe();
  const { data: dashboard, isLoading, isError, refetch } = useRequesterDashboard();

  if (isLoading) {
    return (
      <div className="space-y-8" aria-busy="true" aria-label="Memuat dashboard">
        <div className="space-y-2 pb-6 border-b border-line">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-80" />
        </div>
        <Skeleton className="h-36 w-full rounded-card" />
        <Skeleton className="h-28 w-full rounded-card" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Skeleton className="h-52 w-full rounded-card" />
          <Skeleton className="h-52 w-full rounded-card" />
        </div>
      </div>
    );
  }

  if (isError || !dashboard) {
    return (
      <ErrorState
        title="Gagal memuat dashboard"
        description="Terjadi kendala saat mengambil ringkasan ruang Pencari Jasa."
        action={{ label: 'Coba lagi', onClick: () => void refetch() }}
      />
    );
  }

  const displayName = user?.profile.display_name || user?.name || 'Pencari Jasa';
  const needsActionItems = dashboard.needs_action ?? [];
  const activeContracts = dashboard.active_contracts ?? [];
  const closingSoonJobs = dashboard.closing_soon_jobs ?? [];

  const summaryText =
    needsActionItems.length > 0
      ? `Ada ${needsActionItems.length} hal yang perlu Anda kerjakan hari ini.`
      : 'Semua pekerjaan dan kontrak Anda berjalan lancar.';

  return (
    <div className="space-y-9">
      <PageHeader
        title={`Halo, ${displayName}.`}
        description={summaryText}
        action={
          <Link to="/requester/jobs/new" className="lg:hidden">
            <Button
              variant="primary"
              size="md"
              className="flex items-center gap-2 bg-accent border-transparent text-white hover:opacity-90"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Buat pekerjaan</span>
            </Button>
          </Link>
        }
      />

      {/* 1. Perlu tindakan Anda (tunggal, menonjolkan memilih vendor & tindakan mendesak) */}
      <NeedsActionList items={needsActionItems} />

      {/* 2. Jalur pekerjaan (pengganti 4 kartu statistik identik) */}
      <PipelineRail
        activeJobsCount={dashboard.active_jobs_count}
        awaitingEvaluationCount={dashboard.awaiting_evaluation_count}
        activeContractsCount={dashboard.active_contracts_count}
      />

      {/* 3. Kontrak berjalan & Lelang berjalan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="space-y-3" aria-label="Kontrak berjalan">
          <SectionHeader
            module="contracts"
            title={`Kontrak berjalan (${activeContracts.length})`}
            viewAllTo="/requester/contracts"
            viewAllLabel="Lihat semua"
          />

          {activeContracts.length === 0 ? (
            <div className="rounded-card border border-line bg-surface p-6">
              <EmptyState
                title="Belum ada kontrak berjalan"
                description="Setelah Anda memilih pemenang lelang, kontrak kerja sama tampil di sini."
              />
            </div>
          ) : (
            <div className="rounded-card border border-line bg-surface divide-y divide-line">
              {activeContracts.map((contract) => (
                <div
                  key={contract.id}
                  className="p-4 flex items-center justify-between gap-4 min-h-[72px]"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <ModuleTile module="contracts" size="sm" className="mt-0.5 shrink-0" />
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs text-ink-soft">#{contract.id}</span>
                        <StatusBadge status={contract.status} domain="contract" />
                      </div>
                      <p className="text-sm font-semibold text-ink truncate">
                        {contract.job?.title || `Pekerjaan #${contract.job_id}`}
                      </p>
                      <p className="text-xs text-ink-soft">
                        Vendor:{' '}
                        <span className="font-medium text-ink">
                          {contract.vendor?.display_name || 'Vendor'}
                        </span>{' '}
                        ·{' '}
                        <strong className="font-display tabular-nums text-ink">
                          <MoneyText amount={contract.total_price} />
                        </strong>
                      </p>
                    </div>
                  </div>

                  <Link to={`/requester/contracts/${contract.id}`} className="shrink-0">
                    <Button variant="secondary" size="sm">
                      Buka
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-3" aria-label="Lelang berjalan">
          <SectionHeader
            module="jobs"
            title="Lelang berjalan"
            viewAllTo="/requester/jobs"
            viewAllLabel="Kelola pekerjaan"
          />

          {closingSoonJobs.length === 0 ? (
            <div className="rounded-card border border-line bg-surface p-6">
              <EmptyState
                title="Belum ada lelang aktif"
                description="Buat kebutuhan pekerjaan pertama Anda agar vendor dapat mengajukan penawaran."
                action={{
                  label: 'Buat pekerjaan',
                  onClick: () => {
                    window.location.href = '/requester/jobs/new';
                  },
                }}
              />
            </div>
          ) : (
            <div className="rounded-card border border-line bg-surface divide-y divide-line">
              {closingSoonJobs.map((job) => (
                <div
                  key={job.id}
                  className="p-4 flex items-center justify-between gap-4 min-h-[72px]"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <ModuleTile module="jobs" size="sm" className="mt-0.5 shrink-0" />
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-semibold text-ink truncate">{job.title}</p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft">
                        <span>{job.bids_count ?? 0} penawar</span>
                        {job.current_lowest_amount !== null && (
                          <span>
                            Terendah{' '}
                            <strong className="font-display font-bold tabular-nums text-ink">
                              <MoneyText amount={job.current_lowest_amount} />
                            </strong>
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <DateText value={job.ends_at} type="datetime" />
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link to={`/requester/jobs/${job.id}`} className="shrink-0">
                    <Button variant="secondary" size="sm">
                      Tinjau
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
