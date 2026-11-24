import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema, type RegisterFormData } from '@/features/auth/schemas'
import { useRegister } from '@/features/auth/hooks'
import { applyFieldErrors } from '@/lib/errors'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { FormField } from '@/components/ui/FormField'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/cn'
import { toast } from 'sonner'
import { UserCheck, Briefcase, User, Building2 } from 'lucide-react'

export function RegisterPage() {
  const navigate = useNavigate()
  const registerMutation = useRegister()
  const [role, setRole] = useState<'requester' | 'vendor'>('requester')
  const [entityType, setEntityType] = useState<'individual' | 'business'>('individual')

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: 'requester',
      entity_type: 'individual',
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
      display_name: '',
      phone: '',
      address: '',
      description: '',
    },
  })

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const user = await registerMutation.mutateAsync({
        ...data,
        role,
        entity_type: entityType,
      })
      toast.success('Pendaftaran akun berhasil!')
      const target = user.role === 'requester' ? '/requester/dashboard' : '/vendor/dashboard'
      navigate(target, { replace: true })
    } catch (err) {
      applyFieldErrors(err, setError)
      toast.error('Gagal mendaftar akun. Periksa kembali form isian Anda.')
    }
  }

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full space-y-8 bg-surface border border-line rounded-card p-6 sm:p-10 shadow-sm">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-ink text-center tracking-tight">
            Daftar Akun Baru
          </h1>
          <p className="mt-2 text-center text-sm text-ink-soft">
            Mulai lelang kebutuhan jasa Anda atau ajukan penawaran terbaik.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* 1. Pilih Peran */}
          <div>
            <label className="block text-sm font-semibold text-ink mb-2">1. Pilih Peran Anda</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Card
                clickable
                onClick={() => setRole('requester')}
                className={cn(
                  'p-4 border-2 flex items-start gap-3 transition-colors',
                  role === 'requester' ? 'border-brand-600 bg-brand-50/50' : 'border-line'
                )}
              >
                <div className="p-2 rounded-field bg-brand-50 text-brand-600 shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-ink">Pencari Jasa</h4>
                  <p className="text-xs text-ink-soft mt-0.5">Saya butuh pekerjaan/jasa dikerjakan.</p>
                </div>
              </Card>

              <Card
                clickable
                onClick={() => setRole('vendor')}
                className={cn(
                  'p-4 border-2 flex items-start gap-3 transition-colors',
                  role === 'vendor' ? 'border-brand-600 bg-brand-50/50' : 'border-line'
                )}
              >
                <div className="p-2 rounded-field bg-brand-50 text-brand-600 shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-ink">Vendor</h4>
                  <p className="text-xs text-ink-soft mt-0.5">Saya menawarkan jasa dan pekerjaan.</p>
                </div>
              </Card>
            </div>
          </div>

          {/* 2. Pilih Jenis Profil */}
          <div>
            <label className="block text-sm font-semibold text-ink mb-2">2. Jenis Profil</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setEntityType('individual')}
                className={cn(
                  'flex items-center justify-center gap-2 py-2.5 px-4 rounded-field border text-sm font-semibold transition-colors cursor-pointer',
                  entityType === 'individual'
                    ? 'border-brand-600 bg-brand-50 text-brand-700'
                    : 'border-line bg-surface text-ink hover:bg-paper'
                )}
              >
                <User className="w-4 h-4" />
                <span>Perorangan</span>
              </button>

              <button
                type="button"
                onClick={() => setEntityType('business')}
                className={cn(
                  'flex items-center justify-center gap-2 py-2.5 px-4 rounded-field border text-sm font-semibold transition-colors cursor-pointer',
                  entityType === 'business'
                    ? 'border-brand-600 bg-brand-50 text-brand-700'
                    : 'border-line bg-surface text-ink hover:bg-paper'
                )}
              >
                <Building2 className="w-4 h-4" />
                <span>Badan Usaha</span>
              </button>
            </div>
          </div>

          {/* 3. Form Input */}
          <div className="space-y-4 pt-2 border-t border-line">
            <h3 className="font-display font-semibold text-base text-ink">3. Data Diri & Akun</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Nama Pengguna" error={errors.name?.message} required>
                <Input placeholder="Nama akun pengguna" {...register('name')} isError={!!errors.name} />
              </FormField>

              <FormField
                label={entityType === 'individual' ? 'Nama Panggilan / Publik' : 'Nama Usaha / Toko'}
                error={errors.display_name?.message}
                required
              >
                <Input placeholder="Ditampilkan di aplikasi" {...register('display_name')} isError={!!errors.display_name} />
              </FormField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Email" error={errors.email?.message} required>
                <Input type="email" placeholder="nama@contoh.test" {...register('email')} isError={!!errors.email} />
              </FormField>

              <FormField label="Nomor Telepon / WhatsApp" error={errors.phone?.message} required>
                <Input type="tel" placeholder="081234567890" {...register('phone')} isError={!!errors.phone} />
              </FormField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Kata Sandi" error={errors.password?.message} required>
                <Input type="password" placeholder="Minimal 8 karakter" {...register('password')} isError={!!errors.password} />
              </FormField>

              <FormField label="Konfirmasi Kata Sandi" error={errors.password_confirmation?.message} required>
                <Input type="password" placeholder="Ulangi kata sandi" {...register('password_confirmation')} isError={!!errors.password_confirmation} />
              </FormField>
            </div>

            <FormField label="Kota / Area Alamat" error={errors.address?.message} required>
              <Input placeholder="Contoh: Bandung, Jawa Barat" {...register('address')} isError={!!errors.address} />
            </FormField>

            <FormField label="Deskripsi Profil (Opsional)" hint="Pengalaman kerja atau pengenalan usaha Anda." error={errors.description?.message}>
              <Textarea rows={3} placeholder="Ceritakan keahlian atau jenis usaha Anda..." {...register('description')} isError={!!errors.description} />
            </FormField>
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={registerMutation.isPending}>
            Daftar Sekarang
          </Button>

          <p className="text-center text-sm text-ink-soft">
            Sudah memiliki akun?{' '}
            <Link to="/login" className="font-semibold text-brand-600 hover:underline">
              Masuk di sini
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
