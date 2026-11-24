import { cn } from '@/lib/cn'

export default function App() {
  return (
    <div className={cn('min-h-screen bg-paper text-ink p-8 font-sans')}>
      <h1 className="font-display text-4xl text-brand-600">TawarKerja</h1>
      <p className="text-ink-soft mt-2">Platform lelang pekerjaan sederhana</p>
    </div>
  )
}
