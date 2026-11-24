import { Link } from 'react-router-dom'
import { useMe } from '@/features/auth/hooks'
import { PageHeader } from '@/components/shared/PageHeader'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Search, Send, FileCheck2, CreditCard } from 'lucide-react'

export function VendorDashboardPage() {
  const { data: user } = useMe()

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Halo, ${user?.profile.display_name || user?.name || 'Vendor'}!`}
        description="Jelajahi lelang pekerjaan baru, kelola penawaran harga Anda, dan pantau kontrak kerja."
        action={
          <Link to="/jobs">
            <Button variant="primary" size="md" className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              <span>Jelajah Pekerjaan</span>
            </Button>
          </Link>
        }
      />

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
            <Send className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-ink-soft">Penawaran Aktif</p>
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

      {/* Action Prompt */}
      <Card className="p-8 text-center bg-surface border border-line">
        <h4 className="font-display font-bold text-lg text-ink mb-1">Mulai Tawar Pekerjaan</h4>
        <p className="text-sm text-ink-soft max-w-md mx-auto mb-6">
          Banyak pencari jasa sedang membuka lelang kebutuhan harian. Ajukan harga kompetitif dan menangkan kontrak pekerjaan.
        </p>
        <Link to="/jobs">
          <Button variant="primary" size="md">
            Buka Katalog Pekerjaan
          </Button>
        </Link>
      </Card>
    </div>
  )
}
