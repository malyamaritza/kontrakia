import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { paymentsService } from '@/services/payments'
import { qk } from '@/lib/queryClient'
import type { Payment } from '@/types/api'

export function useContractPayments(contractId: number) {
  return useQuery<Payment[]>({
    queryKey: qk.payments(contractId),
    queryFn: () => paymentsService.getContractPayments(contractId),
    enabled: !!contractId,
    staleTime: 10_000,
  })
}

export function useRecordPayment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ contractId, data }: { contractId: number; data: FormData }) =>
      paymentsService.recordPayment(contractId, data),
    onSuccess: (payment) => {
      queryClient.invalidateQueries({ queryKey: qk.payments(payment.contract_id) })
      queryClient.invalidateQueries({ queryKey: qk.contract(payment.contract_id) })
      queryClient.invalidateQueries({ queryKey: ['contracts'] })
    },
  })
}

export function useConfirmPayment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (paymentId: number) => paymentsService.confirmPayment(paymentId),
    onSuccess: (payment) => {
      queryClient.invalidateQueries({ queryKey: qk.payments(payment.contract_id) })
      queryClient.invalidateQueries({ queryKey: qk.contract(payment.contract_id) })
      queryClient.invalidateQueries({ queryKey: ['contracts'] })
    },
  })
}

export function useRejectPayment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ paymentId, reason }: { paymentId: number; reason: string }) =>
      paymentsService.rejectPayment(paymentId, reason),
    onSuccess: (payment) => {
      queryClient.invalidateQueries({ queryKey: qk.payments(payment.contract_id) })
      queryClient.invalidateQueries({ queryKey: qk.contract(payment.contract_id) })
      queryClient.invalidateQueries({ queryKey: ['contracts'] })
    },
  })
}
