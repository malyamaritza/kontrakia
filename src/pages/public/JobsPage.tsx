import { useSearchParams } from 'react-router-dom'
import { useJobs, useCategories } from '@/features/jobs/hooks'
import { JobCard } from '@/features/jobs/JobCard'
import { PageHeader } from '@/components/shared/PageHeader'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Pagination } from '@/components/ui/Pagination'
import { EmptyState, ErrorState } from '@/components/shared/StateComponents'
import { Skeleton } from '@/components/ui/Skeleton'
import { Search, Filter } from 'lucide-react'

export function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const q = searchParams.get('q') || ''
  const categoryId = searchParams.get('category_id') || ''
  const location = searchParams.get('location') || ''
  const status = searchParams.get('status') || 'open'
  const sort = searchParams.get('sort') || '-created_at'
  const page = parseInt(searchParams.get('page') || '1', 10)

  const { data, isLoading, isError, refetch } = useJobs({
    page,
    q: q || undefined,
    category_id: categoryId || undefined,
    location: location || undefined,
    status: status || undefined,
    sort,
  })

  const { data: categories } = useCategories()

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value) {
      next.set(key, value)
    } else {
      next.delete(key)
    }
    if (key !== 'page') {
      next.set('page', '1')
    }
    setSearchParams(next)
  }

  const jobs = data?.data || []
  const meta = data?.meta

  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-8 space-y-8">
      <PageHeader
        title="Katalog Pekerjaan"
        description="Temukan kebutuhan pekerjaan terbuka, ajukan penawaran harga terbaik, dan menangkan kontrak."
      />

      {/* Filter Toolbar */}
      <div className="bg-surface border border-line rounded-card p-5 space-y-4 shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Keyword Search */}
          <div className="relative md:col-span-2">
            <Search className="w-4 h-4 text-ink-soft absolute left-3.5 top-1/2 -translate-y-1/2" />
            <Input
              value={q}
              onChange={(e) => updateParam('q', e.target.value)}
              placeholder="Cari judul pekerjaan..."
              className="pl-10"
            />
          </div>

          {/* Category Filter */}
          <div>
            <Select
              value={categoryId}
              onChange={(e) => updateParam('category_id', e.target.value)}
            >
              <option value="">Semua Kategori</option>
              {categories?.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Select>
          </div>

          {/* Location Filter */}
          <div>
            <Input
              value={location}
              onChange={(e) => updateParam('location', e.target.value)}
              placeholder="Lokasi / Kota..."
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-line text-sm">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-ink-soft" />
            <span className="text-xs font-semibold text-ink-soft">Status:</span>
            <select
              value={status}
              onChange={(e) => updateParam('status', e.target.value)}
              className="text-xs font-medium border border-line rounded-field px-2.5 py-1 bg-surface text-ink cursor-pointer"
            >
              <option value="open">Lelang Dibuka (Open)</option>
              <option value="closed">Lelang Ditutup (Closed)</option>
              <option value="">Semua Status</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-ink-soft">Urutan:</span>
            <select
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="text-xs font-medium border border-line rounded-field px-2.5 py-1 bg-surface text-ink cursor-pointer"
            >
              <option value="-created_at">Terbaru</option>
              <option value="ends_at">Batas Waktu Terdekat</option>
              <option value="current_lowest_amount">Harga Terendah</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="border border-line rounded-card p-5 space-y-4 bg-surface">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <ErrorState
          title="Gagal Memuat Pekerjaan"
          description="Terjadi gangguan saat memuat daftar pekerjaan. Silakan coba kembali."
          action={{ label: 'Coba Lagi', onClick: () => refetch() }}
        />
      ) : jobs.length === 0 ? (
        <EmptyState
          title="Tidak Ada Pekerjaan Ditemukan"
          description="Coba ubah kata kunci pencarian atau sesuaikan filter kategori Anda."
          action={{
            label: 'Reset Filter',
            onClick: () => setSearchParams(new URLSearchParams()),
          }}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          {meta && (
            <Pagination
              currentPage={meta.current_page || 1}
              lastPage={meta.last_page || 1}
              onPageChange={(p) => updateParam('page', String(p))}
            />
          )}
        </>
      )}
    </div>
  )
}
