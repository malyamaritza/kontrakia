import { useState } from 'react'
import { LandingSection } from '@/components/shared/LandingSection'
import { ClipboardList, Store, FileText, TrendingDown, ShieldCheck, CheckCircle2 } from 'lucide-react'

type Perspective = 'requester' | 'vendor'

interface StepInfo {
  title: string
  desc: string
  visualTitle: string
  visualDetail: string
}

const STEPS: Record<Perspective, StepInfo[]> = {
  requester: [
    {
      title: '1. Tulis kebutuhan pekerjaan',
      desc: 'Isi judul, ruang lingkup, lokasi, tenggat, dan batas anggaran.',
      visualTitle: 'Formulir Permintaan',
      visualDetail: '50 nasi kotak · Bandung · Tenggat 10 Des · Batas atas Rp1.500.000',
    },
    {
      title: '2. Vendor bersaing menurunkan harga',
      desc: 'Setiap penawaran baru wajib lebih rendah dari harga terendah saat ini.',
      visualTitle: 'Harga Terus Turun',
      visualDetail: 'Rp1.450.000 → Rp1.350.000 → Rp1.250.000',
    },
    {
      title: '3. Pilih pemenang & setujui kontrak',
      desc: 'Pilih vendor terbaik, tentukan persentase DP, lalu setujui kontrak resmi.',
      visualTitle: 'Kontrak Disepakati',
      visualDetail: 'DP 30% (Rp375.000) + Pelunasan 70% (Rp875.000)',
    },
    {
      title: '4. Pantau hasil & catat pembayaran',
      desc: 'Terima hasil kerja, transfer langsung ke vendor, dan unggah bukti.',
      visualTitle: 'Selesai & Tercatat',
      visualDetail: 'Hasil diterima · Bukti transfer terkonfirmasi',
    },
  ],
  vendor: [
    {
      title: '1. Jelajah lelang terbuka',
      desc: 'Temukan pekerjaan sesuai keahlian dan lokasi Anda.',
      visualTitle: 'Katalog Pekerjaan',
      visualDetail: 'Filter kategori, lokasi, dan tenggat waktu',
    },
    {
      title: '2. Ajukan penawaran kompetitif',
      desc: 'Pantau papan penawar dan perbarui harga jika terlampaui.',
      visualTitle: 'Papan Penawar',
      visualDetail: 'Peringkat #1 · Anda memimpin di Rp1.250.000',
    },
    {
      title: '3. Setujui kontrak & tunggu DP',
      desc: 'Setujui kontrak dan pastikan DP dikonfirmasi sebelum mulai bekerja.',
      visualTitle: 'Gerbang DP Aktif',
      visualDetail: 'DP Rp375.000 terkonfirmasi · Siap dikerjakan',
    },
    {
      title: '4. Kirim hasil & konfirmasi pelunasan',
      desc: 'Unggah bukti kerja lalu konfirmasi penerimaan dana pelunasan.',
      visualTitle: 'Dana Diterima',
      visualDetail: 'Pelunasan Rp875.000 dikonfirmasi · Kontrak tuntas',
    },
  ],
}

export function HowItWorksPinned() {
  const [perspective, setPerspective] = useState<Perspective>('requester')
  const [activeStep, setActiveStep] = useState(0)

  const steps = STEPS[perspective]
  const current = steps[activeStep] || steps[0]
  const accentBg = perspective === 'requester' ? 'bg-brand-600' : 'bg-[#6B3FA0]'
  const accentSoft = perspective === 'requester' ? 'bg-brand-50 text-brand-700 border-brand-200' : 'bg-[#F1EAF8] text-[#4B2A78] border-[#D8C7EE]'

  const VisualIcon =
    activeStep === 0
      ? FileText
      : activeStep === 1
      ? TrendingDown
      : activeStep === 2
      ? ShieldCheck
      : CheckCircle2

  return (
    <LandingSection id="cara-kerja" className="max-w-[1200px] mx-auto px-5 md:px-8">
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-ink">
              Cara Kerja Kontrakia
            </h2>
            <p className="text-sm text-ink-soft mt-1">
              Pilih sudut pandang untuk melihat alur kerja dari sisi Anda.
            </p>
          </div>

          {/* Saklar Perspektif */}
          <div className="inline-flex rounded-full bg-paper-sunken p-1 border border-line self-start">
            <button
              type="button"
              onClick={() => {
                setPerspective('requester')
                setActiveStep(0)
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                perspective === 'requester'
                  ? 'bg-brand-600 text-white'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>Saya Pencari Jasa</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPerspective('vendor')
                setActiveStep(0)
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                perspective === 'vendor'
                  ? 'bg-[#6B3FA0] text-white'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>Saya Vendor</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Step List */}
          <div className="lg:col-span-6 space-y-2.5">
            {steps.map((step, idx) => {
              const isActive = idx === activeStep
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-4 rounded-card border transition-colors ${
                    isActive
                      ? `${accentSoft} border-2`
                      : 'bg-surface border-line hover:border-ink/20'
                  }`}
                >
                  <p className="font-display font-bold text-sm text-ink">{step.title}</p>
                  <p className="text-xs text-ink-soft mt-1 leading-relaxed">{step.desc}</p>
                </button>
              )
            })}
          </div>

          {/* Right: Pinned Visual Panel */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="rounded-hero bg-surface border border-line p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <span className={`w-10 h-10 rounded-field ${accentBg} text-white flex items-center justify-center`}>
                  <VisualIcon className="w-5 h-5" />
                </span>
                <span className="text-xs font-mono font-semibold text-ink-soft">
                  Langkah {activeStep + 1} / 4
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-bold text-xl text-ink">
                  {current.visualTitle}
                </h3>
                <p className="text-sm text-ink-soft leading-relaxed">
                  {current.visualDetail}
                </p>
              </div>

              {/* Progress bar */}
              <div className="h-2 rounded-full bg-paper-sunken overflow-hidden">
                <div
                  className={`h-full ${accentBg} transition-all duration-300 motion-reduce:transition-none`}
                  style={{ width: `${((activeStep + 1) / 4) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </LandingSection>
  )
}
