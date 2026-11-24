import { useNavigate } from 'react-router-dom'
import { JobForm } from '@/features/jobs/JobForm'
import { useCreateJob, usePublishJob } from '@/features/jobs/hooks'
import { PageHeader } from '@/components/shared/PageHeader'
import type { JobFormData } from '@/features/jobs/schemas'
import { toast } from 'sonner'

export function RequesterJobCreatePage() {
  const navigate = useNavigate()
  const createJobMutation = useCreateJob()
  const publishJobMutation = usePublishJob()

  const handleSaveDraft = async (data: JobFormData, file: File | null) => {
    try {
      const job = await createJobMutation.mutateAsync({
        ...data,
        reference_file: file,
      })
      toast.success('Draft pekerjaan berhasil disimpan!')
      navigate(`/requester/jobs/${job.id}`)
    } catch {
      toast.error('Gagal menyimpan draft pekerjaan.')
    }
  }

  const handlePublish = async (data: JobFormData, file: File | null) => {
    try {
      const job = await createJobMutation.mutateAsync({
        ...data,
        reference_file: file,
      })
      await publishJobMutation.mutateAsync(job.id)
      toast.success('Pekerjaan berhasil dipublikasikan dan lelang telah dibuka!')
      navigate(`/requester/jobs/${job.id}`)
    } catch {
      toast.error('Gagal mempublikasikan pekerjaan.')
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader
        title="Buat Pekerjaan Baru"
        description="Lengkapi rincian kebutuhan pekerjaan dan ketentuan lelang untuk mulai menerima penawaran harga dari vendor."
      />

      <JobForm
        onSubmitDraft={handleSaveDraft}
        onSubmitPublish={handlePublish}
        isSubmitting={createJobMutation.isPending || publishJobMutation.isPending}
      />
    </div>
  )
}
