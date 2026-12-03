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
import { JobCard } from '@/features/jobs/JobCard'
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
  const [defaultDates] = useState(() => ({
    deadline: new Date(Date.now() + 7 * 86400_000).toISOString().split('T')[0],
    endsAt: new Date(Date.now() + 3 * 86400_000).toISOString(),
    createdAt: new Date().toISOString(),
  }))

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
        initialJob?.payment_scheme === 'dp_percentage'
          ? 'dp_percentage'
          : 'full_after_completion',
    },
  })

  const watchedValues = useWatch({ control })
  const selectedCategory = watchedValues.category_id ?? 1
  const paymentScheme = watchedValues.payment_scheme ?? 'full_after_completion'
  const categoryHint = getCategoryHint(selectedCategory)
  const selectedCategoryObj = categories?.find((c) => c.id === Number(selectedCategory))

  const previewJob: Job = {
    id: initialJob?.id ?? 0,
    requester_id: initialJob?.requester_id ?? 0,
    category_id: Number(selectedCategory) || 1,
    category: selectedCategoryObj ?? { id: 1, name: 'Kategori Jasa' },
    title: watchedValues.title?.trim() || 'Judul pekerjaan Anda akan tampil di sini',
    description: watchedValues.description?.trim() || 'Deskripsi kebutuhan pekerjaan akan terlihat di halaman detail.',
    scope_of_work:
      watchedValues.scope_of_work?.trim() ||
      watchedValues.description?.trim() ||
      'Ringkasan ruang lingkup pekerjaan akan tampil untuk menarik penawaran vendor.',
    quantity: watchedValues.quantity || null,
    location: watchedValues.location?.trim() || 'Lokasi pengerjaan',
    deadline: watchedValues.deadline || defaultDates.deadline,
    budget_max: watchedValues.budget_max || null,
    price_floor: watchedValues.price_floor || 100000,
    payment_scheme: paymentScheme,
    status: 'open',
    ends_at: watchedValues.ends_at
      ? new Date(watchedValues.ends_at).toISOString()
      : defaultDates.endsAt,
    reference_file_url: initialJob?.reference_file_url ?? null,
    cancellation_reason: null,
    created_at: initialJob?.created_at ?? defaultDates.createdAt,
    bids_count: initialJob?.bids_count ?? 0,
    current_lowest_amount: initialJob?.current_lowest_amount ?? null,
  }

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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form className="lg:col-span-7 space-y-6">
          {/* 1. Pekerjaan */}
          <Card className="p-6 md:p-7 space-y-5">
            <div className="border-b border-line pb-3">
              <h3 className="font-display font-semibold text-base text-ink">1. Pekerjaan</h3>
              <p className="text-xs text-ink-soft mt-0.5">
                Jelaskan jenis jasa, kebutuhan utama, dan batasan pekerjaan yang diharapkan.
              </p>
            </div>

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

              <FormField label="Jumlah / Volume (Opsional)" error={errors.quantity?.message}>
                <Input
                  type="number"
                  placeholder="Contoh: 50"
                  {...register('quantity', { valueAsNumber: true })}
                  isError={!!errors.quantity}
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
          </Card>

          {/* 2. Lokasi & waktu */}
          <Card className="p-6 md:p-7 space-y-5">
            <div className="border-b border-line pb-3">
              <h3 className="font-display font-semibold text-base text-ink">2. Lokasi & waktu</h3>
              <p className="text-xs text-ink-soft mt-0.5">
                Tentukan area pengerjaan, tenggat selesai, dan batas waktu penerimaan penawaran.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Lokasi / Area Pengerjaan" error={errors.location?.message} required>
                <Input
                  placeholder="Contoh: Bandung atau Online"
                  {...register('location')}
                  isError={!!errors.location}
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

          {/* 3. Harga & lelang */}
          <Card className="p-6 md:p-7 space-y-5">
            <div className="border-b border-line pb-3">
              <h3 className="font-display font-semibold text-base text-ink">3. Harga & lelang</h3>
              <p className="text-xs text-ink-soft mt-0.5">
                Atur batas harga penawaran dan skema pembayaran manual yang disepakati.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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

            <div>
              <label className="block text-sm font-semibold text-ink mb-2">Pilih Skema Pembayaran</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label
                  className={cn(
                    'flex items-start gap-3 p-4 rounded-field border cursor-pointer transition-colors',
                    paymentScheme === 'full_after_completion'
                      ? 'border-accent bg-accent/5'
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
                      ? 'border-accent bg-accent/5'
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
          </Card>

          {/* 4. Lampiran */}
          <Card className="p-6 md:p-7 space-y-4">
            <div className="border-b border-line pb-3">
              <h3 className="font-display font-semibold text-base text-ink">4. Lampiran</h3>
              <p className="text-xs text-ink-soft mt-0.5">
                Tambahkan referensi desain, contoh menu, atau spesifikasi pendukung bila ada.
              </p>
            </div>

            <FileUpload
              value={file}
              onChange={setFile}
              label="Lampiran Referensi Tambahan (Opsional)"
              hint="Format PDF, JPG, PNG — maksimal 5 MB"
            />
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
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

        {/* Pratinjau tampilan di katalog */}
        <aside className="lg:col-span-5 lg:sticky lg:top-6 space-y-3" aria-label="Pratinjau tampilan di katalog">
          <div className="rounded-card border border-line bg-surface p-4 space-y-3">
            <div>
              <h3 className="font-display font-semibold text-sm text-ink">
                Tampilan di katalog
              </h3>
              <p className="text-xs text-ink-soft mt-0.5">
                Pratinjau langsung kartu lelang yang dilihat vendor di katalog publik.
              </p>
            </div>
            <div className="pointer-events-none select-none" aria-hidden="true">
              <JobCard job={previewJob} />
            </div>
          </div>
        </aside>
      </div>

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
