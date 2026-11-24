import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useMyBids } from '@/features/bids/hooks'
import { PageHeader } from '@/components/shared/PageHeader'
import { Table } from '@/components/ui/Table'
import { MoneyText } from '@/components/shared/MoneyText'
import { DateText } from '@/components/shared/DateText'
import { Button } from '@/components/ui/Button'
import { Pagination } from '@/components/ui/Pagination'
import { Spinner } from '@/components/ui/Spinner'
import { EmptyState, ErrorState } from '@/components/shared/StateComponents'
import { Badge } from '@/components/ui/Badge'
import { ExternalLink, CheckCircle2, AlertTriangle, Search } from 'lucide-react'

export function VendorBidsPage() {
  const [page, setPage] = useState(1)
  const { data, isLoading, isError, refetch } = useMyBids({ page, per_page: 10 })

  const bids = data?.data || []
  const meta = data?.meta

  return (
    <div className="space-y-6">
      <PageHeader
        title="Penawaran Saya"
        description="Pantau seluruh riwayat penawaran harga yang pernah Anda ajukan beserta status posisi lelang saat ini."
        action={
          <Link to="/jobs">
            <Button variant="primary" size="md" className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              <span>Jelajah Pekerjaan Lain</span>
            </Button>
          </Link>
        }
      />

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : isError ? (
        <ErrorState
          title="Gagal Memuat Penawaran"
          description="Terjadi kendala saat mengambil riwayat penawaran Anda."
          action={{ label: 'Coba Lagi', onClick: () => refetch() }}
        />
      ) : bids.length === 0 ? (
        <EmptyState
          title="Belum Ada Penawaran Diajukan"
          description="Anda belum mengajukan penawaran harga pada lelang pekerjaan mana pun. Buka katalog untuk mulai menawar."
          action={{
            label: 'Buka Katalog Pekerjaan',
            onClick: () => (window.location.href = '/jobs'),
          }}
        />
      ) : (
        <div className="space-y-4">
          <Table
            data={bids}
            keyExtractor={(b) => b.id}
            columns={[
              {
                key: 'job',
                header: 'Pekerjaan',
                render: (b) => (
                  <div className="space-y-1">
                    <Link
                      to={`/jobs/${b.job_id}`}
                      className="font-semibold text-ink hover:text-brand-600 transition-colors"
                    >
                      {b.job?.title || `Pekerjaan #${b.job_id}`}
                    </Link>
                    {b.message && (
                      <p className="text-xs text-ink-soft italic">"{b.message}"</p>
                    )}
                  </div>
                ),
              },
              {
                key: 'amount',
                header: 'Nominal Anda',
                render: (b) => (
                  <span className="font-mono font-bold text-ink">
                    <MoneyText amount={b.amount} />
                  </span>
                ),
              },
              {
                key: 'current_lowest',
                header: 'Harga Terendah Saat Ini',
                render: (b) => (
                  <span className="font-mono text-sm text-ink-soft">
                    <MoneyText amount={b.job?.current_lowest_amount} fallback="-" />
                  </span>
                ),
              },
              {
                key: 'position',
                header: 'Posisi Lelang',
                render: (b) => {
                  const isLowest =
                    b.job?.current_lowest_amount !== null &&
                    b.job?.current_lowest_amount !== undefined &&
                    b.amount === b.job.current_lowest_amount &&
                    b.status === 'valid'

                  if (isLowest) {
                    return (
                      <Badge tone="success" className="gap-1 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Memimpin</span>
                      </Badge>
                    )
                  }
                  if (b.status === 'superseded') {
                    return <Badge tone="neutral">Digantikan</Badge>
                  }
                  return (
                    <Badge tone="warning" className="gap-1 font-semibold">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>Terlampaui</span>
                    </Badge>
                  )
                },
              },
              {
                key: 'submitted_at',
                header: 'Waktu Pengajuan',
                render: (b) => <DateText value={b.submitted_at} type="datetime" />,
              },
              {
                key: 'action',
                header: 'Aksi',
                render: (b) => (
                  <Link to={`/jobs/${b.job_id}`}>
                    <Button variant="secondary" size="sm">
                      <ExternalLink className="w-3.5 h-3.5 mr-1" />
                      <span>Lihat</span>
                    </Button>
                  </Link>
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
