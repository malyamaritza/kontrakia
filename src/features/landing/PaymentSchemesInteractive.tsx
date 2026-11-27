import { useState } from 'react'
import { LandingSection } from '@/components/shared/LandingSection'
import { MIN_DP_PERCENT, MAX_DP_PERCENT } from '@/config/constants'
import { calcDpAmounts } from '@/lib/payment'
import { formatRupiah } from '@/lib/format'
import { useInView } from '@/hooks/useInView'
import { Lock, LockOpen } from 'lucide-react'

const SAMPLE_AMOUNTS = [500000, 1000000, 2500000]

export function PaymentSchemesInteractive() {
  const { ref, inView } = useInView(0.15)
  const [sampleIdx, setSampleIdx] = useState(1) // default Rp1.000.000
  const [dpPercent, setDpPercent] = useState(30)

  const total = SAMPLE_AMOUNTS[sampleIdx]
  const { dpAmount, finalAmount } = calcDpAmounts(total, dpPercent)

  return (
    <LandingSection className="max-w-[1200px] mx-auto px-5 md:px-8">
      <div ref={ref} className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-ink">
              Dua Skema Pembayaran
            </h2>
            <p className="text-sm text-ink-soft mt-1">
              Pilih skema yang disepakati saat kontrak dibuat. Coba geser persentase DP di bawah.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-paper-sunken p-1 rounded-full border border-line self-start">
            {SAMPLE_AMOUNTS.map((amt, idx) => (
              <button
                key={amt}
                type="button"
                onClick={() => setSampleIdx(idx)}
                className={`px-3 py-1 rounded-full text-xs font-mono font-semibold transition-colors ${
                  idx === sampleIdx
                    ? 'bg-ink text-white'
                    : 'text-ink-soft hover:text-ink'
                }`}
              >
                {formatRupiah(amt)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Kartu A: Bayar Setelah Selesai (tenang, terang, horizontal) */}
          <div className="lg:col-span-5 rounded-card bg-surface border border-line p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-paper-sunken text-ink flex items-center justify-center border border-line">
                {inView ? <LockOpen className="w-5 h-5 text-brand-600" /> : <Lock className="w-5 h-5" />}
              </div>
              <h3 className="font-display font-bold text-xl text-ink">
                Pelunasan 100% Setelah Selesai
              </h3>
              <p className="text-xs text-ink-soft leading-relaxed">
                Tanpa uang muka. Dana baru Anda bayarkan setelah hasil pekerjaan diterima baik.
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-line">
              <div className="h-2.5 rounded-full bg-paper-sunken overflow-hidden">
                <div
                  className="h-full bg-brand-600 transition-all duration-700 motion-reduce:transition-none"
                  style={{ width: inView ? '100%' : '0%' }}
                />
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-ink-soft">Saat selesai</span>
                <strong className="text-ink tabular-nums">{formatRupiah(total)} (100%)</strong>
              </div>
            </div>
          </div>

          {/* Kartu B: DP + Pelunasan (padat, hijau penuh, interaktif) */}
          <div className="lg:col-span-7 rounded-card bg-brand-600 text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                Uang Muka (DP) + Pelunasan
              </h3>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-lg">
                Anda yang menentukan besar DP ({MIN_DP_PERCENT}%–{MAX_DP_PERCENT}%). Sisanya dibayar setelah hasil diterima.
              </p>
            </div>

            {/* Slider Persentase DP */}
            <div className="space-y-3 bg-white/10 rounded-card p-4 border border-white/15">
              <div className="flex items-center justify-between text-xs font-semibold">
                <label htmlFor="landing-dp-slider">Persentase DP: {dpPercent}%</label>
                <span className="font-mono tabular-nums">Pelunasan: {100 - dpPercent}%</span>
              </div>
              <input
                id="landing-dp-slider"
                type="range"
                min={MIN_DP_PERCENT}
                max={MAX_DP_PERCENT}
                step={1}
                value={dpPercent}
                onChange={(e) => setDpPercent(Number(e.target.value))}
                className="w-full accent-[#F2C14E] cursor-pointer"
              />

              {/* Split bar */}
              <div className="h-3 rounded-full bg-white/20 overflow-hidden flex">
                <div
                  className="h-full bg-signal transition-all duration-150 motion-reduce:transition-none"
                  style={{ width: `${dpPercent}%` }}
                />
                <div
                  className="h-full bg-white/80 transition-all duration-150 motion-reduce:transition-none"
                  style={{ width: `${100 - dpPercent}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1 font-mono text-xs">
                <div>
                  <span className="text-white/75 block">DP ({dpPercent}%)</span>
                  <strong className="text-base text-signal tabular-nums">{formatRupiah(dpAmount)}</strong>
                </div>
                <div className="text-right">
                  <span className="text-white/75 block">Pelunasan ({100 - dpPercent}%)</span>
                  <strong className="text-base text-white tabular-nums">{formatRupiah(finalAmount)}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-ink-soft">
          Pembayaran dilakukan langsung antara Anda dan vendor. Aplikasi hanya mencatat bukti dan konfirmasinya.
        </p>
      </div>
    </LandingSection>
  )
}
