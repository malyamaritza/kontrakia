import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { profileSchema, type ProfileFormData } from '@/features/auth/schemas'
import { useMe, useUpdateProfile } from '@/features/auth/hooks'
import { applyFieldErrors } from '@/lib/errors'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { FormField } from '@/components/ui/FormField'
import { PageHeader } from '@/components/shared/PageHeader'
import { Spinner } from '@/components/ui/Spinner'
import { toast } from 'sonner'

export function ProfilePage() {
  const { data: user, isLoading } = useMe()
  const updateProfileMutation = useUpdateProfile()

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
  })

  useEffect(() => {
    if (user?.profile) {
      reset({
        display_name: user.profile.display_name,
        phone: user.profile.phone,
        address: user.profile.address || '',
        description: user.profile.description || '',
      })
    }
  }, [user, reset])

  if (isLoading || !user) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    )
  }

  const onSubmit = async (data: ProfileFormData) => {
    try {
      await updateProfileMutation.mutateAsync({
        display_name: data.display_name,
        phone: data.phone,
        address: data.address || null,
        description: data.description || null,
      })
      toast.success('Profil berhasil diperbarui!')
    } catch (err) {
      applyFieldErrors(err, setError)
      toast.error('Gagal memperbarui profil.')
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <PageHeader
        title="Profil Akun"
        description="Kelola informasi publik dan data kontak akun Anda."
      />

      <div className="bg-surface border border-line rounded-card p-6 md:p-8 space-y-6 shadow-xs">
        {/* Read-only account overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 border-b border-line text-sm">
          <div>
            <span className="text-xs font-semibold text-ink-soft">Nama Pengguna</span>
            <p className="font-semibold text-ink">{user.name}</p>
          </div>
          <div>
            <span className="text-xs font-semibold text-ink-soft">Alamat Email</span>
            <p className="font-semibold text-ink">{user.email}</p>
          </div>
          <div>
            <span className="text-xs font-semibold text-ink-soft">Peran Akun</span>
            <p className="font-semibold text-ink capitalize">
              {user.role === 'requester' ? 'Pencari Jasa' : 'Vendor'}
            </p>
          </div>
          <div>
            <span className="text-xs font-semibold text-ink-soft">Tipe Entitas</span>
            <p className="font-semibold text-ink capitalize">
              {user.profile.entity_type === 'individual' ? 'Perorangan' : 'Badan Usaha'}
            </p>
          </div>
        </div>

        {/* Edit Profile Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            label={user.profile.entity_type === 'individual' ? 'Nama Panggilan / Publik' : 'Nama Badan Usaha / Toko'}
            error={errors.display_name?.message}
            required
          >
            <Input {...register('display_name')} isError={!!errors.display_name} />
          </FormField>

          <FormField label="Nomor Telepon / WhatsApp" error={errors.phone?.message} required>
            <Input type="tel" {...register('phone')} isError={!!errors.phone} />
          </FormField>

          <FormField label="Kota / Area Alamat" error={errors.address?.message}>
            <Input {...register('address')} isError={!!errors.address} />
          </FormField>

          <FormField label="Deskripsi Profil" hint="Keterangan singkat mengenai keahlian atau bidang usaha Anda." error={errors.description?.message}>
            <Textarea rows={4} {...register('description')} isError={!!errors.description} />
          </FormField>

          <div className="pt-2 flex justify-end">
            <Button type="submit" variant="primary" size="md" isLoading={updateProfileMutation.isPending}>
              Simpan Perubahan
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
