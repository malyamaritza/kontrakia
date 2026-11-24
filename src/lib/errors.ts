import type { UseFormSetError, FieldValues, Path } from 'react-hook-form'
import type { ApiError } from '@/types/api'

export const ERROR_CODE_MESSAGES: Record<string, string> = {
  BID_NOT_VALID: 'Penawaran tidak memenuhi aturan lelang.',
  BID_NOT_LOWER_THAN_CURRENT_LOWEST: 'Penawaran harus lebih rendah dari harga terendah saat ini.',
  BID_BELOW_PRICE_FLOOR: 'Penawaran di bawah harga batas bawah.',
  BID_ABOVE_BUDGET_MAX: 'Penawaran melebihi batas harga maksimum.',
  AUCTION_CLOSED: 'Lelang sudah ditutup.',
  OWN_JOB_FORBIDDEN: 'Anda tidak dapat menawar pekerjaan sendiri.',
  INVALID_STATE: 'Status data sudah berubah. Muat ulang halaman.',
}

export class AppApiError extends Error {
  status: number
  errorCode?: string
  fieldErrors?: Record<string, string[]>
  raw: ApiError

  constructor(status: number, data?: ApiError) {
    const fallbackMessage =
      (data?.error_code && ERROR_CODE_MESSAGES[data.error_code]) ||
      data?.message ||
      'Terjadi kesalahan saat memproses permintaan.'

    super(fallbackMessage)
    this.name = 'AppApiError'
    this.status = status
    this.errorCode = data?.error_code
    this.fieldErrors = data?.errors
    this.raw = data || { message: fallbackMessage }
  }
}

export function normalizeError(error: unknown): AppApiError {
  if (error instanceof AppApiError) {
    return error
  }

  // Axios error or generic error
  const maybeAxios = error as {
    response?: {
      status: number
      data?: ApiError
    }
    message?: string
  }

  if (maybeAxios?.response) {
    return new AppApiError(maybeAxios.response.status, maybeAxios.response.data)
  }

  return new AppApiError(0, {
    message: maybeAxios?.message || 'Terjadi kesalahan jaringan atau server tidak dapat dihubungi.',
  })
}

export function applyFieldErrors<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>
): void {
  const normalized = normalizeError(error)
  if (normalized.fieldErrors) {
    for (const [field, messages] of Object.entries(normalized.fieldErrors)) {
      if (messages && messages.length > 0) {
        setError(field as Path<T>, {
          type: 'server',
          message: messages[0],
        })
      }
    }
  }
}
