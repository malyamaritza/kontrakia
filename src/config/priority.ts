export const URGENCY_THRESHOLDS_MS = {
  CRITICAL_DUE_MS: 60 * 60 * 1000,         // < 1 jam
  TODAY_DUE_MS: 24 * 60 * 60 * 1000,       // < 24 jam
  SOON_DUE_MS: 7 * 24 * 60 * 60 * 1000,    // <= 7 hari
  CRITICAL_AGE_MS: 48 * 60 * 60 * 1000,    // menunggu >= 48 jam
  TODAY_AGE_MS: 12 * 60 * 60 * 1000,       // menunggu >= 12 jam
} as const

export type Urgency = 'critical' | 'today' | 'soon' | 'calm'
export type Importance = 'money' | 'commitment' | 'progress' | 'info'

export const URGENCY_ORDER: Record<Urgency, number> = {
  critical: 0,
  today: 1,
  soon: 2,
  calm: 3,
}

export const IMPORTANCE_ORDER: Record<Importance, number> = {
  money: 0,
  commitment: 1,
  progress: 2,
  info: 3,
}

export const URGENCY_LABEL: Record<Urgency, string> = {
  critical: 'Segera',
  today: 'Hari ini',
  soon: 'Beberapa hari',
  calm: 'Santai',
}

export const IMPORTANCE_LABEL: Record<Importance, string> = {
  money: 'Menyangkut uang',
  commitment: 'Mengikat kerja sama',
  progress: 'Kemajuan pekerjaan',
  info: 'Informasi',
}
