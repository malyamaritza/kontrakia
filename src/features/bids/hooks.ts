import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { bidsService, type PlaceBidPayload, type GetMyBidsParams } from '@/services/bids'
import { qk } from '@/lib/queryClient'
import type { Bid, Bidder } from '@/types/api'

export function useMyBids(params?: GetMyBidsParams) {
  return useQuery({
    queryKey: qk.myBids(params),
    queryFn: () => bidsService.getMyBids(params),
    staleTime: 15_000,
  })
}

export function useJobBids(jobId: number, enabled = true) {
  return useQuery<Bid[]>({
    queryKey: qk.jobBids(jobId),
    queryFn: () => bidsService.getJobBids(jobId),
    enabled,
    staleTime: 10_000,
  })
}

export function useBidders(jobId: number, isOpen = false, enabled = true) {
  return useQuery<Bidder[]>({
    queryKey: qk.jobBidders(jobId),
    queryFn: () => bidsService.getJobBidders(jobId),
    enabled: enabled && jobId > 0,
    refetchInterval: isOpen ? 10_000 : false,
    staleTime: 5_000,
  })
}

export function usePlaceBid() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: PlaceBidPayload) => bidsService.placeBid(payload),
    onSuccess: (bid) => {
      queryClient.invalidateQueries({ queryKey: qk.job(bid.job_id) })
      queryClient.invalidateQueries({ queryKey: qk.jobBids(bid.job_id) })
      queryClient.invalidateQueries({ queryKey: qk.jobBidders(bid.job_id) })
      queryClient.invalidateQueries({ queryKey: ['my-bids'] })
    },
  })
}
