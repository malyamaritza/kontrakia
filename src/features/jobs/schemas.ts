import { z } from 'zod'

export const jobFormSchema = z
  .object({
    title: z
      .string()
      .min(3, 'Judul pekerjaan minimal 3 karakter.')
      .max(150, 'Judul pekerjaan maksimal 150 karakter.'),
    category_id: z.coerce.number().min(1, 'Kategori pekerjaan wajib dipilih.'),
    description: z
      .string()
      .min(20, 'Deskripsi kebutuhan wajib diisi minimal 20 karakter.'),
    scope_of_work: z
      .string()
      .min(20, 'Ruang lingkup pekerjaan wajib diisi minimal 20 karakter.'),
    quantity: z.coerce.number().nullable().optional(),
    location: z
      .string()
      .min(2, 'Lokasi pekerjaan atau keterangan online/pengiriman wajib diisi.'),
    deadline: z.string().min(1, 'Tenggat waktu selesai wajib diisi.'),
    budget_max: z.coerce.number().nullable().optional(),
    price_floor: z.coerce
      .number({ message: 'Harga batas bawah wajib diisi.' })
      .min(1, 'Harga batas bawah harus lebih besar dari Rp0.'),
    ends_at: z.string().min(1, 'Batas waktu lelang wajib diisi.'),
    payment_scheme: z.enum(['full_after_completion', 'dp_percentage'], {
      message: 'Skema pembayaran wajib dipilih.',
    }),
  })
  .refine(
    (data) => {
      if (data.budget_max && data.price_floor) {
        return data.budget_max >= data.price_floor
      }
      return true
    },
    {
      message: 'Batas anggaran maksimum tidak boleh lebih kecil dari harga batas bawah.',
      path: ['budget_max'],
    }
  )

export type JobFormData = z.infer<typeof jobFormSchema>
