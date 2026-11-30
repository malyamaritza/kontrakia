import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

/** 1. Makanan & Katering: kotak nasi bertingkat */
export function CateringIcon({ className = 'w-10 h-10', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="8" y="18" width="32" height="20" rx="4" fill="#E7F3EC" stroke="#10241A" strokeWidth="2" />
      <path d="M12 18L16 11H32L36 18" stroke="#10241A" strokeWidth="2" strokeLinejoin="round" />
      <rect x="14" y="25" width="20" height="5" rx="2" fill="#1F7A4D" />
    </svg>
  )
}

/** 2. Jahit & Konveksi: mesin jahit sederhana */
export function SewingIcon({ className = 'w-10 h-10', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M10 34H38V38H10V34Z" fill="#E7F3EC" stroke="#10241A" strokeWidth="2" />
      <path d="M32 34V16C32 13.8 30.2 12 28 12H16V20H24V34" stroke="#10241A" strokeWidth="2" strokeLinejoin="round" />
      <line x1="18" y1="20" x2="18" y2="29" stroke="#1F7A4D" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="20" r="3" fill="#F2C14E" />
    </svg>
  )
}

/** 3. Laundry & Cuci: keranjang pakaian */
export function LaundryIcon({ className = 'w-10 h-10', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M10 18H38L34 38H14L10 18Z" fill="#E7F3EC" stroke="#10241A" strokeWidth="2" strokeLinejoin="round" />
      <line x1="16" y1="24" x2="32" y2="24" stroke="#1F7A4D" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="12" r="2.5" fill="#F2C14E" />
      <circle cx="28" cy="11" r="3" fill="#1F7A4D" />
    </svg>
  )
}

/** 4. Desain Grafis: tablet & pena */
export function DesignIcon({ className = 'w-10 h-10', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="8" y="12" width="26" height="24" rx="4" fill="#E7F3EC" stroke="#10241A" strokeWidth="2" />
      <path d="M14 28L22 20L27 25" stroke="#1F7A4D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 34L40 16L43 18L33 36L29 37L30 34Z" fill="#F2C14E" stroke="#10241A" strokeWidth="1.5" />
    </svg>
  )
}

/** 5. Percetakan & Fotokopi: lembaran poster tercetak */
export function PrintIcon({ className = 'w-10 h-10', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="12" y="10" width="24" height="10" rx="2" fill="#E7F3EC" stroke="#10241A" strokeWidth="2" />
      <rect x="8" y="20" width="32" height="14" rx="3" fill="#FFFFFF" stroke="#10241A" strokeWidth="2" />
      <rect x="14" y="28" width="20" height="10" rx="2" fill="#1F7A4D" stroke="#10241A" strokeWidth="2" />
    </svg>
  )
}

/** 6. Kebersihan: ember & pel */
export function CleaningIcon({ className = 'w-10 h-10', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M13 20H35L32 38H16L13 20Z" fill="#E7F3EC" stroke="#10241A" strokeWidth="2" strokeLinejoin="round" />
      <path d="M15 20C15 14 33 14 33 20" stroke="#10241A" strokeWidth="2" />
      <line x1="24" y1="8" x2="24" y2="28" stroke="#1F7A4D" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

/** 7. Dokumentasi & Foto: kamera mirrorless */
export function DocumentationIcon({ className = 'w-10 h-10', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="8" y="16" width="32" height="22" rx="4" fill="#E7F3EC" stroke="#10241A" strokeWidth="2" />
      <path d="M17 16L20 11H28L31 16" stroke="#10241A" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="24" cy="27" r="6" fill="#1F7A4D" stroke="#10241A" strokeWidth="2" />
      <circle cx="34" cy="21" r="2" fill="#F2C14E" />
    </svg>
  )
}

/** 8. Perbaikan & Servis: kotak perkakas */
export function RepairIcon({ className = 'w-10 h-10', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="8" y="18" width="32" height="20" rx="4" fill="#E7F3EC" stroke="#10241A" strokeWidth="2" />
      <path d="M18 18V13H30V18" stroke="#10241A" strokeWidth="2" strokeLinejoin="round" />
      <rect x="20" y="25" width="8" height="4" rx="1.5" fill="#F2C14E" stroke="#10241A" strokeWidth="1.5" />
    </svg>
  )
}

/** 9. Pengiriman & Logistik: paket & roda */
export function LogisticsIcon({ className = 'w-10 h-10', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="8" y="14" width="22" height="18" rx="3" fill="#E7F3EC" stroke="#10241A" strokeWidth="2" />
      <path d="M30 20H37L41 26V32H30V20Z" fill="#1F7A4D" stroke="#10241A" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="15" cy="35" r="3" fill="#F2C14E" stroke="#10241A" strokeWidth="2" />
      <circle cx="35" cy="35" r="3" fill="#F2C14E" stroke="#10241A" strokeWidth="2" />
    </svg>
  )
}

export function CategoryIcon({ categoryId, ...props }: IconProps & { categoryId: number }) {
  switch (categoryId) {
    case 1:
      return <CateringIcon {...props} />
    case 2:
      return <SewingIcon {...props} />
    case 3:
      return <LaundryIcon {...props} />
    case 4:
      return <DesignIcon {...props} />
    case 5:
      return <PrintIcon {...props} />
    case 6:
      return <CleaningIcon {...props} />
    case 7:
      return <DocumentationIcon {...props} />
    case 8:
      return <RepairIcon {...props} />
    case 9:
    default:
      return <LogisticsIcon {...props} />
  }
}
