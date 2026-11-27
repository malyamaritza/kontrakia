import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useContracts } from '@/features/contracts/hooks'
import { PageHeader } from '@/components/shared/PageHeader'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { UrgencyChip } from '@/components/shared/UrgencyChip'
import { getUrgency } from '@/lib/priority'
import { MoneyText } from '@/components/shared/MoneyText'
import { DateText } from '@/components/shared/DateText'
import { Card } from '@/components/ui/Card'
import { Tabs } from '@/components/ui/Tabs'
import { Pagination } from '@/components/ui/Pagination'
import { EmptyState, ErrorState } from '@/components/shared/StateComponents'
import { Spinner } from '@/components/ui/Spinner'
import { Button } from '@/components/ui/Button'
import { getSchemeLabel } from '@/lib/payment'
import type { Role } from '@/types/api'
import { FileSignature, ArrowRight, ShieldCheck } from 'lucide-react'

interface ContractsListPageProps {
  role: Role
}

const TABS = [
  { id: 'all', label: 'Semua' },
  { id: 'awaiting_approval', label: 'Perlu Persetujuan', statuses: ['awaiting_approval'] },
  {
    id: 'active',
    label: 'Sedang Berjalan',
    statuses: ['active', 'in_progress', 'awaiting_acceptance', 'revision_requested'],
  },
  { id: 'completed', label: 'Menunggu Pembayaran', statuses: ['completed'] },
  { id: 'closed', label: 'Selesai', statuses: ['closed'] },
  { id: 'cancelled', label: 'Dibatalkan', statuses: ['cancelled'] },
]

export function ContractsListPage({ role }: ContractsListPageProps) {
  const [activeTab, setActiveTab] = useState('all')
  const [page, setPage] = useState(1)
  const [now] = useState(() => Date.now())

  const selectedTab = TABS.find((t) => t.id === activeTab)
  const statusFilter =
    selectedTab?.statuses && selectedTab.statuses.length > 0
      ? selectedTab.statuses.join(',')
      : undefined

  const { data, isLoading, isError, refetch } = useContracts({
    status: statusFilter,
    page,
    per_page: 10,
  })

  const counterpartLabel = role === 'requester' ? 'Vendor Pelaksana' : 'Pencari Jasa'
  const detailBasePath = role === 'requester' ? '/requester/contracts' : '/vendor/contracts'

  return (
    <div className="space-y-6">
      <PageHeader
        title={role === 'requester' ? 'Kontrak & Kerja Sama' : 'Kontrak Pekerjaan Saya'}
        description={
          role === 'requester'
            ? 'Kelola kontrak aktif, tinjau progres pengerjaan, dan pencatatan pembayaran jasa.'
            : 'Pantau kontrak pekerjaan yang Anda menangkan, persetujuan, progres, dan pelunasan.'
        }
      />

      <Tabs
        items={TABS.map((t) => ({ id: t.id, label: t.label }))}
        activeId={activeTab}
        onChange={(id) => {
          setActiveTab(id)
          setPage(1)
        }}
      />

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : isError ? (
        <ErrorState
          title="Gagal Memuat Kontrak"
          description="Terjadi kesalahan saat memuat daftar kontrak dari server."
          action={{
            label: 'Coba Lagi',
            onClick: () => {
              void refetch()
            },
          }}
        />
      ) : !data || data.data.length === 0 ? (
        <EmptyState
          title="Tidak Ada Kontrak"
          description={
            activeTab === 'all'
              ? 'Belum ada kontrak kerja sama yang tercatat untuk akun Anda.'
              : `Tidak ada kontrak dengan filter "${selectedTab?.label}".`
          }
        />
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {data.data.map((contract) => {
              const counterpart = role === 'requester' ? contract.vendor : contract.requester
              const needsMyApproval =
                contract.status === 'awaiting_approval' &&
                (role === 'requester'
                  ? !contract.requester_approved_at
                  : !contract.vendor_approved_at)

              return (
                <Card
                  key={contract.id}
                  className={`p-5 transition-all hover:border-line-strong ${
                    needsMyApproval
                      ? 'border-amber-300 bg-amber-50/20'
                      : 'border-line bg-paper'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-mono text-xs font-bold text-ink-soft bg-paper-sunken px-2 py-0.5 rounded">
                          #{contract.id}
                        </span>
                        <StatusBadge status={contract.status} domain="contract" />
                        {!['closed', 'cancelled'].includes(contract.status) && (
                          <UrgencyChip
                            urgency={getUrgency(
                              {
                                id: String(contract.id),
                                kind: 'approve_contract',
                                title: contract.job?.title || '',
                                due_at: contract.deadline,
                                since: contract.created_at,
                                href: '',
                              },
                              now
                            )}
                          />
                        )}
                        {needsMyApproval && (
                          <span className="inline-flex items-center gap-1 text-2xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                            <ShieldCheck className="w-3 h-3" />
                            <span>Menunggu Persetujuan Anda</span>
                          </span>
                        )}
                      </div>

                      <h3 className="font-display font-bold text-base text-ink">
                        {contract.job?.title || `Kontrak Pekerjaan #${contract.job_id}`}
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-ink-soft pt-1">
                        <div>
                          <span className="text-2xs uppercase tracking-wider block font-semibold">
                            {counterpartLabel}
                          </span>
                          <span className="font-medium text-ink">
                            {counterpart?.display_name || 'Tidak diketahui'}
                          </span>
                        </div>
                        <div>
                          <span className="text-2xs uppercase tracking-wider block font-semibold">
                            Tenggat Penyelesaian
                          </span>
                          <span className="font-medium text-ink">
                            <DateText value={contract.deadline} type="date" />
                          </span>
                        </div>
                        <div>
                          <span className="text-2xs uppercase tracking-wider block font-semibold">
                            Skema Pembayaran
                          </span>
                          <span className="font-medium text-ink">
                            {getSchemeLabel(contract)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex md:flex-col items-end justify-between md:justify-center gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-line shrink-0">
                      <div className="text-left md:text-right">
                        <span className="text-2xs text-ink-soft block font-semibold uppercase tracking-wider">
                          Nilai Kontrak
                        </span>
                        <span className="font-mono font-bold text-base sm:text-lg text-brand-700">
                          <MoneyText amount={contract.total_price} />
                        </span>
                      </div>

                      <Link to={`${detailBasePath}/${contract.id}`}>
                        <Button
                          variant={needsMyApproval ? 'primary' : 'secondary'}
                          size="sm"
                          className="flex items-center gap-1.5"
                        >
                          <FileSignature className="w-3.5 h-3.5" />
                          <span>{needsMyApproval ? 'Tinjau & Setujui' : 'Buka Kontrak'}</span>
                          <ArrowRight className="w-3 h-3" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>

          {data.meta && (data.meta.last_page ?? 1) > 1 && (
            <div className="pt-4 flex justify-center">
              <Pagination
                currentPage={data.meta.current_page || 1}
                lastPage={data.meta.last_page || 1}
                onPageChange={(p) => setPage(p)}
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
