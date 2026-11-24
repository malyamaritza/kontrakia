import { describe, it, expect } from 'vitest'
import { normalizeError, applyFieldErrors } from '@/lib/errors'

describe('lib/errors', () => {
  it('maps 422 error to field errors', () => {
    const error = {
      response: {
        status: 422,
        data: {
          message: 'Data tidak valid',
          errors: {
            amount: ['Nominal harus diisi', 'Nominal terlalu kecil'],
          },
        },
      },
    }

    const normalized = normalizeError(error)
    expect(normalized.status).toBe(422)
    expect(normalized.message).toBe('Data tidak valid')
    expect(normalized.fieldErrors?.amount).toEqual(['Nominal harus diisi', 'Nominal terlalu kecil'])

    const fieldErrorsMock: Record<string, string> = {}
    const setErrorMock = (field: string, errorObj: { message?: string }) => {
      fieldErrorsMock[field] = errorObj.message || ''
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    applyFieldErrors(error, setErrorMock as any)
    expect(fieldErrorsMock.amount).toBe('Nominal harus diisi')
  })
})
