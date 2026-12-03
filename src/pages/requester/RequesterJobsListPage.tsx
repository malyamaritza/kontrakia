import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useJobs } from '@/features/jobs/hooks';
import { PageHeader } from '@/components/shared/PageHeader';
import { RichRow } from '@/components/shared/RichRow';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { UrgencyChip } from '@/components/shared/UrgencyChip';
import { getUrgency } from '@/lib/priority';
import { MoneyText } from '@/components/shared/MoneyText';
import { DateText } from '@/components/shared/DateText';
import { Tabs } from '@/components/ui/Tabs';
import { Button } from '@/components/ui/Button';
import { Pagination } from '@/components/ui/Pagination';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState, ErrorState } from '@/components/shared/StateComponents';
import { PlusCircle } from 'lucide-react';

const JOB_TABS = [
  { id: 'all', label: 'Semua' },
  { id: 'draft', label: 'Draft' },
  { id: 'open', label: 'Dibuka' },
  { id: 'evaluating', label: 'Ditutup / Evaluasi' },
  { id: 'contracted', label: 'Berkontrak' },
  { id: 'no_award', label: 'Tanpa pemenang' },
  { id: 'cancelled', label: 'Dibatalkan' },
];

export function RequesterJobsListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'all';
  const [page, setPage] = useState(1);
  const [now] = useState(() => Date.now());

  let statusFilter: string | undefined = undefined;
  if (activeTab === 'draft') statusFilter = 'draft';
  else if (activeTab === 'open') statusFilter = 'open';
  else if (activeTab === 'evaluating') statusFilter = 'closed';
  else if (activeTab === 'contracted') statusFilter = 'contracted';
  else if (activeTab === 'no_award') statusFilter = 'no_award';
  else if (activeTab === 'cancelled') statusFilter = 'cancelled';

  const { data, isLoading, isError, refetch } = useJobs({
    mine: 1,
    status: statusFilter,
    page,
    per_page: 10,
  });

  const jobs = data?.data || [];
  const meta = data?.meta;

  const handleTabChange = (tabId: string) => {
    const next = new URLSearchParams(searchParams);
    if (tabId === 'all') {
      next.delete('tab');
    } else {
      next.set('tab', tabId);
    }
    setSearchParams(next);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        module="jobs"
        title="Pekerjaan saya"
        description="Kelola draft, lelang yang dibuka, evaluasi penawaran, dan status pekerjaan Anda."
        action={
          <Link to="/requester/jobs/new">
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

      <Tabs
        activeId={activeTab}
        onChange={handleTabChange}
        items={JOB_TABS.map((t) => ({
          id: t.id,
          label: t.label,
          count: activeTab === t.id && !isLoading ? (meta?.total ?? jobs.length) : undefined,
        }))}
      />

      {isLoading ? (
        <div className="space-y-3" aria-busy="true" aria-label="Memuat daftar pekerjaan">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 w-full rounded-card" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState
          title="Gagal memuat pekerjaan"
          description="Terjadi kendala saat mengambil daftar pekerjaan Anda."
          action={{ label: 'Coba lagi', onClick: () => void refetch() }}
        />
      ) : jobs.length === 0 ? (
        <EmptyState
          title="Belum ada pekerjaan pada tahap ini"
          description="Buat pekerjaan baru untuk mulai menerima penawaran dari vendor."
          action={{
            label: 'Buat pekerjaan',
            onClick: () => {
              window.location.href = '/requester/jobs/new';
            },
          }}
        />
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => {
            const isActionable =
              job.status === 'open' || job.status === 'closed' || job.status === 'evaluating';
            return (
              <RichRow
                key={job.id}
                module="jobs"
                title={job.title}
                href={`/requester/jobs/${job.id}`}
                emphasize={job.status === 'closed' || job.status === 'evaluating'}
                meta={
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span>{job.category?.name ?? 'Jasa'}</span>
                    <span>· {job.location}</span>
                    <span>· {job.bids_count || 0} penawar</span>
                    <span>
                      · Terendah{' '}
                      <strong className="font-display tabular-nums text-ink">
                        <MoneyText amount={job.current_lowest_amount} fallback="Belum ada" />
                      </strong>
                    </span>
                    <span>
                      · Batas <DateText value={job.ends_at} type="datetime" />
                    </span>
                  </div>
                }
                status={<StatusBadge status={job.status} domain="job" />}
                urgency={
                  isActionable ? (
                    <UrgencyChip
                      urgency={getUrgency(
                        {
                          id: String(job.id),
                          kind: job.status === 'open' ? 'auction_closing' : 'evaluate_bids',
                          title: job.title,
                          due_at: job.ends_at,
                          since: job.created_at,
                          href: '',
                        },
                        now,
                      )}
                    />
                  ) : undefined
                }
                action={
                  <div className="flex items-center gap-2">
                    {job.status === 'draft' && (
                      <Link to={`/requester/jobs/${job.id}/edit`}>
                        <Button variant="secondary" size="sm">
                          Ubah draft
                        </Button>
                      </Link>
                    )}
                    <Link to={`/requester/jobs/${job.id}`}>
                      <Button
                        variant={
                          job.status === 'closed' || job.status === 'evaluating'
                            ? 'primary'
                            : 'secondary'
                        }
                        size="sm"
                        className={
                          job.status === 'closed' || job.status === 'evaluating'
                            ? 'bg-accent border-transparent text-white hover:opacity-90'
                            : ''
                        }
                      >
                        {job.status === 'closed' || job.status === 'evaluating'
                          ? 'Pilih vendor'
                          : 'Detail'}
                      </Button>
                    </Link>
                  </div>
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
