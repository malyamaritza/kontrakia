import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { FileQuestion, ArrowLeft } from 'lucide-react'

export function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mb-4">
        <FileQuestion className="w-8 h-8" />
      </div>
      <h1 className="font-display font-extrabold text-4xl text-ink tracking-tight mb-2">404</h1>
      <h2 className="font-display font-bold text-xl text-ink mb-2">Halaman Tidak Ditemukan</h2>
      <p className="text-sm text-ink-soft max-w-md mb-8">
        Halaman yang Anda tuju mungkin sudah dipindahkan, dihapus, atau alamat URL yang Anda masukkan keliru.
      </p>
      <Link to="/">
        <Button variant="primary" size="md" className="flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </Button>
      </Link>
    </div>
  )
}
