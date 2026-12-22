import { useId } from 'react';
interface Props { className?: string; height?: number; variant?: 'full' | 'icon'; }
/** TESLA MAMBA ROBOT logo: original robot head with mamba curve. No Tesla Inc. mark. */
export default function SheTradeLogoSVG({ className = '', height = 56, variant = 'full' }: Props) {
  const gid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const emblem = (<>
    <defs><linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F5D060"/><stop offset="55%" stopColor="#E8A020"/><stop offset="100%" stopColor="#A85C00"/></linearGradient></defs>
    <circle cx="60" cy="60" r="52" fill="#070A12" stroke={`url(#${gid})`} strokeWidth="3"/>
    <line x1="60" y1="16" x2="60" y2="30" stroke={`url(#${gid})`} strokeWidth="4" strokeLinecap="round"/>
    <circle cx="60" cy="13" r="5" fill="#F5D060"/>
    <rect x="30" y="30" width="60" height="46" rx="14" fill="none" stroke={`url(#${gid})`} strokeWidth="4"/>
    <circle cx="47" cy="50" r="6" fill="#F5D060"/><circle cx="73" cy="50" r="6" fill="#F5D060"/>
    <path d="M44 66 Q60 74 76 66" stroke={`url(#${gid})`} strokeWidth="4" fill="none" strokeLinecap="round"/>
    <path d="M28 92 Q45 80 60 92 Q75 104 92 90" stroke="#22c55e" strokeWidth="5" fill="none" strokeLinecap="round"/>
    <circle cx="94" cy="89" r="4" fill="#22c55e"/>
  </>);
  if (variant === 'icon') return (<svg viewBox="0 0 120 120" height={height} width={height} className={className} aria-label="TESLA MAMBA ROBOT">{emblem}</svg>);
  return (<svg viewBox="0 0 400 120" height={height} width={(400/120)*height} style={{flexShrink:0,maxWidth:'none'}} className={className} aria-label="TESLA MAMBA ROBOT">{emblem}
    <text x="126" y="52" fontFamily="Arial, Helvetica, sans-serif" fontSize="30" fontWeight="800" fill={`url(#${gid})`} letterSpacing="1">TESLA MAMBA</text>
    <text x="128" y="84" fontFamily="Arial, Helvetica, sans-serif" fontSize="24" fontWeight="700" fill="#22c55e" letterSpacing="8">ROBOT</text></svg>);
}
