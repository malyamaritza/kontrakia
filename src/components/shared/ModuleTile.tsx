import { cn } from '@/lib/cn';

export type ModuleKey =
  | 'jobs'
  | 'auctions'
  | 'bids'
  | 'search'
  | 'contracts'
  | 'payments'
  | 'activity'
  | 'notifications'
  | 'history'
  | 'profile';

type ModuleTone = 'sand' | 'bay' | 'rust' | 'mist';

function getModuleTone(module: ModuleKey): ModuleTone {
  switch (module) {
    case 'jobs':
    case 'auctions':
    case 'bids':
    case 'search':
      return 'sand';
    case 'contracts':
      return 'bay';
    case 'payments':
      return 'rust';
    case 'activity':
    case 'notifications':
    case 'history':
    case 'profile':
    default:
      return 'mist';
  }
}

const TONE_CLASSES: Record<ModuleTone, string> = {
  sand: 'bg-mod-sand-bg text-mod-sand-fg',
  bay: 'bg-mod-bay-bg text-mod-bay-fg',
  rust: 'bg-mod-rust-bg text-mod-rust-fg',
  mist: 'bg-mod-mist-bg text-mod-mist-fg',
};

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-7 w-7 rounded-chip',
  md: 'h-9 w-9 rounded-field',
  lg: 'h-10 w-10 rounded-field',
};

const ICON_SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-4 w-4',
  md: 'h-[18px] w-[18px]',
  lg: 'h-5 w-5',
};

function ModuleIcon({ module, className }: { module: ModuleKey; className?: string }) {
  const shared = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
  };

  switch (module) {
    case 'jobs':
    case 'auctions':
    case 'bids':
      return (
        <svg {...shared}>
          <path d="M14 5l5 5-8.5 8.5a2.12 2.12 0 0 1-3 0L4 15a2.12 2.12 0 0 1 0-3L12.5 3.5A2 2 0 0 1 14 5z" />
          <circle cx="15" cy="9" r="1.25" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'contracts':
      return (
        <svg {...shared}>
          <path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
          <path d="M14 3v5h5" />
          <path d="M9 13h6M9 17h4" />
        </svg>
      );
    case 'payments':
      return (
        <svg {...shared}>
          <rect x="3" y="6" width="18" height="12" rx="2.5" />
          <path d="M3 10h18" />
          <circle cx="16" cy="14" r="1.25" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'search':
      return (
        <svg {...shared}>
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
        </svg>
      );
    case 'notifications':
      return (
        <svg {...shared}>
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8" />
          <path d="M10.3 20a2 2 0 0 0 3.4 0" />
        </svg>
      );
    case 'history':
      return (
        <svg {...shared}>
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case 'profile':
      return (
        <svg {...shared}>
          <circle cx="12" cy="8.5" r="3.5" />
          <path d="M5 19.5a7 7 0 0 1 14 0" />
        </svg>
      );
    case 'activity':
    default:
      return (
        <svg {...shared}>
          <path d="M4 12h3.5l2.5-6 4 12 2.5-6H20" />
        </svg>
      );
  }
}

export interface ModuleTileProps {
  module: ModuleKey;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ModuleTile({ module, size = 'md', className }: ModuleTileProps) {
  const tone = getModuleTone(module);
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center',
        TONE_CLASSES[tone],
        SIZE_CLASSES[size],
        className,
      )}
    >
      <ModuleIcon module={module} className={ICON_SIZE_CLASSES[size]} />
    </span>
  );
}
