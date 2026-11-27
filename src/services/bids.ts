import { http } from '@/lib/http'
import type { Bid, Bidder, ApiResponse } from '@/types/api'

export interface PlaceBidPayload {
  jobId: number
  amount: number
  message?: string
}

export interface GetMyBidsParams {
  page?: number
  per_page?: number
}

export const bidsService = {
  async placeBid({ jobId, amount, message }: PlaceBidPayload): Promise<Bid> {
    const res = await http.post<ApiResponse<Bid>>(`/jobs/${jobId}/bids`, {
      amount,
      message,
    })
    return res.data.data
  },

  async getMyBids(params?: GetMyBidsParams): Promise<ApiResponse<Bid[]>> {
    const res = await http.get<ApiResponse<Bid[]>>('/my/bids', { params })
    return res.data
  },

  async getJobBids(jobId: number): Promise<Bid[]> {
    const res = await http.get<ApiResponse<Bid[]>>(`/jobs/${jobId}/bids`)
    return res.data.data
  },

  async getJobBidders(jobId: number): Promise<Bidder[]> {
    const res = await http.get<ApiResponse<Bidder[]>>(`/jobs/${jobId}/bidders`)
    return res.data.data
  },
}
