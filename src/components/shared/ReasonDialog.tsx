import { useState } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Textarea } from '@/components/ui/Textarea'
import { FormField } from '@/components/ui/FormField'

export interface ReasonDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (reason: string) => void
  title: string
  description?: string
  label?: string
  placeholder?: string
  submitLabel?: string
  variant?: 'primary' | 'danger'
  isLoading?: boolean
  minChars?: number
}

export function ReasonDialog({
  isOpen,
  onClose,
  onSubmit,
  title,
  description,
  label = 'Alasan',
  placeholder = 'Tuliskan alasan lengkap minimal 10 karakter...',
  submitLabel = 'Kirim Alasan',
  variant = 'danger',
  isLoading = false,
  minChars = 10,
}: ReasonDialogProps) {
  const [reason, setReason] = useState('')
  const [touched, setTouched] = useState(false)

  const isInvalid = reason.trim().length < minChars
  const error = touched && isInvalid ? `Alasan wajib diisi minimal ${minChars} karakter.` : undefined

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (isInvalid) return
    onSubmit(reason.trim())
  }

  const handleClose = () => {
    setReason('')
    setTouched(false)
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={title} description={description} maxWidth="md">
      <form onSubmit={handleSubmit} className="space-y-4 mt-2">
        <FormField label={label} error={error} required>
          <Textarea
            value={reason}
            onChange={(e) => {
              setReason(e.target.value)
              if (!touched) setTouched(true)
            }}
            placeholder={placeholder}
            rows={4}
            isError={!!error}
          />
        </FormField>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-line">
          <Button
            type="button"
            variant="secondary"
            size="md"
            disabled={isLoading}
            onClick={handleClose}
          >
            Batal
          </Button>
          <Button
            type="submit"
            variant={variant}
            size="md"
            disabled={isInvalid || isLoading}
            isLoading={isLoading}
          >
            {submitLabel}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
