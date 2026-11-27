import { describe, it, expect } from 'vitest'
import { normalizePhrase, phraseMatches, TYPED_CONFIRM } from './typedConfirm'

describe('typedConfirm', () => {
  it('normalizes whitespace, casing, and trailing period', () => {
    expect(normalizePhrase('  SAYA   menerima Vendor ini. ')).toBe('saya menerima vendor ini')
  })

  it('matches exact phrase regardless of extra spaces, casing, or trailing period', () => {
    const phrase = TYPED_CONFIRM.award_vendor.phrase
    expect(phraseMatches('saya menerima vendor ini', phrase)).toBe(true)
    expect(phraseMatches('  SAYA   menerima Vendor ini. ', phrase)).toBe(true)
  })

  it('rejects empty, partial, or wrong phrases', () => {
    const phrase = TYPED_CONFIRM.approve_contract.phrase
    expect(phraseMatches('', phrase)).toBe(false)
    expect(phraseMatches('saya menerima', phrase)).toBe(false)
    expect(phraseMatches('saya menerima vendor ini', phrase)).toBe(false)
  })
})
