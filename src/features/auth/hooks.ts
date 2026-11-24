import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { authService, type LoginParams, type RegisterParams } from '@/services/auth'
import { qk } from '@/lib/queryClient'
import type { Me, Profile } from '@/types/api'

export function useMe() {
  return useQuery<Me>({
    queryKey: qk.me,
    queryFn: () => authService.getMe(),
    staleTime: 60_000,
  })
}

export function useLogin() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (params: LoginParams) => authService.login(params),
    onSuccess: (user) => {
      queryClient.setQueryData(qk.me, user)
    },
  })
}

export function useRegister() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (params: RegisterParams) => authService.register(params),
    onSuccess: (user) => {
      queryClient.setQueryData(qk.me, user)
    },
  })
}

export function useLogout() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      queryClient.clear()
    },
  })
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (profile: Partial<Profile>) => authService.updateProfile(profile),
    onSuccess: (user) => {
      queryClient.setQueryData(qk.me, user)
    },
  })
}
