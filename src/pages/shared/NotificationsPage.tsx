import { useNavigate } from 'react-router-dom'
import {
  useNotifications,
  useMarkNotificationRead,
  useMarkAllNotificationsRead,
} from '@/features/dashboard/hooks'
import { PageHeader } from '@/components/shared/PageHeader'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Spinner } from '@/components/ui/Spinner'
import { EmptyState, ErrorState } from '@/components/shared/StateComponents'
import { Bell, Check, CheckCheck, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'

export function NotificationsPage() {
  const { data: notifications, isLoading, isError, refetch } = useNotifications()
  const markReadMutation = useMarkNotificationRead()
  const markAllMutation = useMarkAllNotificationsRead()
  const navigate = useNavigate()

  const list = notifications || []
  const unreadCount = list.filter((n) => !n.read_at).length

  const handleMarkAllRead = async () => {
    try {
      await markAllMutation.mutateAsync()
      toast.success('Semua notifikasi ditandai telah dibaca.')
    } catch {
      toast.error('Gagal memperbarui status notifikasi.')
    }
  }

  const handleItemClick = async (id: number | string, actionUrl?: string) => {
    try {
      await markReadMutation.mutateAsync(id)
    } catch {
      // Abaikan error silencely jika sekadar tandai baca
    }
    if (actionUrl) {
      navigate(actionUrl)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifikasi"
        description="Pemberitahuan aktivitas seputar penawaran, kontrak, dan pembayaran Anda."
        action={
          unreadCount > 0 ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={handleMarkAllRead}
              disabled={markAllMutation.isPending}
              className="gap-2"
            >
              <CheckCheck className="w-4 h-4 text-brand-600" />
              <span>Tandai Semua Dibaca ({unreadCount})</span>
            </Button>
          ) : null
        }
      />

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : isError ? (
        <ErrorState
          title="Gagal Memuat Notifikasi"
          action={{ label: 'Coba Lagi', onClick: () => void refetch() }}
        />
      ) : list.length === 0 ? (
        <EmptyState
          title="Belum Ada Notifikasi"
          description="Anda belum memiliki pemberitahuan baru saat ini."
        />
      ) : (
        <div className="space-y-3">
          {list.map((item) => {
            const isUnread = !item.read_at

            return (
              <Card
                key={item.id}
                className={`p-4 transition-all border ${
                  isUnread
                    ? 'border-brand-300 bg-brand-50/20 border-l-4 border-l-brand-600'
                    : 'border-line bg-paper'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div
                      className={`p-2 rounded-full shrink-0 mt-0.5 ${
                        isUnread
                          ? 'bg-brand-100 text-brand-700'
                          : 'bg-paper-sunken text-ink-muted'
                      }`}
                    >
                      <Bell className="w-4 h-4" />
                    </div>
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4
                          className={`text-sm ${
                            isUnread ? 'font-bold text-ink' : 'font-medium text-ink-soft'
                          }`}
                        >
                          {item.title}
                        </h4>
                        {isUnread && (
                          <span className="w-2 h-2 rounded-full bg-brand-600 shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-ink-soft leading-relaxed break-words">
                        {item.body}
                      </p>
                      <span className="text-2xs text-ink-muted block pt-1">
                        {item.created_at}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {isUnread && (
                      <button
                        type="button"
                        onClick={() => void markReadMutation.mutateAsync(item.id)}
                        disabled={markReadMutation.isPending}
                        className="p-1.5 rounded-full text-ink-soft hover:bg-neutral-bg hover:text-ink transition-colors"
                        title="Tandai sudah dibaca"
                        aria-label="Tandai sudah dibaca"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    )}
                    {item.action_url && (
                      <Button
                        variant={isUnread ? 'primary' : 'secondary'}
                        size="sm"
                        onClick={() => void handleItemClick(item.id, item.action_url)}
                        className="gap-1 text-xs px-2.5 py-1"
                      >
                        <span>Lihat</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
