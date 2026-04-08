import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function MinesIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M32 4L44 20H20L32 4Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
      <path d="M32 4L38 14H26L32 4Z" fill="currentColor" fillOpacity="0.3" />
      <path d="M16 28L32 20L48 28L40 56H24L16 28Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.05" />
      <path d="M32 20V56" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
      <path d="M20 36H44" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
      <circle cx="32" cy="38" r="4" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 60H56" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function AgricultureIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M32 8C32 8 24 16 24 28C24 34 27 38 32 40C37 38 40 34 40 28C40 16 32 8 32 8Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
      <path d="M32 20V56" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 28C28 24 22 24 18 28" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M32 36C36 32 42 32 46 36" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M24 56H40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="16" r="2" fill="currentColor" fillOpacity="0.3" />
    </svg>
  );
}

export function TelecomIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <circle cx="32" cy="32" r="6" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2" />
      <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 2" opacity="0.5" />
      <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1" strokeDasharray="4 2" opacity="0.3" />
      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 2" opacity="0.15" />
      <circle cx="16" cy="16" r="3" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1" />
      <circle cx="48" cy="20" r="3" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1" />
      <circle cx="20" cy="48" r="3" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1" />
      <circle cx="50" cy="46" r="3" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1" />
      <line x1="18" y1="18" x2="28" y2="28" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <line x1="46" y1="22" x2="36" y2="29" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <line x1="22" y1="46" x2="28" y2="36" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <line x1="48" y1="44" x2="37" y2="35" stroke="currentColor" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

export function BTPIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="12" y="28" width="40" height="28" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.05" />
      <rect x="20" y="36" width="8" height="8" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
      <rect x="36" y="36" width="8" height="8" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
      <rect x="28" y="48" width="8" height="8" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15" />
      <path d="M8 28L32 12L56 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="42" y1="4" x2="42" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="38" y1="4" x2="46" y2="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 56H56" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LogisticsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="4" y="24" width="36" height="20" rx="2" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.05" />
      <path d="M40 30H52L58 38V44H40V30Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
      <circle cx="16" cy="48" r="5" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.15" />
      <circle cx="16" cy="48" r="2" fill="currentColor" fillOpacity="0.3" />
      <circle cx="50" cy="48" r="5" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.15" />
      <circle cx="50" cy="48" r="2" fill="currentColor" fillOpacity="0.3" />
      <path d="M12 16L20 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <path d="M8 12L24 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
      <path d="M16 8L28 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />
    </svg>
  );
}

export function CommerceIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.05" />
      <ellipse cx="32" cy="32" rx="10" ry="24" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <path d="M8 32H56" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <path d="M10 20H54" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <path d="M10 44H54" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <path d="M20 14L44 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <path d="M44 14L20 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <circle cx="32" cy="32" r="4" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function EnergyIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M36 4L20 32H30L24 60L48 28H36L36 4Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" strokeLinejoin="round" />
      <path d="M36 4L32 18H26L36 4Z" fill="currentColor" fillOpacity="0.2" />
      <circle cx="14" cy="50" r="6" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.05" />
      <path d="M12 48C12 48 14 46 14 44C14 46 16 48 16 48C16 48 14 50 14 52C14 50 12 48 12 48Z" fill="currentColor" fillOpacity="0.3" />
      <circle cx="52" cy="14" r="4" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <path d="M48 10L56 18" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <path d="M56 10L48 18" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    </svg>
  );
}

export function LogoIcon({ className }: { className?: string }) {
  return null; // Logo is now rendered via next/image — see LogoImage component
}


export const sectorIcons = {
  mines: MinesIcon,
  agriculture: AgricultureIcon,
  telecom: TelecomIcon,
  btp: BTPIcon,
  logistics: LogisticsIcon,
  commerce: CommerceIcon,
  energy: EnergyIcon,
} as const;

export type SectorKey = keyof typeof sectorIcons;
