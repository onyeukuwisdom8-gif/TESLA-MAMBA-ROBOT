import { useEffect, useRef, useState } from 'react';
import Logo from '@/components/SheTradeLogoSVG';

/**
 * Professional splash: orbit rings, then
 * Bitcoin -> Ethereum -> Solana -> Tron -> USDC -> Mamba (Coinmarket Cap),
 * fading into the landing/dashboard. Shows on every app open/refresh
 * (gating lives in App, above the routes).
 * Original coin artwork drawn with CSS/SVG shapes and symbols.
 */
const COINS = [
  { id: 'bitcoin', label: 'Bitcoin', className: 'tmr-btc' },
  { id: 'ethereum', label: 'Ethereum', className: 'tmr-eth' },
  { id: 'solana', label: 'Solana', className: 'tmr-sol' },
  { id: 'tron', label: 'Tron', className: 'tmr-trx' },
  { id: 'usdc', label: 'USDC', className: 'tmr-usdc' },
] as const;

const COIN_MS = 800; // each coin
const LOGO_MS = 1200; // final T brand hold
const FADE_MS = 450;

function CoinArt({ id }: { id: (typeof COINS)[number]['id'] }) {
  if (id === 'bitcoin') return <span className="tmr-symbol" aria-hidden="true">₿</span>;
  if (id === 'ethereum') {
    return (
      <svg viewBox="0 0 100 160" width="42%" role="img" aria-label="Ethereum">
        <path d="M50 0 L96 82 L50 108 L4 82 Z" fill="#dbeafe" opacity=".95" />
        <path d="M50 118 L96 94 L50 160 L4 94 Z" fill="#eff6ff" />
      </svg>
    );
  }
  if (id === 'solana') {
    // Three slanted bars, teal-to-purple, Solana-style.
    return (
      <svg viewBox="0 0 120 100" width="58%" role="img" aria-label="Solana">
        <defs>
          <linearGradient id="tmr-sol-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00ffa3" />
            <stop offset="55%" stopColor="#03e1ff" />
            <stop offset="100%" stopColor="#9945ff" />
          </linearGradient>
        </defs>
        <path d="M28 8 H104 L92 30 H16 Z" fill="url(#tmr-sol-grad)" />
        <path d="M16 40 H92 L104 62 H28 Z" fill="url(#tmr-sol-grad)" />
        <path d="M28 72 H104 L92 94 H16 Z" fill="url(#tmr-sol-grad)" />
      </svg>
    );
  }
  if (id === 'tron') {
    // Red triangular mark, Tron-style.
    return (
      <svg viewBox="0 0 120 110" width="56%" role="img" aria-label="Tron">
        <path d="M60 6 L112 34 L66 104 Z" fill="#ffffff" opacity=".95" />
        <path d="M60 6 L66 104 L14 40 Z" fill="#ffd9d9" />
        <path d="M60 6 L112 34 L14 40 Z" fill="#ffffff" />
        <path d="M60 22 L94 40 L64 84 Z" fill="#e60012" opacity=".9" />
      </svg>
    );
  }
  // USDC: blue coin, white dollar sign inside a ring.
  return (
    <svg viewBox="0 0 120 120" width="72%" role="img" aria-label="USDC">
      <circle cx="60" cy="60" r="52" fill="none" stroke="#ffffff" strokeWidth="5" opacity=".9" />
      <text x="60" y="82" textAnchor="middle" fontSize="64" fontWeight="800" fill="#ffffff" fontFamily="Arial, Helvetica, sans-serif">$</text>
    </svg>
  );
}

export default function Splash({ onDone }: { onDone: () => void }) {
  // Phases 0-4: coins in COINS order. Phase 5: T brand logo. Phase 6: fade out.
  const [phase, setPhase] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    COINS.forEach((_, i) => {
      if (i > 0) timers.push(setTimeout(() => setPhase(i), COIN_MS * i));
    });
    const logoAt = COIN_MS * COINS.length;
    timers.push(setTimeout(() => setPhase(COINS.length), logoAt));
    timers.push(setTimeout(() => setPhase(COINS.length + 1), logoAt + LOGO_MS));
    timers.push(setTimeout(() => doneRef.current(), logoAt + LOGO_MS + FADE_MS));
    return () => timers.forEach(clearTimeout);
  }, []);

  const coin = phase < COINS.length ? COINS[phase] : null;
  const fading = phase > COINS.length;

  return (
    <div className={`tmr-splash ${fading ? 'tmr-splash-out' : ''}`} role="dialog" aria-label="Coinmarket Cap loading">
      <style>{`
        .tmr-splash{position:fixed;inset:0;z-index:9999;background:radial-gradient(ellipse at 50% 42%,#12233d 0%,#070b16 45%,#02040a 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;transition:opacity .45s ease,transform .45s ease;font-family:Arial,Helvetica,sans-serif}
        .tmr-splash-out{opacity:0;transform:scale(1.04);pointer-events:none}
        .tmr-stars{position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 12% 22%,#fff9,transparent),radial-gradient(1px 1px at 82% 16%,#fff8,transparent),radial-gradient(1.5px 1.5px at 68% 78%,#f5d06088,transparent),radial-gradient(1px 1px at 28% 84%,#fff7,transparent),radial-gradient(1px 1px at 45% 10%,#7dd3fc88,transparent),radial-gradient(1.5px 1.5px at 92% 62%,#fff6,transparent);animation:tmrTwinkle 2.4s ease-in-out infinite alternate}
        @keyframes tmrTwinkle{from{opacity:.45}to{opacity:1}}
        .tmr-stage{position:relative;width:min(82vw,430px);height:min(82vw,430px);perspective:900px}
        .tmr-ring{position:absolute;inset:0;border-radius:50%;border:3px solid transparent;filter:drop-shadow(0 0 6px #f5d06066);transform-style:preserve-3d}
        .tmr-ring1{border-top-color:#f5d060;border-bottom-color:#f5d06066;animation:tmrSpin1 3.2s linear infinite}
        .tmr-ring2{inset:9%;border-left-color:#38bdf8;border-right-color:#38bdf866;animation:tmrSpin2 2.6s linear infinite reverse}
        .tmr-ring3{inset:18%;border-top-color:#22c55e;border-right-color:#22c55e55;animation:tmrSpin3 2s linear infinite}
        @keyframes tmrSpin1{from{transform:rotateX(68deg) rotateZ(0)}to{transform:rotateX(68deg) rotateZ(360deg)}}
        @keyframes tmrSpin2{from{transform:rotateY(68deg) rotateZ(0)}to{transform:rotateY(68deg) rotateZ(360deg)}}
        @keyframes tmrSpin3{from{transform:rotateX(55deg) rotateY(30deg) rotateZ(0)}to{transform:rotateX(55deg) rotateY(30deg) rotateZ(360deg)}}
        .tmr-orbit{position:absolute;inset:4%;animation:tmrOrbit 4s linear infinite}
        @keyframes tmrOrbit{to{transform:rotate(360deg)}}
        .tmr-dot{position:absolute;width:11px;height:11px;border-radius:50%;box-shadow:0 0 16px currentColor}
        .tmr-glow{position:absolute;inset:24%;border-radius:50%;background:radial-gradient(circle,#f5d06033,transparent 68%);animation:tmrPulse 1.6s ease-in-out infinite alternate}
        @keyframes tmrPulse{from{transform:scale(.9);opacity:.6}to{transform:scale(1.12);opacity:1}}
        .tmr-coinwrap{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;perspective:800px}
        .tmr-coin{width:44%;aspect-ratio:1;border-radius:50%;display:flex;align-items:center;justify-content:center;animation:tmrFlip .6s cubic-bezier(.2,.8,.3,1) both;box-shadow:0 18px 50px #000c,inset 0 2px 8px #fff8,inset 0 -10px 22px #0006}
        @keyframes tmrFlip{from{transform:rotateY(90deg) scale(.72);opacity:0}60%{transform:rotateY(-14deg) scale(1.05);opacity:1}to{transform:rotateY(0) scale(1);opacity:1}}
        .tmr-symbol{color:#fff;font-size:clamp(52px,15vw,86px);font-weight:800;line-height:1;text-shadow:0 3px 8px #00000055}
        .tmr-btc{background:radial-gradient(circle at 34% 28%,#ffe9a3,#f7931a 52%,#b96a00);border:5px solid #ffd968}
        .tmr-eth{background:radial-gradient(circle at 34% 28%,#bfdbfe,#627eea 52%,#1e3a8a);border:5px solid #93c5fd}
        .tmr-sol{background:radial-gradient(circle at 34% 28%,#2a2a4a,#14142b 60%,#0a0a18);border:5px solid #9945ff}
        .tmr-trx{background:radial-gradient(circle at 34% 28%,#ff8a8a,#e60012 52%,#8f000c);border:5px solid #ff6b6b}
        .tmr-usdc{background:radial-gradient(circle at 34% 28%,#7db8f0,#2775ca 52%,#174a82);border:5px solid #8fc3f2}
        .tmr-logoCoin{background:radial-gradient(circle at 34% 28%,#2a1414,#070a12 65%);border:4px solid #f97316;flex-direction:column}
        .tmr-name{margin-top:26px;text-align:center;min-height:64px}
        .tmr-brand{color:#ffffff;font-size:clamp(22px,6vw,34px);font-weight:800;letter-spacing:3px;animation:tmrUp .7s ease both}
        .tmr-brand span{color:#fb923c}
        .tmr-sub{color:#cbd5e1;font-size:13px;letter-spacing:5px;margin-top:8px;animation:tmrUp .7s .15s ease both}
        @keyframes tmrUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
        .tmr-label{color:#e2e8f0;font-size:16px;letter-spacing:4px;font-weight:700;text-transform:uppercase;animation:tmrUp .45s ease both}
        .tmr-bar{width:180px;height:4px;border-radius:99px;background:#ffffff22;margin-top:18px;overflow:hidden}
        .tmr-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ef4444,#fb923c);animation:tmrLoad 5.2s linear forwards}
        @keyframes tmrLoad{to{width:100%}}
        .tmr-skip{position:absolute;top:22px;right:22px;background:#ffffff14;color:#fff;border:1px solid #ffffff44;border-radius:99px;padding:9px 20px;font-size:14px;font-weight:700;cursor:pointer;backdrop-filter:blur(6px)}
        .tmr-skip:hover{background:#f97316;color:#fff}

        html.light .tmr-splash{background:radial-gradient(ellipse at 50% 42%,#ffffff 0%,#eef4ff 48%,#dbeafe 100%)}
        html.light .tmr-label{color:#1e293b}
        html.light .tmr-sub{color:#475569}
        html.light .tmr-brand{color:#111827}
        html.light .tmr-brand span{color:#ea580c}
        html.light .tmr-skip{background:#ffffffcc;color:#1e293b;border-color:#94a3b8}
        html.light .tmr-skip:hover{background:#f97316;color:#fff}
        html.light .tmr-bar{background:#0f172a22}
        html.light .tmr-stars{opacity:.35}
        @media (prefers-reduced-motion:reduce){
          .tmr-splash{transition:none}
          .tmr-splash *{animation:none!important}
          .tmr-bar i{width:100%}
        }
      `}</style>
      <div className="tmr-stars" />
      <button type="button" className="tmr-skip" onClick={onDone} aria-label="Skip splash">Skip ›</button>
      <div className="tmr-stage">
        <div className="tmr-glow" />
        <div className="tmr-ring tmr-ring1" /><div className="tmr-ring tmr-ring2" /><div className="tmr-ring tmr-ring3" />
        <div className="tmr-orbit">
          <span className="tmr-dot" style={{ top: 0, left: '50%', background: '#f5d060', color: '#f5d060' }} />
          <span className="tmr-dot" style={{ bottom: '8%', left: '6%', background: '#38bdf8', color: '#38bdf8' }} />
          <span className="tmr-dot" style={{ bottom: '8%', right: '6%', background: '#22c55e', color: '#22c55e' }} />
        </div>
        <div className="tmr-coinwrap">
          {coin && (
            <div key={coin.id} className={`tmr-coin ${coin.className}`}>
              <CoinArt id={coin.id} />
            </div>
          )}
          {!coin && <div key="logo" className="tmr-coin tmr-logoCoin"><Logo variant="icon" height={118} /></div>}
        </div>
      </div>
      <div className="tmr-name">
        {coin && <div key={coin.id} className="tmr-label">{coin.label}</div>}
        {!coin && (<><div className="tmr-brand">Coinmarket <span>Cap</span></div><div className="tmr-sub">MAMBA ROBOT</div></>)}
      </div>
      <div className="tmr-bar"><i /></div>
    </div>
  );
}
