import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Select } from '@/components/ui/Select'
import { FormField } from '@/components/ui/FormField'
import { MoneyInput } from '@/components/ui/MoneyInput'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Tabs } from '@/components/ui/Tabs'
import { Table } from '@/components/ui/Table'
import { Pagination } from '@/components/ui/Pagination'
import { Spinner } from '@/components/ui/Spinner'
import { Skeleton } from '@/components/ui/Skeleton'
import { Modal } from '@/components/ui/Modal'
import { Accordion } from '@/components/ui/Accordion'
import { MoneyText } from '@/components/shared/MoneyText'
import { DateText } from '@/components/shared/DateText'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Countdown } from '@/components/shared/Countdown'
import { PriceTag } from '@/components/shared/PriceTag'
import { PageHeader } from '@/components/shared/PageHeader'
import {
  EmptyState,
  ErrorState,
  ForbiddenState,
  NotFoundState,
} from '@/components/shared/StateComponents'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { TypedConfirmDialog } from '@/components/shared/TypedConfirmDialog'
import { ReasonDialog } from '@/components/shared/ReasonDialog'
import { FileUpload } from '@/components/shared/FileUpload'
import { FileLink } from '@/components/shared/FileLink'
import { toast } from 'sonner'

export function StyleguidePage() {
  const [activeTab, setActiveTab] = useState('primitif')
  const [moneyValue, setMoneyValue] = useState<number | null>(1250000)
  const [page, setPage] = useState(2)
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [typedConfirmOpen, setTypedConfirmOpen] = useState(false)
  const [reasonOpen, setReasonOpen] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  const [demoDates] = useState(() => {
    const base = 1774348800000 // stable timestamp
    return {
      inTwoDays: new Date(base + 2 * 24 * 3600 * 1000).toISOString(),
      inThreeDays: new Date(base + 3 * 24 * 3600 * 1000).toISOString(),
      in45Mins: new Date(base + 45 * 60 * 1000).toISOString(),
      in25Mins: new Date(base + 25 * 60 * 1000).toISOString(),
      in5Mins: new Date(base + 5 * 60 * 1000).toISOString(),
      passed: new Date(base - 10000).toISOString(),
      current: new Date(base).toISOString(),
      oneHourAgo: new Date(base - 3600000).toISOString(),
    }
  })

  const sampleTableData = [
    { id: 1, name: 'Penyediaan 50 Nasi Kotak', amount: 1250000, status: 'open' },
    { id: 2, name: 'Desain Company Profile', amount: 800000, status: 'contracted' },
    { id: 3, name: 'Jahit 30 Kaos Polo', amount: 2100000, status: 'closed' },
  ]

  return (
    <div className="min-h-screen bg-paper text-ink p-6 md:p-12 space-y-12 max-w-[1200px] mx-auto">
      <PageHeader
        title="Style Guide & Komponen UI"
        description="Koleksi token desain, primitif UI, komponen bersama, dialog, dan berbagai state visual aplikasi."
        action={
          <Button variant="primary" onClick={() => toast.success('Berhasil memicu toast sonner!')}>
            Tes Toast
          </Button>
        }
      />

      <Tabs
        items={[
          { id: 'primitif', label: '1. Primitif UI' },
          { id: 'shared', label: '2. Komponen Shared & PriceTag' },
          { id: 'dialogs', label: '3. Dialog & File Upload' },
          { id: 'states', label: '4. State Halaman' },
          { id: 'cr08', label: '5. Token Ruang Kerja (CR-08)' },
        ]}
        activeId={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === 'primitif' && (
        <div className="space-y-10">
          {/* Buttons */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">Button</h2>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" size="sm">Primary Sm</Button>
              <Button variant="primary" size="md">Primary Md</Button>
              <Button variant="primary" size="lg">Primary Lg</Button>
              <Button variant="secondary" size="md">Secondary</Button>
              <Button variant="ghost" size="md">Ghost</Button>
              <Button variant="danger" size="md">Danger</Button>
              <Button variant="primary" size="md" isLoading>Loading</Button>
              <Button variant="primary" size="md" disabled>Disabled</Button>
            </div>
          </section>

          {/* Form Controls */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">Form Controls</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField label="Nama Lengkap" hint="Sesuai kartu identitas" required>
                <Input placeholder="Contoh: Rina Melati" />
              </FormField>

              <FormField label="Nominal Penawaran" error="Nominal harus lebih rendah dari Rp1.250.000">
                <MoneyInput value={moneyValue} onChange={setMoneyValue} isError />
              </FormField>

              <FormField label="Kategori Pekerjaan">
                <Select>
                  <option value="1">Makanan dan Katering</option>
                  <option value="2">Desain Grafis</option>
                  <option value="3">Jahit dan Konveksi</option>
                </Select>
              </FormField>

              <FormField label="Deskripsi Kebutuhan">
                <Textarea placeholder="Jelaskan kebutuhan pekerjaan..." rows={3} />
              </FormField>
            </div>
          </section>

          {/* Badges & Feedback */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">Badges & Spinners</h2>
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="brand" withDot>Brand Tone</Badge>
              <Badge tone="success" withDot>Success Tone</Badge>
              <Badge tone="warning" withDot>Warning Tone</Badge>
              <Badge tone="danger" withDot>Danger Tone</Badge>
              <Badge tone="info" withDot>Info Tone</Badge>
              <Badge tone="neutral">Neutral Tone</Badge>
              <div className="flex items-center gap-2 ml-4">
                <Spinner size="sm" />
                <Spinner size="md" />
                <Spinner size="lg" />
              </div>
            </div>
          </section>

          {/* Cards & Skeletons */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">Cards & Skeletons</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card clickable>
                <h3 className="font-bold font-display text-base mb-1">Interactive Card</h3>
                <p className="text-sm text-ink-soft">Hover kartu ini untuk melihat perubahan border ke brand-600.</p>
              </Card>
              <Card>
                <h3 className="font-bold font-display text-base mb-1">Standard Card</h3>
                <p className="text-sm text-ink-soft">Kartu statis tanpa efek clickable.</p>
              </Card>
              <Card className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />
              </Card>
            </div>
          </section>

          {/* Table & Pagination */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">Table (Responsif ke Kartu di Mobile)</h2>
            <Table
              data={sampleTableData}
              keyExtractor={(item) => item.id}
              columns={[
                { key: 'name', header: 'Pekerjaan', render: (i) => <span className="font-semibold">{i.name}</span> },
                { key: 'amount', header: 'Harga', render: (i) => <MoneyText amount={i.amount} /> },
                { key: 'status', header: 'Status', render: (i) => <StatusBadge status={i.status} domain="job" /> },
              ]}
            />
            <Pagination currentPage={page} lastPage={5} onPageChange={setPage} />
          </section>

          {/* Accordion */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">Accordion</h2>
            <Accordion
              items={[
                {
                  id: 'faq-1',
                  question: 'Bagaimana cara kerja reverse auction di Kontrakia?',
                  answer: 'Pencari jasa memasang pekerjaan beserta batas harga tertinggi. Vendor-vendor kemudian bersaing memberikan penawaran harga yang semakin murah sebelum waktu lelang ditutup.',
                },
                {
                  id: 'faq-2',
                  question: 'Apakah pembayaran dilakukan langsung ke sistem?',
                  answer: 'Tidak. Pembayaran dilakukan secara manual langsung ke rekening vendor di luar sistem, kemudian bukti transfer dicatat dan dikonfirmasi di aplikasi.',
                },
              ]}
            />
          </section>
        </div>
      )}

      {activeTab === 'shared' && (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">PriceTag (Elemen Khas)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <PriceTag
                amount={1250000}
                bidsCount={7}
                budgetMax={1500000}
                endsAt={demoDates.inTwoDays}
              />
              <PriceTag
                amount={null}
                bidsCount={0}
                budgetMax={2000000}
                endsAt={demoDates.in45Mins}
              />
            </div>
            <div className="pt-4">
              <h3 className="font-bold text-sm mb-2">Versi Compact (untuk JobCard)</h3>
              <PriceTag amount={1250000} variant="compact" />
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">Countdown & Status Badges</h2>
            <div className="flex flex-wrap items-center gap-4">
              <Countdown endsAt={demoDates.inThreeDays} />
              <Countdown endsAt={demoDates.in25Mins} />
              <Countdown endsAt={demoDates.in5Mins} />
              <Countdown endsAt={demoDates.passed} />
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <StatusBadge status="draft" domain="job" />
              <StatusBadge status="open" domain="job" />
              <StatusBadge status="evaluating" domain="job" />
              <StatusBadge status="contracted" domain="job" />
              <StatusBadge status="cancelled" domain="job" />
              <StatusBadge status="awaiting_approval" domain="contract" />
              <StatusBadge status="awaiting_confirmation" domain="payment" />
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">Formatting Utilities</h2>
            <div className="space-y-2 text-sm">
              <p>Nominal: <MoneyText amount={1250000} /></p>
              <p>Tanggal (date): <DateText value={demoDates.current} type="date" /></p>
              <p>Tanggal (datetime): <DateText value={demoDates.current} type="datetime" /></p>
              <p>Tanggal (relative): <DateText value={demoDates.oneHourAgo} type="relative" /></p>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'dialogs' && (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">Dialogs & Modals</h2>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="secondary" onClick={() => setModalOpen(true)}>Buka Standard Modal</Button>
              <Button variant="primary" onClick={() => setConfirmOpen(true)}>Buka ConfirmDialog</Button>
              <Button variant="primary" onClick={() => setTypedConfirmOpen(true)}>Buka TypedConfirmDialog</Button>
              <Button variant="danger" onClick={() => setReasonOpen(true)}>Buka ReasonDialog</Button>
            </div>

            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Judul Modal Standar" description="Deskripsi singkat mengenai isi modal ini.">
              <div className="space-y-4">
                <p className="text-sm text-ink-soft">Ini adalah isi konten di dalam modal.</p>
                <div className="flex justify-end gap-2">
                  <Button variant="primary" size="md" onClick={() => setModalOpen(false)}>Selesai</Button>
                </div>
              </div>
            </Modal>

            <ConfirmDialog
              isOpen={confirmOpen}
              onClose={() => setConfirmOpen(false)}
              onConfirm={() => {
                setConfirmOpen(false)
                toast.success('Konfirmasi diterima!')
              }}
              title="Terima Hasil Pekerjaan?"
              description="Setelah hasil diterima, kontrak akan dinyatakan selesai dan pembayaran akhir akan dibuka."
              confirmLabel="Ya, Terima Hasil"
            />

            <TypedConfirmDialog
              open={typedConfirmOpen}
              onOpenChange={setTypedConfirmOpen}
              actionKey="award_vendor"
              title="Terima vendor ini?"
              summary={
                <div className="space-y-1">
                  <p><span className="text-ink-soft">Vendor:</span> <strong>CV Berkah Katering (Badan Usaha)</strong></p>
                  <p><span className="text-ink-soft">Nilai:</span> <strong className="font-mono">Rp1.250.000</strong></p>
                  <p><span className="text-ink-soft">Skema:</span> <strong>DP 30% + Pelunasan 70%</strong></p>
                </div>
              }
              consequences={[
                'Kontrak dibuat dan menunggu persetujuan Vendor.',
                'Isi kontrak tidak dapat diubah.',
              ]}
              confirmLabel="Terima vendor"
              onConfirm={() => {
                setTypedConfirmOpen(false)
                toast.success('Vendor berhasil diterima!')
              }}
            />

            <ReasonDialog
              isOpen={reasonOpen}
              onClose={() => setReasonOpen(false)}
              onSubmit={(reason) => {
                setReasonOpen(false)
                toast.error(`Alasan dikirim: ${reason}`)
              }}
              title="Batalkan Pekerjaan"
              description="Pekerjaan yang dibatalkan tidak dapat dibuka kembali. Harap berikan alasan pembatalan."
              label="Alasan Pembatalan"
              submitLabel="Batalkan Pekerjaan"
            />
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">FileUpload & FileLink</h2>
            <div className="max-w-md space-y-4">
              <FileUpload
                value={uploadedFile}
                onChange={setUploadedFile}
                label="Unggah Bukti Pembayaran / Referensi"
              />
              <div className="pt-2">
                <FileLink url="https://example.com/mock-file.pdf" label="Lihat Dokumen Referensi PDF" />
              </div>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'states' && (
        <div className="space-y-10">
          <section className="space-y-6">
            <h2 className="font-display text-xl font-bold">State Komponen</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <EmptyState
                title="Belum Ada Pekerjaan"
                description="Anda belum memiliki daftar pekerjaan aktif. Buat permintaan pekerjaan baru sekarang."
                action={{ label: 'Buat Pekerjaan', onClick: () => toast.info('Aksi klik!') }}
              />

              <ErrorState
                title="Gagal Memuat Data"
                description="Server sedang sibuk atau koneksi internet Anda terputus."
                action={{ label: 'Coba Lagi', onClick: () => toast.info('Muat ulang...') }}
              />

              <ForbiddenState
                title="Akses Terbatas"
                description="Halaman ini hanya dapat diakses oleh akun dengan peran Pencari Jasa."
                action={{ label: 'Kembali ke Dashboard', onClick: () => toast.info('Navigasi...') }}
              />

              <NotFoundState
                title="Pekerjaan Tidak Ditemukan"
                description="Pekerjaan dengan ID tersebut mungkin sudah dihapus atau tautan tidak tepat."
                action={{ label: 'Jelajah Pekerjaan Lain', onClick: () => toast.info('Buka katalog') }}
              />
            </div>
          </section>
        </div>
      )}

      {activeTab === 'cr08' && (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">Ubin Modul (Bagian)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="rounded-card border border-line bg-surface p-4 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-field bg-mod-sand-bg text-mod-sand-fg font-semibold text-sm">
                  L
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">Pasir (Sand)</p>
                  <p className="text-xs text-ink-soft">Lelang & pekerjaan</p>
                </div>
              </div>
              <div className="rounded-card border border-line bg-surface p-4 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-field bg-mod-bay-bg text-mod-bay-fg font-semibold text-sm">
                  K
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">Teluk (Bay)</p>
                  <p className="text-xs text-ink-soft">Kontrak & berjalan</p>
                </div>
              </div>
              <div className="rounded-card border border-line bg-surface p-4 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-field bg-mod-rust-bg text-mod-rust-fg font-semibold text-sm">
                  P
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">Karat (Rust)</p>
                  <p className="text-xs text-ink-soft">Pembayaran</p>
                </div>
              </div>
              <div className="rounded-card border border-line bg-surface p-4 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-field bg-mod-mist-bg text-mod-mist-fg font-semibold text-sm">
                  A
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">Kabut (Mist)</p>
                  <p className="text-xs text-ink-soft">Aktivitas & lainnya</p>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">Kapsul Urgensi Berbobot</h2>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft">
                Santai
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink px-2.5 py-1 text-xs font-semibold text-ink">
                Beberapa hari
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-urgency-today-bg px-2.5 py-1 text-xs font-semibold text-urgency-today-fg">
                Hari ini
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-urgency-critical-bg px-2.5 py-1 text-xs font-semibold text-urgency-critical-fg">
                Segera
              </span>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">Aksen Peran</h2>
            <div className="flex flex-wrap gap-4">
              <div data-role="requester" className="rounded-card border border-line bg-surface p-4 space-y-2">
                <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-fg">
                  Pencari Jasa (Hutan)
                </span>
                <p className="text-xs text-ink-soft">Kerangka & tombol utama memakai var(--accent).</p>
              </div>
              <div data-role="vendor" className="rounded-card border border-line bg-surface p-4 space-y-2">
                <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-fg">
                  Vendor (Anggur)
                </span>
                <p className="text-xs text-ink-soft">Kerangka & tombol utama memakai var(--accent).</p>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
