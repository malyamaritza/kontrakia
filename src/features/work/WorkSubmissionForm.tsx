import { useState, useId } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { FileUpload } from '@/components/shared/FileUpload'
import { useSubmitWorkUpdate } from '@/features/contracts/hooks'
import { toast } from 'sonner'
import type { ContractStatus } from '@/types/api'
import { Send, CheckCircle2 } from 'lucide-react'

interface WorkSubmissionFormProps {
  contractId: number
  status: ContractStatus
  onSuccess?: () => void
}

export function WorkSubmissionForm({
  contractId,
  status,
  onSuccess,
}: WorkSubmissionFormProps) {
  const submitMutation = useSubmitWorkUpdate()
  const descId = useId()

  const defaultType = status === 'revision_requested' ? 'completion' : 'progress'
  const [updateType, setUpdateType] = useState<'progress' | 'completion'>(defaultType)
  const [description, setDescription] = useState('')
  const [attachment, setAttachment] = useState<File | null>(null)
  const [errors, setErrors] = useState<{ description?: string; attachment?: string }>({})

  const isCompletion = updateType === 'completion'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: { description?: string; attachment?: string } = {}
    if (description.trim().length < 10) {
      newErrors.description = 'Deskripsi wajib diisi minimal 10 karakter.'
    }
    if (isCompletion && !attachment) {
      newErrors.attachment = 'Lampiran berkas hasil pekerjaan wajib diunggah saat serah terima.'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})

    try {
      const formData = new FormData()
      formData.append('update_type', updateType)
      formData.append('description', description.trim())
      if (attachment) {
        formData.append('attachment', attachment)
      }

      await submitMutation.mutateAsync({ contractId, data: formData })

      toast.success(
        isCompletion
          ? 'Hasil pekerjaan berhasil diserahkan kepada Pencari Jasa!'
          : 'Pembaruan progres pengerjaan berhasil dikirim!'
      )

      setDescription('')
      setAttachment(null)
      onSuccess?.()
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Gagal mengirimkan pembaruan pekerjaan.'
      toast.error(msg)
    }
  }

  return (
    <Card className="p-6 space-y-5 border-brand-200 shadow-xs">
      <div className="border-b border-line pb-3">
        <h4 className="font-display font-bold text-base text-ink">
          {status === 'revision_requested'
            ? 'Kirim Ulang Hasil Pekerjaan (Revisi)'
            : 'Kirim Pembaruan atau Serahkan Hasil'}
        </h4>
        <p className="text-xs text-ink-soft mt-0.5">
          {isCompletion
            ? 'Serahkan hasil pekerjaan untuk ditinjau oleh Pencari Jasa.'
            : 'Bagikan informasi perkembangan pengerjaan berkala.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Pilihan Jenis Pengiriman */}
        {status !== 'revision_requested' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              onClick={() => {
                setUpdateType('progress')
                setErrors({})
              }}
              className={`p-3.5 rounded-card border cursor-pointer transition-all ${
                !isCompletion
                  ? 'border-brand-600 bg-brand-50/30'
                  : 'border-line bg-paper hover:border-line-strong'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-xs text-ink">Pembaruan Progres Berkala</span>
                {!isCompletion && <CheckCircle2 className="w-4 h-4 text-brand-600" />}
              </div>
              <p className="text-2xs text-ink-soft">
                Kirim catatan kemajuan kerja harian/mingguan (lampiran opsional).
              </p>
            </div>

            <div
              onClick={() => {
                setUpdateType('completion')
                setErrors({})
              }}
              className={`p-3.5 rounded-card border cursor-pointer transition-all ${
                isCompletion
                  ? 'border-brand-600 bg-brand-50/30'
                  : 'border-line bg-paper hover:border-line-strong'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-xs text-ink">Penyerahan Hasil Akhir</span>
                {isCompletion && <CheckCircle2 className="w-4 h-4 text-brand-600" />}
              </div>
              <p className="text-2xs text-ink-soft">
                Tandai pekerjaan selesai dan serahkan hasil (lampiran berkas wajib).
              </p>
            </div>
          </div>
        )}

        {isCompletion && (
          <div className="p-3 rounded-field bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              Dengan menyerahkan hasil pekerjaan, status kontrak akan beralih ke{' '}
              <strong>Menunggu Penerimaan</strong>. Pencari Jasa akan meninjau hasil Anda untuk
              diterima atau meminta perbaikan jika belum sesuai.
            </span>
          </div>
        )}

        {/* Deskripsi */}
        <div className="space-y-1.5">
          <label htmlFor={descId} className="block text-xs font-bold text-ink">
            {isCompletion ? 'Penjelasan Hasil Pekerjaan' : 'Catatan Progres Pengerjaan'}{' '}
            <span className="text-danger-fg">*</span>
          </label>
          <textarea
            id={descId}
            rows={4}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value)
              if (errors.description && e.target.value.trim().length >= 10) {
                setErrors((prev) => ({ ...prev, description: undefined }))
              }
            }}
            placeholder={
              isCompletion
                ? 'Jelaskan hasil pekerjaan yang telah Anda selesaikan, detail file yang dilampirkan, atau panduan penggunaan...'
                : 'Tuliskan perkembangan pekerjaan yang sedang Anda kerjakan saat ini...'
            }
            className={`w-full text-xs p-3 rounded-field border bg-paper text-ink focus:outline-none focus:ring-2 ${
              errors.description
                ? 'border-danger-fg focus:ring-danger-fg/20'
                : 'border-line focus:ring-brand-500/20'
            }`}
          />
          {errors.description && (
            <p className="text-xs text-danger-fg font-medium">{errors.description}</p>
          )}
        </div>

        {/* Lampiran Berkas */}
        <div>
          <FileUpload
            label={isCompletion ? 'Unggah Berkas Hasil Pekerjaan *' : 'Lampiran Pendukung (Opsional)'}
            hint="PDF, JPG, JPEG, PNG — maks 5 MB"
            value={attachment}
            onChange={(file) => {
              setAttachment(file)
              if (file && errors.attachment) {
                setErrors((prev) => ({ ...prev, attachment: undefined }))
              }
            }}
            error={errors.attachment}
          />
        </div>

        {/* Tombol Aksi */}
        <div className="flex justify-end pt-2">
          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={submitMutation.isPending}
            className="flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" />
            <span>{isCompletion ? 'Serahkan Hasil Pekerjaan' : 'Kirim Pembaruan'}</span>
          </Button>
        </div>
      </form>
    </Card>
  )
}
