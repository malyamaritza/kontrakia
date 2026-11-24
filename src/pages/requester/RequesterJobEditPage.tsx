import { useParams, useNavigate } from 'react-router-dom'
import { useJob, useUpdateJob } from '@/features/jobs/hooks'
import { JobForm } from '@/features/jobs/JobForm'
import { PageHeader } from '@/components/shared/PageHeader'
import { Spinner } from '@/components/ui/Spinner'
import { NotFoundState } from '@/components/shared/StateComponents'
import type { JobFormData } from '@/features/jobs/schemas'
import { toast } from 'sonner'

export function RequesterJobEditPage() {
  const { id } = useParams<{ id: string }>()
  const jobId = parseInt(id || '0', 10)
  const navigate = useNavigate()
  const { data: job, isLoading, isError } = useJob(jobId)
  const updateJobMutation = useUpdateJob()

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    )
  }

  if (isError || !job) {
    return (
      <NotFoundState
        title="Pekerjaan Tidak Ditemukan"
        description="Pekerjaan yang ingin Anda edit tidak tersedia."
        action={{ label: 'Kembali ke Daftar', onClick: () => navigate('/requester/jobs') }}
      />
    )
  }

  if (job.status !== 'draft') {
    return (
      <div className="border border-warning-fg/30 rounded-card p-8 bg-warning-bg/20 text-center space-y-3 max-w-xl mx-auto my-12">
        <h3 className="font-display font-bold text-lg text-ink">Pekerjaan Tidak Dapat Diedit</h3>
        <p className="text-sm text-ink-soft">
          Hanya pekerjaan berstatus <strong>Draft</strong> yang dapat diubah. Pekerjaan ini telah memiliki status <strong>{job.status}</strong>.
        </p>
        <button
          type="button"
          onClick={() => navigate(`/requester/jobs/${job.id}`)}
          className="text-sm font-semibold text-brand-600 hover:underline cursor-pointer"
        >
          Lihat Detail Pekerjaan
        </button>
      </div>
    )
  }

  const handleUpdateDraft = async (data: JobFormData) => {
    try {
      await updateJobMutation.mutateAsync({
        id: job.id,
        payload: data,
      })
      toast.success('Draft pekerjaan berhasil diperbarui!')
      navigate(`/requester/jobs/${job.id}`)
    } catch {
      toast.error('Gagal memperbarui draft pekerjaan.')
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader
        title={`Edit Draft: ${job.title}`}
        description="Perbarui informasi rincian pekerjaan dan batasan lelang sebelum dipublikasikan."
      />

      <JobForm
        initialJob={job}
        onSubmitDraft={handleUpdateDraft}
        isSubmitting={updateJobMutation.isPending}
      />
    </div>
  )
}
