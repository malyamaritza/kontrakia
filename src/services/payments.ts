import { http } from '@/lib/http'
import type { ApiResponse, Payment } from '@/types/api'

export const paymentsService = {
  async getContractPayments(contractId: number): Promise<Payment[]> {
    const res = await http.get<ApiResponse<Payment[]>>(`/contracts/${contractId}/payments`)
    return res.data.data
  },

  async recordPayment(contractId: number, data: FormData): Promise<Payment> {
    const res = await http.post<ApiResponse<Payment>>(`/contracts/${contractId}/payments`, data)
    return res.data.data
  },

  async confirmPayment(paymentId: number): Promise<Payment> {
    const res = await http.post<ApiResponse<Payment>>(`/payments/${paymentId}/confirm`)
    return res.data.data
  },

  async rejectPayment(paymentId: number, reason: string): Promise<Payment> {
    const res = await http.post<ApiResponse<Payment>>(`/payments/${paymentId}/reject`, { reason })
    return res.data.data
  },
}
