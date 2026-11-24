export const env = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  USE_MOCK: import.meta.env.VITE_USE_MOCK === 'true',
  DEV: import.meta.env.DEV,
  MODE: import.meta.env.MODE,
} as const
