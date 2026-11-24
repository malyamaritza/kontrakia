import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type LoginFormData } from '@/features/auth/schemas'
import { useLogin } from '@/features/auth/hooks'
import { applyFieldErrors } from '@/lib/errors'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { FormField } from '@/components/ui/FormField'
import { toast } from 'sonner'

export function LoginPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const loginMutation = useLogin()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      const user = await loginMutation.mutateAsync(data)
      toast.success(`Selamat datang kembali, ${user.profile.display_name}!`)

      const redirectParam = searchParams.get('redirect')
      if (redirectParam && redirectParam.startsWith('/')) {
        navigate(redirectParam, { replace: true })
      } else {
        const defaultDashboard = user.role === 'requester' ? '/requester/dashboard' : '/vendor/dashboard'
        navigate(defaultDashboard, { replace: true })
      }
    } catch (err) {
      applyFieldErrors(err, setError)
      toast.error('Gagal masuk. Periksa kembali email dan kata sandi Anda.')
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-surface border border-line rounded-card p-6 sm:p-10 shadow-sm">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-ink text-center tracking-tight">
            Masuk ke Akun
          </h1>
          <p className="mt-2 text-center text-sm text-ink-soft">
            Gunakan email dan kata sandi yang telah terdaftar.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <FormField label="Email" error={errors.email?.message} required>
            <Input
              type="email"
              placeholder="nama@contoh.test"
              autoComplete="email"
              {...register('email')}
              isError={!!errors.email}
            />
          </FormField>

          <FormField label="Kata Sandi" error={errors.password?.message} required>
            <Input
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              {...register('password')}
              isError={!!errors.password}
            />
          </FormField>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full mt-2"
            isLoading={loginMutation.isPending}
          >
            Masuk
          </Button>

          <div className="text-center text-sm text-ink-soft pt-2">
            Belum punya akun?{' '}
            <Link to="/register" className="font-semibold text-brand-600 hover:underline">
              Daftar sekarang
            </Link>
          </div>
        </form>

        {/* Demo accounts helper */}
        <div className="pt-4 border-t border-line text-xs text-ink-soft space-y-1 bg-paper/50 p-3 rounded-field">
          <p className="font-semibold text-ink">Akun Contoh untuk Pengujian (Password: password123):</p>
          <p>• Pencari Jasa (Perorangan): <code className="text-brand-700">rina@contoh.test</code></p>
          <p>• Pencari Jasa (Badan Usaha): <code className="text-brand-700">kantor@contoh.test</code></p>
          <p>• Vendor (Perorangan): <code className="text-brand-700">budi@contoh.test</code></p>
          <p>• Vendor (Badan Usaha): <code className="text-brand-700">katering@contoh.test</code></p>
        </div>
      </div>
    </div>
  )
}
