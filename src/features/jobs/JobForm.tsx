import { useState } from 'react'
import { useForm, Controller, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { jobFormSchema, type JobFormData } from '@/features/jobs/schemas'
import { getCategoryHint } from '@/features/jobs/categoryHints'
import { useCategories } from '@/features/jobs/hooks'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Select } from '@/components/ui/Select'
import { FormField } from '@/components/ui/FormField'
import { MoneyInput } from '@/components/ui/MoneyInput'
import { FileUpload } from '@/components/shared/FileUpload'
import { Card } from '@/components/ui/Card'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { cn } from '@/lib/cn'
import type { Job } from '@/types/api'

export interface JobFormProps {
  initialJob?: Job
  onSubmitDraft: (data: JobFormData, file: File | null) => Promise<void>
  onSubmitPublish?: (data: JobFormData, file: File | null) => Promise<void>
  isSubmitting?: boolean
}

export function JobForm({
  initialJob,
  onSubmitDraft,
  onSubmitPublish,
  isSubmitting = false,
}: JobFormProps) {
  const { data: categories } = useCategories()
  const [file, setFile] = useState<File | null>(null)
  const [confirmPublishOpen, setConfirmPublishOpen] = useState(false)
  const [pendingFormData, setPendingFormData] = useState<JobFormData | null>(null)

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<JobFormData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(jobFormSchema) as any,
    defaultValues: {
      title: initialJob?.title || '',
      category_id: initialJob?.category_id || 1,
      description: initialJob?.description || '',
      scope_of_work: initialJob?.scope_of_work || '',
      quantity: initialJob?.quantity || undefined,
      location: initialJob?.location || '',
      deadline: initialJob?.deadline ? initialJob.deadline.split('T')[0] : '',
      budget_max: initialJob?.budget_max || undefined,
      price_floor: initialJob?.price_floor || 100000,
      ends_at: initialJob?.ends_at
        ? new Date(initialJob.ends_at).toISOString().slice(0, 16)
        : '',
      payment_scheme:
        initialJob?.payment_scheme === 'dp_percentage' || (initialJob?.payment_scheme as string) === 'dp_50_50'
          ? 'dp_percentage'
          : 'full_after_completion',
    },
  })

  const selectedCategory = useWatch({ control, name: 'category_id' })
  const paymentScheme = useWatch({ control, name: 'payment_scheme' })
  const categoryHint = getCategoryHint(selectedCategory)

  const onDraftClick = (data: JobFormData) => {
    onSubmitDraft(data, file)
  }

  const onPublishTrigger = (data: JobFormData) => {
    setPendingFormData(data)
    setConfirmPublishOpen(true)
  }

  const handleConfirmPublish = async () => {
    if (pendingFormData && onSubmitPublish) {
      setConfirmPublishOpen(false)
      await onSubmitPublish(pendingFormData, file)
    }
  }

  return (
    <>
      <form className="space-y-8">
        {/* Informasi Utama */}
        <Card className="p-6 md:p-8 space-y-6">
          <h3 className="font-display font-bold text-lg text-ink">1. Informasi Pekerjaan</h3>

          <FormField
            label="Judul Pekerjaan"
            error={errors.title?.message}
            hint="Contoh: Penyediaan 50 nasi kotak untuk rapat"
            required
          >
            <Input
              placeholder="Tuliskan judul pekerjaan yang jelas dan padat"
              {...register('title')}
              isError={!!errors.title}
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Kategori Jasa" error={errors.category_id?.message} required>
              <Select {...register('category_id', { valueAsNumber: true })} isError={!!errors.category_id}>
                {categories?.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </Select>
            </FormField>

            <FormField label="Lokasi / Area Pengerjaan" error={errors.location?.message} required>
              <Input
                placeholder="Contoh: Bandung atau Online"
                {...register('location')}
                isError={!!errors.location}
              />
            </FormField>
          </div>

          <FormField
            label="Deskripsi Kebutuhan"
            error={errors.description?.message}
            hint={categoryHint}
            required
          >
            <Textarea
              rows={4}
              placeholder="Jelaskan kebutuhan pekerjaan Anda secara mendalam..."
              {...register('description')}
              isError={!!errors.description}
            />
          </FormField>

          <FormField
            label="Ruang Lingkup Pekerjaan"
            error={errors.scope_of_work?.message}
            hint="Batasan tugas yang harus diselesaikan oleh Vendor."
            required
          >
            <Textarea
              rows={4}
              placeholder="Contoh: Menyiapkan dan mengirim 50 kotak ke lokasi sesuai menu yang disepakati..."
              {...register('scope_of_work')}
              isError={!!errors.scope_of_work}
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Jumlah / Volume (Opsional)" error={errors.quantity?.message}>
              <Input
                type="number"
                placeholder="Contoh: 50"
                {...register('quantity', { valueAsNumber: true })}
                isError={!!errors.quantity}
              />
            </FormField>

            <FormField label="Tenggat Waktu Selesai (Deadline)" error={errors.deadline?.message} required>
              <Input
                type="date"
                {...register('deadline')}
                isError={!!errors.deadline}
              />
            </FormField>
          </div>
        </Card>

        {/* Aturan Lelang & Harga */}
        <Card className="p-6 md:p-8 space-y-6">
          <h3 className="font-display font-bold text-lg text-ink">2. Ketentuan Lelang & Batas Harga</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <FormField
              label="Harga Batas Bawah (Price Floor)"
              hint="Penawaran vendor tidak boleh lebih rendah dari angka ini (wajib > Rp0)."
              error={errors.price_floor?.message}
              required
            >
              <Controller
                name="price_floor"
                control={control}
                render={({ field }) => (
                  <MoneyInput
                    value={field.value}
                    onChange={field.onChange}
                    isError={!!errors.price_floor}
                  />
                )}
              />
            </FormField>

            <FormField
              label="Batas Anggaran Tertinggi (Opsional)"
              hint="Batas atas maksimal yang Anda sediakan (harus ≥ batas bawah)."
              error={errors.budget_max?.message}
            >
              <Controller
                name="budget_max"
                control={control}
                render={({ field }) => (
                  <MoneyInput
                    value={field.value || null}
                    onChange={field.onChange}
                    isError={!!errors.budget_max}
                  />
                )}
              />
            </FormField>
          </div>

          <FormField
            label="Batas Waktu Penutupan Lelang (Ends At)"
            hint="Waktu terakhir vendor dapat mengajukan penawaran harga."
            error={errors.ends_at?.message}
            required
          >
            <Input
              type="datetime-local"
              {...register('ends_at')}
              isError={!!errors.ends_at}
            />
          </FormField>
        </Card>

        {/* Skema & Lampiran */}
        <Card className="p-6 md:p-8 space-y-6">
          <h3 className="font-display font-bold text-lg text-ink">3. Skema Pembayaran & Lampiran</h3>

          <div>
            <label className="block text-sm font-semibold text-ink mb-2">Pilih Skema Pembayaran</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label
                className={cn(
                  'flex items-start gap-3 p-4 rounded-field border cursor-pointer transition-colors',
                  paymentScheme === 'full_after_completion'
                    ? 'border-brand-600 bg-brand-50/50'
                    : 'border-line bg-surface hover:bg-paper'
                )}
              >
                <input
                  type="radio"
                  value="full_after_completion"
                  className="mt-1"
                  {...register('payment_scheme')}
                />
                <div>
                  <h4 className="font-bold text-sm text-ink">Pelunasan 100% Setelah Selesai</h4>
                  <p className="text-xs text-ink-soft mt-0.5">
                    Ditransfer satu kali secara penuh setelah hasil pekerjaan selesai diperiksa.
                  </p>
                </div>
              </label>

              <label
                className={cn(
                  'flex items-start gap-3 p-4 rounded-field border cursor-pointer transition-colors',
                  paymentScheme === 'dp_percentage'
                    ? 'border-brand-600 bg-brand-50/50'
                    : 'border-line bg-surface hover:bg-paper'
                )}
              >
                <input
                  type="radio"
                  value="dp_percentage"
                  className="mt-1"
                  {...register('payment_scheme')}
                />
                <div>
                  <h4 className="font-bold text-sm text-ink">Uang Muka (DP) + Pelunasan</h4>
                  <p className="text-xs text-ink-soft mt-0.5">
                    DP ditentukan saat memilih vendor, pelunasan sisanya setelah hasil diterima.
                  </p>
                </div>
              </label>
            </div>
          </div>

          <FileUpload
            value={file}
            onChange={setFile}
            label="Lampiran Referensi Tambahan (Opsional)"
            hint="Format PDF, JPG, PNG — maksimal 5 MB"
          />
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-4 pt-2">
          <Button
            type="button"
            variant="secondary"
            size="lg"
            isLoading={isSubmitting}
            onClick={handleSubmit(onDraftClick)}
          >
            Simpan Sebagai Draft
          </Button>

          {onSubmitPublish && (
            <Button
              type="button"
              variant="primary"
              size="lg"
              isLoading={isSubmitting}
              onClick={handleSubmit(onPublishTrigger)}
            >
              Publikasikan Lelang
            </Button>
          )}
        </div>
      </form>

      <ConfirmDialog
        isOpen={confirmPublishOpen}
        onClose={() => setConfirmPublishOpen(false)}
        onConfirm={handleConfirmPublish}
        title="Publikasikan Pekerjaan Sekarang?"
        description="Setelah dipublikasikan, lelang akan dibuka untuk umum. Ruang lingkup dan ketentuan harga batas bawah tidak dapat diubah kembali."
        confirmLabel="Ya, Publikasikan"
      />
    </>
  )
}
