import { useId } from 'react';
interface Props { className?: string; height?: number; variant?: 'full' | 'icon'; }
/** Coinmarket Cap T brand icon: original bold italic T in a dark circle. No robot mascot or Tesla Inc. mark. */
export default function SheTradeLogoSVG({ className = '', height = 56, variant = 'full' }: Props) {
  const gid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const emblem = (<>
    <defs><linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#ef4444"/><stop offset="55%" stopColor="#f97316"/><stop offset="100%" stopColor="#fb923c"/></linearGradient></defs>
    <circle cx="60" cy="60" r="54" fill="#070A12" stroke={`url(#${gid})`} strokeWidth="3"/>
    <path d="M24 30 H97 L89 48 H70 L63 92 H44 L51 48 H32 Z" fill={`url(#${gid})`}/>
  </>);
  if (variant === 'icon') return (<svg viewBox="0 0 120 120" height={height} width={height} className={className} role="img" aria-label="Coinmarket Cap T logo">{emblem}</svg>);
  return (<svg viewBox="0 0 400 120" height={height} width={(400/120)*height} style={{flexShrink:0,maxWidth:'none'}} className={className} role="img" aria-label="Coinmarket Cap">{emblem}
    <text x="128" y="69" fontFamily="Arial, Helvetica, sans-serif" fontSize="28" fontWeight="800" fill={`url(#${gid})`} letterSpacing="0.5">Coinmarket Cap</text></svg>);
}
