import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useJobs } from '@/features/jobs/hooks'
import { PageHeader } from '@/components/shared/PageHeader'
import { Tabs } from '@/components/ui/Tabs'
import { Table } from '@/components/ui/Table'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { MoneyText } from '@/components/shared/MoneyText'
import { DateText } from '@/components/shared/DateText'
import { Button } from '@/components/ui/Button'
import { Pagination } from '@/components/ui/Pagination'
import { EmptyState, ErrorState } from '@/components/shared/StateComponents'
import { Spinner } from '@/components/ui/Spinner'
import { PlusCircle, ExternalLink, Edit } from 'lucide-react'

export function RequesterJobsListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = searchParams.get('tab') || 'all'
  const [page, setPage] = useState(1)

  // Status mapping for tabs
  let statusFilter: string | undefined = undefined
  if (activeTab === 'draft') statusFilter = 'draft'
  else if (activeTab === 'open') statusFilter = 'open'
  else if (activeTab === 'evaluating') statusFilter = 'closed'
  else if (activeTab === 'contracted') statusFilter = 'contracted'
  else if (activeTab === 'no_award') statusFilter = 'no_award'
  else if (activeTab === 'cancelled') statusFilter = 'cancelled'

  const { data, isLoading, isError, refetch } = useJobs({
    mine: 1,
    status: statusFilter,
    page,
    per_page: 10,
  })

  const jobs = data?.data || []
  const meta = data?.meta

  const handleTabChange = (tabId: string) => {
    const next = new URLSearchParams(searchParams)
    if (tabId === 'all') {
      next.delete('tab')
    } else {
      next.set('tab', tabId)
    }
    setSearchParams(next)
    setPage(1)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Pekerjaan Saya"
        description="Kelola seluruh draft pekerjaan, lelang yang sedang dibuka, evaluasi penawaran, dan riwayat pekerjaan."
        action={
          <Link to="/requester/jobs/new">
            <Button variant="primary" size="md" className="flex items-center gap-2">
              <PlusCircle className="w-4 h-4" />
              <span>Buat Pekerjaan Baru</span>
            </Button>
          </Link>
        }
      />

      <Tabs
        activeId={activeTab}
        onChange={handleTabChange}
        items={[
          { id: 'all', label: 'Semua' },
          { id: 'draft', label: 'Draft' },
          { id: 'open', label: 'Dibuka' },
          { id: 'evaluating', label: 'Ditutup / Evaluasi' },
          { id: 'contracted', label: 'Berkontrak' },
          { id: 'no_award', label: 'Tanpa Pemenang' },
          { id: 'cancelled', label: 'Dibatalkan' },
        ]}
      />

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : isError ? (
        <ErrorState
          title="Gagal Memuat Pekerjaan Saya"
          description="Terjadi kendala saat mengambil daftar pekerjaan Anda."
          action={{ label: 'Coba Lagi', onClick: () => refetch() }}
        />
      ) : jobs.length === 0 ? (
        <EmptyState
          title="Belum Ada Pekerjaan Pada Tab Ini"
          description="Mulai buat pekerjaan baru untuk kebutuhan jasa harian Anda."
          action={{
            label: 'Buat Pekerjaan Baru',
            onClick: () => (window.location.href = '/requester/jobs/new'),
          }}
        />
      ) : (
        <div className="space-y-4">
          <Table
            data={jobs}
            keyExtractor={(j) => j.id}
            columns={[
              {
                key: 'title',
                header: 'Judul Pekerjaan',
                render: (j) => (
                  <div className="space-y-0.5">
                    <Link
                      to={`/requester/jobs/${j.id}`}
                      className="font-semibold text-ink hover:text-brand-600 transition-colors"
                    >
                      {j.title}
                    </Link>
                    <p className="text-xs text-ink-soft">{j.category?.name} • {j.location}</p>
                  </div>
                ),
              },
              {
                key: 'status',
                header: 'Status',
                render: (j) => <StatusBadge status={j.status} domain="job" />,
              },
              {
                key: 'ends_at',
                header: 'Batas Lelang',
                render: (j) => <DateText value={j.ends_at} type="datetime" />,
              },
              {
                key: 'lowest',
                header: 'Harga Terendah',
                render: (j) => <MoneyText amount={j.current_lowest_amount} fallback="Belum ada" />,
              },
              {
                key: 'bids',
                header: 'Penawaran',
                render: (j) => (
                  <span className="text-xs font-semibold text-ink">
                    {j.bids_count || 0} penawaran
                  </span>
                ),
              },
              {
                key: 'actions',
                header: 'Aksi',
                render: (j) => (
                  <div className="flex items-center gap-2">
                    <Link to={`/requester/jobs/${j.id}`}>
                      <Button variant="secondary" size="sm">
                        <ExternalLink className="w-3.5 h-3.5 mr-1" />
                        <span>Detail</span>
                      </Button>
                    </Link>
                    {j.status === 'draft' && (
                      <Link to={`/requester/jobs/${j.id}/edit`}>
                        <Button variant="ghost" size="sm">
                          <Edit className="w-3.5 h-3.5 mr-1" />
                          <span>Edit</span>
                        </Button>
                      </Link>
                    )}
                  </div>
                ),
              },
            ]}
          />

          {meta && (
            <Pagination
              currentPage={meta.current_page || 1}
              lastPage={meta.last_page || 1}
              onPageChange={setPage}
            />
          )}
        </div>
      )}
    </div>
  )
}
