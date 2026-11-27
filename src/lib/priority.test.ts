import { describe, it, expect } from 'vitest'
import { getUrgency, getImportance, sortActionItems, type ActionItem } from './priority'

const NOW = Date.parse('2026-11-27T12:00:00Z')

describe('priority utilities', () => {
  it('computes critical urgency when due in < 1 hour or waiting >= 48 hours', () => {
    const dueSoon: ActionItem = {
      id: '1',
      kind: 'auction_closing',
      title: 'Lelang cepat',
      due_at: new Date(NOW + 45 * 60 * 1000).toISOString(),
      since: null,
      href: '/requester/jobs/1',
    }
    const waitedLong: ActionItem = {
      id: '2',
      kind: 'confirm_payment',
      title: 'Konfirmasi DP',
      due_at: null,
      since: new Date(NOW - 50 * 3600 * 1000).toISOString(),
      href: '/vendor/contracts/1',
    }
    expect(getUrgency(dueSoon, NOW)).toBe('critical')
    expect(getUrgency(waitedLong, NOW)).toBe('critical')
  })

  it('computes today urgency when waiting >= 12 hours and enforces minimum today for fix_revision', () => {
    const waited14h: ActionItem = {
      id: '3',
      kind: 'confirm_payment',
      title: 'Konfirmasi DP',
      due_at: null,
      since: new Date(NOW - 14 * 3600 * 1000).toISOString(),
      href: '/vendor/contracts/2',
    }
    const revisionFar: ActionItem = {
      id: '4',
      kind: 'fix_revision',
      title: 'Perbaiki desain',
      due_at: new Date(NOW + 10 * 24 * 3600 * 1000).toISOString(),
      since: null,
      href: '/vendor/contracts/3',
    }
    expect(getUrgency(waited14h, NOW)).toBe('today')
    expect(getUrgency(revisionFar, NOW)).toBe('today')
  })

  it('sorts by urgency first, then by importance (money > commitment > progress > info)', () => {
    const items: ActionItem[] = [
      {
        id: 'info',
        kind: 'auction_closing',
        title: 'Info lelang',
        due_at: new Date(NOW + 12 * 3600 * 1000).toISOString(),
        since: null,
        href: '/1',
      },
      {
        id: 'money',
        kind: 'confirm_payment',
        title: 'Konfirmasi uang',
        due_at: null,
        since: new Date(NOW - 15 * 3600 * 1000).toISOString(),
        href: '/2',
      },
      {
        id: 'critical-info',
        kind: 'auction_closing',
        title: 'Tutup 30 menit',
        due_at: new Date(NOW + 30 * 60 * 1000).toISOString(),
        since: null,
        href: '/3',
      },
      {
        id: 'commit',
        kind: 'approve_contract',
        title: 'Setujui kontrak',
        due_at: null,
        since: new Date(NOW - 16 * 3600 * 1000).toISOString(),
        href: '/4',
      },
    ]

    const sorted = sortActionItems(items, NOW)
    expect(sorted.map((i) => i.id)).toEqual(['critical-info', 'money', 'commit', 'info'])
    expect(getImportance('confirm_payment')).toBe('money')
    expect(getImportance('approve_contract')).toBe('commitment')
    expect(getImportance('send_result')).toBe('progress')
    expect(getImportance('auction_closing')).toBe('info')
  })
})
