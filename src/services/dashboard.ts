import { http } from '@/lib/http'
import type { ApiResponse, RequesterDashboard, VendorDashboard, AppNotification } from '@/types/api'

export const dashboardService = {
  async getRequesterDashboard(): Promise<RequesterDashboard> {
    const res = await http.get<ApiResponse<RequesterDashboard>>('/requester/dashboard')
    return res.data.data
  },

  async getVendorDashboard(): Promise<VendorDashboard> {
    const res = await http.get<ApiResponse<VendorDashboard>>('/vendor/dashboard')
    return res.data.data
  },

  async getNotifications(): Promise<AppNotification[]> {
    const res = await http.get<ApiResponse<AppNotification[]>>('/notifications')
    return res.data.data
  },

  async markNotificationRead(id: number | string): Promise<void> {
    await http.post(`/notifications/${id}/read`)
  },

  async markAllNotificationsRead(): Promise<void> {
    await http.post('/notifications/read-all')
  },
}
