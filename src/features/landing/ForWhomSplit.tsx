import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LandingSection } from '@/components/shared/LandingSection'
import { Button } from '@/components/ui/Button'
import { ClipboardList, Store } from 'lucide-react'

export function ForWhomSplit() {
  const [focused, setFocused] = useState<'requester' | 'vendor' | null>(null)

  return (
    <LandingSection className="max-w-[1200px] mx-auto px-5 md:px-8">
      <div className="flex flex-col md:flex-row gap-4 items-stretch">
        {/* Pencari Jasa (Hutan) */}
        <div
          onMouseEnter={() => setFocused('requester')}
          onMouseLeave={() => setFocused(null)}
          onClick={() => setFocused('requester')}
          className={`rounded-card p-8 border transition-all duration-300 motion-reduce:transition-none flex flex-col justify-between gap-6 bg-brand-50 border-brand-200 ${
            focused === 'requester'
              ? 'md:flex-[1.35]'
              : focused === 'vendor'
              ? 'md:flex-[0.85]'
              : 'md:flex-1'
          }`}
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-600 text-white">
              <ClipboardList className="w-3.5 h-3.5" />
              <span>Ruang Pencari Jasa</span>
            </div>
            <h3 className="font-display font-bold text-2xl text-ink">Untuk Pencari Jasa</h3>
            <ul className="space-y-2 text-sm text-ink-soft">
              <li>✓ Pasang lelang pekerjaan gratis &amp; praktis</li>
              <li>✓ Bandingkan harga terendah dari vendor tanpa repot chat</li>
              <li>✓ Kontrak kerja tercatat rapi dengan persetujuan dua pihak</li>
            </ul>
          </div>
          <div>
            <Link to="/register">
              <Button variant="primary" size="md">
                Daftar Sebagai Pencari Jasa
              </Button>
            </Link>
          </div>
        </div>

        {/* Vendor (Anggur) */}
        <div
          onMouseEnter={() => setFocused('vendor')}
          onMouseLeave={() => setFocused(null)}
          onClick={() => setFocused('vendor')}
          className={`rounded-card p-8 border transition-all duration-300 motion-reduce:transition-none flex flex-col justify-between gap-6 bg-[#F1EAF8] border-[#D8C7EE] ${
            focused === 'vendor'
              ? 'md:flex-[1.35]'
              : focused === 'requester'
              ? 'md:flex-[0.85]'
              : 'md:flex-1'
          }`}
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold px-2.5 py-1 rounded-full bg-[#6B3FA0] text-white">
              <Store className="w-3.5 h-3.5" />
              <span>Ruang Vendor</span>
            </div>
            <h3 className="font-display font-bold text-2xl text-ink">Untuk Vendor</h3>
            <ul className="space-y-2 text-sm text-ink-soft">
              <li>✓ Akses langsung ke pekerjaan terbuka setiap hari</li>
              <li>✓ Pantau papan penawar dan perbarui penawaran Anda</li>
              <li>✓ Konfirmasi penerimaan pembayaran secara mandiri</li>
            </ul>
          </div>
          <div>
            <Link to="/register">
              <Button variant="secondary" size="md" className="bg-[#6B3FA0] text-white hover:opacity-90 border-transparent">
                Daftar Sebagai Vendor
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </LandingSection>
  )
}
