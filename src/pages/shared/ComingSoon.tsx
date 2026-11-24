import { Link } from 'react-router-dom'

interface ComingSoonProps {
  title: string
  route: string
}

export function ComingSoon({ title, route }: ComingSoonProps) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-surface border border-line rounded-card p-8 max-w-md w-full shadow-sm">
        <h1 className="font-display text-2xl font-semibold text-ink mb-2">{title}</h1>
        <p className="text-ink-soft text-sm mb-4">
          Halaman untuk rute <code className="bg-neutral-bg text-ink px-2 py-1 rounded text-xs">{route}</code> sedang dalam tahap pembangunan.
        </p>
        <Link
          to="/"
          className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-medium text-sm px-4 py-2 rounded-field transition-colors"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  )
}
