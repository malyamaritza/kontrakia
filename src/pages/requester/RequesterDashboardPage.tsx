import { Link } from 'react-router-dom'
import { useMe } from '@/features/auth/hooks'
import { PageHeader } from '@/components/shared/PageHeader'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { PlusCircle, Briefcase, FileCheck2, CreditCard } from 'lucide-react'

export function RequesterDashboardPage() {
  const { data: user } = useMe()

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Halo, ${user?.profile.display_name || user?.name || 'Pencari Jasa'}!`}
        description="Pantau pekerjaan aktif, evaluasi penawaran yang masuk, dan kelola kontrak jasa Anda."
        action={
          <Link to="/requester/jobs/new">
            <Button variant="primary" size="md" className="flex items-center gap-2">
              <PlusCircle className="w-4 h-4" />
              <span>Buat Pekerjaan</span>
            </Button>
          </Link>
        }
      />

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-ink-soft">Pekerjaan Aktif</p>
            <h3 className="font-display font-bold text-2xl text-ink">0</h3>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-warning-bg text-warning-fg flex items-center justify-center shrink-0">
            <FileCheck2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-ink-soft">Kontrak Berjalan</p>
            <h3 className="font-display font-bold text-2xl text-ink">0</h3>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-info-bg text-info-fg flex items-center justify-center shrink-0">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-ink-soft">Menunggu Pembayaran</p>
            <h3 className="font-display font-bold text-2xl text-ink">0</h3>
          </div>
        </Card>
      </div>

      {/* Quick Action Prompt */}
      <Card className="p-8 text-center bg-surface border border-line">
        <h4 className="font-display font-bold text-lg text-ink mb-1">Mulai Lelang Kebutuhan Anda</h4>
        <p className="text-sm text-ink-soft max-w-md mx-auto mb-6">
          Tulis pekerjaan yang Anda butuhkan secara jelas agar para vendor terpercaya dapat memberikan penawaran terbaik.
        </p>
        <Link to="/requester/jobs/new">
          <Button variant="primary" size="md">
            Pasang Pekerjaan Pertama
          </Button>
        </Link>
      </Card>
    </div>
  )
}
