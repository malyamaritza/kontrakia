import { describe, it, expect } from 'vitest'
import { formatRupiah, estimateDp } from '@/lib/format'

describe('lib/format', () => {
  it('formats integer rupiah correctly', () => {
    expect(formatRupiah(1250000)).toBe('Rp1.250.000')
    expect(formatRupiah(0)).toBe('Rp0')
  })

  it('estimates 50/50 DP and final payment correctly for even and odd amounts', () => {
    const even = estimateDp(1000000)
    expect(even.dp).toBe(500000)
    expect(even.final).toBe(500000)
    expect(even.dp + even.final).toBe(1000000)

    const odd = estimateDp(1000001)
    expect(odd.dp).toBe(500000)
    expect(odd.final).toBe(500001)
    expect(odd.dp + odd.final).toBe(1000001)
  })
})
