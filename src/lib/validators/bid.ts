export interface BidHints {
  lower: number | null
  upper: number | null
}

export function getBidHints(job: {
  price_floor: number | null | undefined
  budget_max: number | null | undefined
  current_lowest_amount: number | null | undefined
}): BidHints {
  const upper =
    job.current_lowest_amount !== null && job.current_lowest_amount !== undefined
      ? job.current_lowest_amount - 1
      : job.budget_max ?? null
  const lower = job.price_floor ?? null
  return { lower, upper }
}
