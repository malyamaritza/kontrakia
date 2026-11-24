import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useContracts } from '@/features/contracts/hooks'
import { PageHeader } from '@/components/shared/PageHeader'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { MoneyText } from '@/components/shared/MoneyText'
import { DateText } from '@/components/shared/DateText'
import { Card } from '@/components/ui/Card'
import { Tabs } from '@/components/ui/Tabs'
import { Button } from '@/components/ui/Button'
import { Spinner } from '@/components/ui/Spinner'
import { EmptyState, ErrorState } from '@/components/shared/StateComponents'
import type { Role } from '@/types/api'
import { ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react'

interface HistoryListPageProps {
  role: Role
}

const TABS = [
  { id: 'all', label: 'Semua Riwayat' },
  { id: 'closed', label: 'Selesai Penuh' },
  { id: 'cancelled', label: 'Dibatalkan' },
]

export function HistoryListPage({ role }: HistoryListPageProps) {
  const [activeTab, setActiveTab] = useState('all')

  const { data, isLoading, isError, refetch } = useContracts({
    status: activeTab === 'all' ? 'closed,cancelled' : activeTab,
  })

  const counterpartLabel = role === 'requester' ? 'Vendor Pelaksana' : 'Pencari Jasa'
  const detailBasePath = role === 'requester' ? '/requester/contracts' : '/vendor/contracts'

  const contracts = data?.data || []

  return (
    <div className="space-y-6">
      <PageHeader
        title={role === 'requester' ? 'Riwayat Kerja Sama' : 'Riwayat Pekerjaan Selesai'}
        description="Daftar pekerjaan dan kontrak yang telah selesai dilaksanakan atau dibatalkan."
      />

      <Tabs
        items={TABS}
        activeId={activeTab}
        onChange={(id) => setActiveTab(id)}
      />

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : isError ? (
        <ErrorState
          title="Gagal Memuat Riwayat"
          action={{ label: 'Coba Lagi', onClick: () => void refetch() }}
        />
      ) : contracts.length === 0 ? (
        <EmptyState
          title="Belum Ada Riwayat"
          description={
            activeTab === 'all'
              ? 'Belum ada kontrak yang telah selesai atau dibatalkan.'
              : `Tidak ada riwayat dengan status "${TABS.find((t) => t.id === activeTab)?.label}".`
          }
        />
      ) : (
        <div className="space-y-3">
          {contracts.map((contract) => {
            const counterpart = role === 'requester' ? contract.vendor : contract.requester
            const isClosed = contract.status === 'closed'

            return (
              <Card
                key={contract.id}
                className="p-5 border-line bg-paper hover:border-line-strong transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-ink-soft bg-paper-sunken px-2 py-0.5 rounded">
                        #{contract.id}
                      </span>
                      <StatusBadge status={contract.status} domain="contract" />
                      {isClosed ? (
                        <span className="text-2xs font-semibold text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Tuntas Lunas</span>
                        </span>
                      ) : (
                        <span className="text-2xs font-semibold text-danger-fg flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>Tidak Berlanjut</span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-bold text-base text-ink truncate">
                      {contract.job?.title || `Pekerjaan #${contract.job_id}`}
                    </h3>

                    <div className="flex items-center gap-4 text-xs text-ink-soft flex-wrap">
                      <span>
                        {counterpartLabel}:{' '}
                        <strong className="text-ink">
                          {counterpart?.display_name || 'Tidak diketahui'}
                        </strong>
                      </span>
                      <span>
                        Nilai:{' '}
                        <strong className="text-ink font-mono">
                          <MoneyText amount={contract.total_price} />
                        </strong>
                      </span>
                      <span>
                        Tanggal:{' '}
                        <DateText
                          value={contract.updated_at || contract.created_at}
                          type="date"
                        />
                      </span>
                    </div>
                  </div>

                  <Link to={`${detailBasePath}/${contract.id}`} className="shrink-0 self-start sm:self-auto">
                    <Button variant="secondary" size="sm" className="flex items-center gap-1.5">
                      <span>Detail Kontrak</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
