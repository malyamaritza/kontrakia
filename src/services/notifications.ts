import { http } from '@/lib/http'
import type { ApiResponse, AppNotification, UnreadSummary } from '@/types/api'

export const notificationsService = {
  async getNotifications(): Promise<AppNotification[]> {
    const res = await http.get<ApiResponse<AppNotification[]>>('/notifications')
    return res.data.data
  },

  async getUnreadSummary(): Promise<UnreadSummary> {
    const res = await http.get<ApiResponse<UnreadSummary>>('/notifications/unread-summary')
    return res.data.data
  },

  async markRead(id: number | string): Promise<void> {
    await http.post(`/notifications/${id}/read`)
  },

  async markAllRead(): Promise<void> {
    await http.post('/notifications/read-all')
  },
}
