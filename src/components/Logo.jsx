'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: white "W" on a flat signal-red tile with a small grey play flag (same drawing as public/brand/warpiptv-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tt-logo__mark">
      <rect width="64" height="64" rx="6" fill="#c8232d" />
      <text x="32" y="44" textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontSize="36" fontWeight="800" fill="#ffffff" letterSpacing="-1">W</text>
      <path d="M46 10l10 6-10 6z" fill="#9aa8b8" />
    </svg>
  );
}

/** WarpIPTV logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="WarpIPTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Warp</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
