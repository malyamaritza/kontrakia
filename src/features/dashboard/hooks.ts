import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { dashboardService } from '@/services/dashboard'
import { qk } from '@/lib/queryClient'
import type { RequesterDashboard, VendorDashboard, AppNotification } from '@/types/api'

export function useRequesterDashboard() {
  return useQuery<RequesterDashboard>({
    queryKey: qk.dashboard('requester'),
    queryFn: () => dashboardService.getRequesterDashboard(),
    staleTime: 15_000,
  })
}

export function useVendorDashboard() {
  return useQuery<VendorDashboard>({
    queryKey: qk.dashboard('vendor'),
    queryFn: () => dashboardService.getVendorDashboard(),
    staleTime: 15_000,
  })
}

export function useNotifications() {
  return useQuery<AppNotification[]>({
    queryKey: qk.notifications,
    queryFn: () => dashboardService.getNotifications(),
    staleTime: 10_000,
  })
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number | string) => dashboardService.markNotificationRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: qk.notifications })
    },
  })
}

export function useMarkAllNotificationsRead() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => dashboardService.markAllNotificationsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: qk.notifications })
    },
  })
}
