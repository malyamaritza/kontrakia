import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().min(1, 'Email wajib diisi.').email('Format email tidak valid.'),
  password: z.string().min(1, 'Kata sandi wajib diisi.'),
})

export type LoginFormData = z.infer<typeof loginSchema>

export const registerSchema = z
  .object({
    role: z.enum(['requester', 'vendor'], {
      message: 'Peran akun wajib dipilih.',
    }),
    entity_type: z.enum(['individual', 'business'], {
      message: 'Jenis profil wajib dipilih.',
    }),
    name: z.string().min(2, 'Nama pengguna minimal 2 karakter.'),
    email: z.string().min(1, 'Email wajib diisi.').email('Format email tidak valid.'),
    password: z.string().min(8, 'Kata sandi minimal 8 karakter.'),
    password_confirmation: z.string().min(1, 'Konfirmasi kata sandi wajib diisi.'),
    display_name: z.string().min(2, 'Nama publik minimal 2 karakter.'),
    phone: z.string().min(8, 'Nomor telepon minimal 8 digit.'),
    address: z.string().min(3, 'Kota/area alamat minimal 3 karakter.'),
    description: z.string().optional(),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: 'Konfirmasi kata sandi tidak cocok.',
    path: ['password_confirmation'],
  })

export type RegisterFormData = z.infer<typeof registerSchema>

export const profileSchema = z.object({
  display_name: z.string().min(2, 'Nama publik minimal 2 karakter.'),
  phone: z.string().min(8, 'Nomor telepon minimal 8 digit.'),
  address: z.string().min(3, 'Kota/area alamat minimal 3 karakter.').nullable().optional(),
  description: z.string().nullable().optional(),
})

export type ProfileFormData = z.infer<typeof profileSchema>
