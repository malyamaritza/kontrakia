export const TYPED_CONFIRM = {
  award_vendor: {
    enabled: true,
    phrase: 'saya menerima vendor ini',
    blockPaste: true,
  },
  approve_contract: {
    enabled: true,
    phrase: 'saya menerima kontrak ini',
    blockPaste: true,
  },
  accept_completion: {
    enabled: false,
    phrase: 'saya menerima hasil pekerjaan ini',
    blockPaste: true,
  },
  confirm_payment: {
    enabled: false,
    phrase: 'saya sudah menerima pembayaran ini',
    blockPaste: true,
  },
} as const

export type TypedConfirmKey = keyof typeof TYPED_CONFIRM

export const normalizePhrase = (s: string): string =>
  s.trim().toLowerCase().replace(/\s+/g, ' ').replace(/\.$/, '')

export const phraseMatches = (input: string, phrase: string): boolean =>
  normalizePhrase(input) === normalizePhrase(phrase)
