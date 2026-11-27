import { Link } from 'react-router-dom'
import { useMe } from '@/features/auth/hooks'
import { useRequesterDashboard } from '@/features/dashboard/hooks'
import { PageHeader } from '@/components/shared/PageHeader'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Spinner } from '@/components/ui/Spinner'
import { EmptyState, ErrorState } from '@/components/shared/StateComponents'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { MoneyText } from '@/components/shared/MoneyText'
import { DateText } from '@/components/shared/DateText'
import { NeedsActionList } from '@/features/dashboard/NeedsActionList'
import {
  PlusCircle,
  Briefcase,
  Gavel,
  FileCheck2,
  AlertCircle,
  ArrowRight,
  Clock,
  CheckCircle2,
} from 'lucide-react'

export function RequesterDashboardPage() {
  const { data: user } = useMe()
  const { data: dashboard, isLoading, isError, refetch } = useRequesterDashboard()

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    )
  }

  if (isError || !dashboard) {
    return (
      <ErrorState
        title="Gagal Memuat Dasbor"
        action={{ label: 'Coba Lagi', onClick: () => void refetch() }}
      />
    )
  }

  const actionItems = dashboard.action_items || []
  const activeContracts = dashboard.active_contracts || []
  const closingSoonJobs = dashboard.closing_soon_jobs || []

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Halo, ${user?.profile.display_name || user?.name || 'Pencari Jasa'}!`}
        description="Kelola pekerjaan dan pilih vendor terbaik."
        action={
          <Link to="/requester/jobs/new">
            <Button variant="primary" size="md" className="flex items-center gap-2 shadow-xs bg-accent hover:opacity-90 border-transparent">
              <PlusCircle className="w-4 h-4" />
              <span>Buat Pekerjaan</span>
            </Button>
          </Link>
        }
      />

      <NeedsActionList items={dashboard.needs_action ?? []} />

      {/* 4 Kartu Ringkasan (design.md §7.5: putih + border, tanpa gradien) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 border-line bg-paper">
          <div className="flex items-center justify-between text-ink-soft mb-2">
            <span className="text-2xs font-bold uppercase tracking-wider">Pekerjaan Aktif</span>
            <Briefcase className="w-4 h-4 text-brand-600" />
          </div>
          <span className="font-mono font-bold text-3xl text-ink">
            {dashboard.active_jobs_count}
          </span>
          <p className="text-2xs text-ink-soft mt-1">Lelang dibuka & evaluasi</p>
        </Card>

        <Card className="p-5 border-line bg-paper">
          <div className="flex items-center justify-between text-ink-soft mb-2">
            <span className="text-2xs font-bold uppercase tracking-wider">Perlu Evaluasi</span>
            <Gavel className="w-4 h-4 text-brand-600" />
          </div>
          <span className="font-mono font-bold text-3xl text-ink">
            {dashboard.awaiting_evaluation_count}
          </span>
          <p className="text-2xs text-ink-soft mt-1">Penawaran masuk menunggu</p>
        </Card>

        <Card className="p-5 border-line bg-paper">
          <div className="flex items-center justify-between text-ink-soft mb-2">
            <span className="text-2xs font-bold uppercase tracking-wider">Kontrak Berjalan</span>
            <FileCheck2 className="w-4 h-4 text-brand-600" />
          </div>
          <span className="font-mono font-bold text-3xl text-ink">
            {dashboard.active_contracts_count}
          </span>
          <p className="text-2xs text-ink-soft mt-1">Dalam pengerjaan / verifikasi</p>
        </Card>

        <Card
          className={`p-5 border ${
            dashboard.action_needed_count > 0
              ? 'border-amber-300 bg-amber-50/20'
              : 'border-line bg-paper'
          }`}
        >
          <div className="flex items-center justify-between text-ink-soft mb-2">
            <span className="text-2xs font-bold uppercase tracking-wider">Perlu Tindakan</span>
            <AlertCircle
              className={`w-4 h-4 ${
                dashboard.action_needed_count > 0 ? 'text-amber-600' : 'text-ink-soft'
              }`}
            />
          </div>
          <span
            className={`font-mono font-bold text-3xl ${
              dashboard.action_needed_count > 0 ? 'text-amber-700' : 'text-ink'
            }`}
          >
            {dashboard.action_needed_count}
          </span>
          <p className="text-2xs text-ink-soft mt-1">Memerlukan respon Anda</p>
        </Card>
      </div>

      {/* Bagian 1: Perlu Tindakan Anda (Prioritas Tertinggi) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-lg text-ink flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-600" />
            <span>Perlu Tindakan Anda</span>
          </h2>
        </div>

        {actionItems.length === 0 ? (
          <Card className="p-6 text-center border-line bg-paper">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <h4 className="font-display font-bold text-sm text-ink">
              Semua Beres! Tidak Ada Tindakan Mendesak
            </h4>
            <p className="text-xs text-ink-soft mt-1 max-w-sm mx-auto">
              Seluruh pekerjaan, evaluasi penawaran, dan kontrak berjalan Anda saat ini tidak
              memerlukan tindakan segera.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {actionItems.map((item) => (
              <Card
                key={item.id}
                className="p-5 border-amber-200 bg-amber-50/30 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Badge tone={item.badge_tone}>{item.type.toUpperCase()}</Badge>
                    <span className="font-bold text-sm text-ink">{item.title}</span>
                  </div>
                  <p className="text-xs text-ink-soft leading-relaxed">{item.description}</p>
                </div>

                <div className="pt-2 border-t border-amber-200/60 flex justify-end">
                  <Link to={item.action_url}>
                    <Button variant="primary" size="sm" className="flex items-center gap-1.5 shadow-xs">
                      <span>{item.action_label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Grid: Kontrak Berjalan & Pekerjaan Lelang Terbuka */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Kontrak Berjalan */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-base text-ink flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-brand-600" />
              <span>Kontrak Berjalan ({activeContracts.length})</span>
            </h2>
            <Link
              to="/requester/contracts"
              className="text-xs font-semibold text-brand-600 hover:underline flex items-center gap-1"
            >
              <span>Lihat semua</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {activeContracts.length === 0 ? (
            <EmptyState
              title="Belum Ada Kontrak Berjalan"
              description="Setelah Anda memilih pemenang lelang, kontrak kerja sama akan tampil di sini."
            />
          ) : (
            <div className="space-y-3">
              {activeContracts.map((contract) => (
                <Card
                  key={contract.id}
                  className="p-4 border-line bg-paper hover:border-line-strong transition-all flex items-center justify-between gap-3"
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-ink-soft">
                        #{contract.id}
                      </span>
                      <StatusBadge status={contract.status} domain="contract" />
                    </div>
                    <p className="font-bold text-sm text-ink truncate">
                      {contract.job?.title || `Pekerjaan #${contract.job_id}`}
                    </p>
                    <p className="text-xs text-ink-soft">
                      Vendor: <strong>{contract.vendor?.display_name || 'Vendor'}</strong> •{' '}
                      <MoneyText amount={contract.total_price} />
                    </p>
                  </div>

                  <Link to={`/requester/contracts/${contract.id}`} className="shrink-0">
                    <Button variant="secondary" size="sm">
                      Buka
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Pekerjaan Lelang Sedang Dibuka */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-base text-ink flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-brand-600" />
              <span>Lelang Pekerjaan Anda</span>
            </h2>
            <Link
              to="/requester/jobs"
              className="text-xs font-semibold text-brand-600 hover:underline flex items-center gap-1"
            >
              <span>Kelola pekerjaan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {closingSoonJobs.length === 0 ? (
            <EmptyState
              title="Tidak Ada Lelang Aktif"
              description="Anda belum memiliki pekerjaan yang sedang dibuka untuk penawaran."
              action={{
                label: 'Buat Pekerjaan Baru',
                onClick: () => {
                  window.location.href = '/requester/jobs/new'
                },
              }}
            />
          ) : (
            <div className="space-y-3">
              {closingSoonJobs.map((job) => (
                <Card
                  key={job.id}
                  className="p-4 border-line bg-paper hover:border-line-strong transition-all flex items-center justify-between gap-3"
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <p className="font-bold text-sm text-ink truncate">{job.title}</p>
                    <div className="flex items-center gap-3 text-xs text-ink-soft flex-wrap">
                      <span>{job.bids_count || 0} penawaran</span>
                      {job.current_lowest_amount && (
                        <span>
                          Terendah: <strong className="text-brand-700 font-mono"><MoneyText amount={job.current_lowest_amount} /></strong>
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <DateText value={job.ends_at} type="datetime" />
                      </span>
                    </div>
                  </div>

                  <Link to={`/requester/jobs/${job.id}`} className="shrink-0">
                    <Button variant="secondary" size="sm">
                      Tinjau
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
