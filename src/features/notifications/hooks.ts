import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { notificationsService } from '@/services/notifications'
import { qk } from '@/lib/queryClient'

export function useNotificationsList() {
  return useQuery({
    queryKey: qk.notifications,
    queryFn: () => notificationsService.getNotifications(),
    staleTime: 15_000,
  })
}

export function useUnreadSummary(enabled = true) {
  return useQuery({
    queryKey: qk.unreadSummary,
    queryFn: () => notificationsService.getUnreadSummary(),
    enabled,
    refetchInterval: 30_000,
    staleTime: 10_000,
  })
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number | string) => notificationsService.markRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: qk.notifications })
      queryClient.invalidateQueries({ queryKey: qk.unreadSummary })
    },
  })
}

export function useMarkAllNotificationsRead() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => notificationsService.markAllRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: qk.notifications })
      queryClient.invalidateQueries({ queryKey: qk.unreadSummary })
    },
  })
}
