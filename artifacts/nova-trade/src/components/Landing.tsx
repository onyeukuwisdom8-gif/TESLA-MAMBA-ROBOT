import { useEffect, useRef } from 'react';
import { useTheme } from '@/lib/theme-context';
import { InstallAppButton } from '@/components/InstallAppPrompt';

const CANDLES = [42,55,48,62,58,70,64,78,72,86,80,92];
function PhoneChart({ pair, price, dark, seed = 0 }: { pair: string; price: string; dark?: boolean; seed?: number }) {
  const candles = CANDLES.map((v, i) => Math.max(24, Math.min(104, v + Math.round(Math.sin((i + 1) * (seed + 2) * 1.7) * 16) + ((seed * 7 + i * 3) % 11) - 5)));
  return (
    <div className={`phone2 ${dark ? 'pdark' : ''}`}>
      <div className="pnotch" />
      <div className="phead"><span>{pair}</span><b>{price}</b></div>
      <svg viewBox="0 0 200 150" className="pchart" aria-hidden="true">
        {[30,60,90,120].map(y=><line key={y} x1="0" x2="200" y1={y} y2={y} stroke="currentColor" opacity=".12"/>)}
        {candles.map((v,i)=>{const x=8+i*16, up=(i+seed)%3!==1, top=140-v, h=18+(i%4)*7; return (
          <g key={i} stroke={up?'#16c784':'#ff444f'} fill={up?'#16c784':'#ff444f'}>
            <line x1={x+4} x2={x+4} y1={top-8} y2={top+h+8} strokeWidth="2"/>
            <rect x={x} y={top} width="8" height={h} rx="1.5" stroke="none"/>
          </g>);})}
        <polyline points={candles.map((v,i)=>`${12+i*16},${132-v}`).join(' ')} fill="none" stroke="#3861fb" strokeWidth="2.5"/>
      </svg>
      <div className="pbtns"><span className="buy">Buy</span><span className="sell">Sell</span></div>
      <div className="probot">● Mamba Robot watching</div>
    </div>
  );
}

function TradingViewChart() {
  const { theme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.innerHTML = '<div class="tradingview-widget-container__widget" style="height:100%;width:100%"></div>';
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.async = true;
    script.textContent = JSON.stringify({
      width: '100%',
      height: 560,
      symbol: 'OANDA:XAUUSD',
      interval: '240',
      timezone: 'Africa/Lagos',
      theme,
      style: '1',
      locale: 'en',
      backgroundColor: theme === 'dark' ? 'rgba(16, 20, 29, 1)' : 'rgba(255, 255, 255, 1)',
      gridColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.06)' : 'rgba(15, 23, 42, 0.08)',
      allow_symbol_change: false,
      hide_side_toolbar: true,
      hide_top_toolbar: true,
      hide_legend: true,
      hide_volume: true,
      withdateranges: false,
      details: false,
      hotlist: false,
      calendar: false,
      studies: [],
      save_image: false,
      support_host: 'https://www.tradingview.com',
    });
    el.appendChild(script);
    return () => { el.innerHTML = ''; };
  }, [theme]); // rebuild widget when day/night toggles
  return <div className="tvwrap tradingview-widget-container" ref={ref} />;
}

export default function Landing({ onStart, onNavigate }: { onStart: () => void; onNavigate: (p: any) => void }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); }), { threshold: 0.1 });
    root.current?.querySelectorAll('.rv').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  const css = `
  .tmr{--bg:#fff;--bg2:#f7f8fa;--card:#f7f8fa;--ink:#111;--body:#333;--muted:#555;--line:#eef0f3;--phone:#fff;--phone-ink:#111;--phone-border:#111;--panel:#fff;--panel-ink:#111;--cta:#f7f8fa;--cta-ink:#111;--cta-body:#333;--risk:#64748b;font-family:Inter,system-ui,Arial,sans-serif;color:var(--ink);background:var(--bg);overflow:hidden}
  html.dark .tmr{--bg:#070a12;--bg2:#0d1320;--card:#111827;--ink:#fff;--body:#cbd5e1;--muted:#94a3b8;--line:#1a2235;--phone:#10141d;--phone-ink:#fff;--phone-border:#334155;--panel:#10141d;--panel-ink:#fff;--cta:#02040a;--cta-ink:#fff;--cta-body:#cbd5e1;--risk:#94a3b8}.tmr *{box-sizing:border-box}
  .rv{opacity:0;transform:translateY(28px);transition:all .8s cubic-bezier(.2,.8,.2,1)}.rv.on{opacity:1;transform:none}.d1{transition-delay:.1s}.d2{transition-delay:.2s}
  .wrap{position:relative;z-index:2;max-width:1140px;margin:0 auto;width:100%}
  /* HERO — kept as approved */
  .tmr section.hero{position:relative;min-height:calc(100vh - 64px);display:flex;align-items:flex-end;padding:120px 24px 40px;background:#020617;color:#fff;overflow:hidden}
  .hero .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:68% 12%}
  .hero .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(2,6,23,.12) 0%,rgba(2,6,23,.02) 30%,rgba(2,6,23,.55) 62%,rgba(2,6,23,.92) 100%)}
  .hero .kicker{font-size:clamp(24px,3vw,32px);font-weight:800;margin:0 0 4px;color:#fff}
  .hero h1{font-size:clamp(52px,8.5vw,104px);white-space:nowrap;font-weight:900;line-height:1.04;letter-spacing:-.025em;color:#fff;margin:0}
  .hero .sub{font-size:clamp(18px,2.2vw,22px);line-height:1.5;color:#f8fafc;max-width:680px;margin:26px 0 30px}
  html.light .hero .shade{background:linear-gradient(180deg,rgba(2,6,23,0) 0%,rgba(2,6,23,.02) 34%,rgba(2,6,23,.52) 64%,rgba(2,6,23,.90) 100%)}
  .hero h1,.hero .kicker,.hero .sub{text-shadow:0 2px 18px rgba(0,0,0,.45)}
  .redbtn{display:inline-block;background:#ff444f;color:#fff;font-weight:800;border:0;cursor:pointer;border-radius:999px;padding:18px 40px;font-size:18px;transition:.25s}
  .redbtn:hover{background:#e11d48;transform:translateY(-2px)}
  .hero .redbtn{display:block;width:100%;max-width:760px;text-align:center;padding:22px 34px;font-size:20px}
  .hero .installbtn{display:flex;width:100%;max-width:760px;align-items:center;justify-content:center;gap:10px;margin-top:14px;background:#dc2626;color:#fff;font-weight:800;border:2px solid rgba(255,255,255,.85);cursor:pointer;border-radius:999px;padding:18px 34px;font-size:19px;box-shadow:0 14px 34px rgba(220,38,38,.35);transition:.25s}
  .hero .installbtn:hover{background:#b91c1c;transform:translateY(-2px)}
  .hero .installbtn:focus-visible{outline:3px solid #fff;outline-offset:3px}
  /* WHITE DERIV-STYLE SECTIONS */
  .w{background:var(--bg);color:var(--ink);padding:76px 24px}
  .w.grey{background:var(--bg2)}
  .w h2{font-size:clamp(34px,5vw,54px);font-weight:900;letter-spacing:-.02em;line-height:1.08;margin:0 0 16px;color:var(--ink)}
  .w h3{font-size:clamp(28px,4vw,40px);font-weight:900;letter-spacing:-.02em;margin:0 0 14px;color:var(--ink)}
  .w p{font-size:18px;line-height:1.6;color:var(--body);max-width:620px;margin:0 0 14px}
  .learn{color:#ff444f;font-weight:700;font-size:17px;background:none;border:0;cursor:pointer;padding:6px 0}
  .learn:hover{text-decoration:underline}
  .trust{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;text-align:center;padding:44px 24px 8px;background:var(--bg)}
  .trust .t b{display:block;font-size:clamp(26px,4vw,40px);font-weight:900;color:var(--ink)}
  .trust .t span{color:var(--muted);font-size:15px}
  .trust .laurel{color:#c8a24a;font-size:22px;letter-spacing:6px}
  .mrow{display:grid;grid-template-columns:1fr 1fr;gap:44px;align-items:center;padding:54px 0;border-bottom:1px solid var(--line)}
  .mrow:last-child{border-bottom:0}
  .visual{position:relative;display:flex;justify-content:center;min-height:420px;align-items:center}
  .paircards{position:absolute;left:0;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:14px;z-index:3}
  .paircards.right{left:auto;right:0}
  .pcard{border-radius:14px;padding:16px 22px;font-weight:900;font-size:19px;color:#111;min-width:158px;box-shadow:0 10px 28px rgba(0,0,0,.10)}
  .pcard small{display:block;font-weight:600;font-size:13px;opacity:.75}
  .phone2{width:230px;background:var(--phone);color:var(--phone-ink);border:3px solid var(--phone-border);border-radius:36px;padding:20px 16px 18px;box-shadow:0 30px 60px rgba(0,0,0,.18);position:relative}
  .phone2.pdark{background:var(--phone);color:var(--phone-ink)}
  .pnotch{width:74px;height:6px;border-radius:99px;background:currentColor;opacity:.25;margin:0 auto 16px}
  .phead{display:flex;justify-content:space-between;font-size:15px;margin-bottom:8px}.phead b{color:#16c784}
  .pchart{width:100%;height:150px}
  .pbtns{display:flex;gap:10px;margin-top:10px}.pbtns span{flex:1;text-align:center;padding:11px;border-radius:10px;font-weight:800;color:#fff}
  .buy{background:#16c784}.sell{background:#ff444f}
  .probot{text-align:center;color:#16c784;font-size:13px;font-weight:700;margin-top:12px}
  .packs{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;margin-top:38px}
  .pack{background:var(--bg);border:1px solid var(--line);color:var(--ink);border-radius:20px;padding:30px;transition:.3s}
  .pack:hover{transform:translateY(-6px);box-shadow:0 24px 48px rgba(0,0,0,.10)}
  .pack b{font-size:36px;font-weight:900}.pack span{display:block;color:var(--muted);margin:6px 0 18px}
  .pack.hot{border:2px solid #ff444f}.pack .tag{color:#ff444f;font-weight:800;font-size:13px;letter-spacing:.08em}
  .daynight{display:grid;grid-template-columns:1fr 1fr;min-height:560px}
  .dn{position:relative;padding:70px 44px;color:#fff;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-start}
  .dn img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.dn.day img{object-position:72% 38%}.dn.night img{object-position:62% 72%}
  .dn .ov{position:absolute;inset:0}.dn.day .ov{background:linear-gradient(90deg,rgba(8,20,38,.78) 0%,rgba(8,20,38,.45) 48%,rgba(8,20,38,.05) 78%)}
  .dn.night .ov{background:linear-gradient(180deg,rgba(4,10,40,.72),rgba(4,10,40,.18) 52%,rgba(2,4,20,.55))}
  .dn>*{position:relative;z-index:2}.dn h2{font-size:clamp(34px,4.5vw,52px);font-weight:900;margin:0 0 14px}
  .dn p{font-size:18px;line-height:1.6;max-width:420px;margin:0 0 26px}
  .chartpanel{background:var(--panel);border:1px solid var(--line);border-radius:22px;padding:26px;color:var(--panel-ink);box-shadow:0 30px 60px rgba(0,0,0,.22)}
  .tvwrap{width:100%;height:580px;min-height:580px;border-radius:14px;overflow:hidden;background:var(--panel)}
  .tvwrap .tradingview-widget-container__widget{width:100%!important;height:100%!important}
  .tvwrap iframe{width:100%!important;height:100%!important;min-height:560px;display:block;border:0}
  .feat{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px;margin-top:36px}
  .fcard{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:26px;color:var(--ink)}.fcard b{font-size:20px}.fcard p{font-size:16px;color:var(--body);margin-top:8px}
  .copygrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;max-width:560px}
  .copycard{border-radius:16px;padding:22px 16px;color:#fff;font-weight:800;min-height:128px;display:flex;flex-direction:column;justify-content:flex-end}
  .copycard small{font-weight:600;opacity:.85}
  .steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:18px;margin-top:38px}
  .step{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:28px;color:var(--ink)}.num{width:48px;height:48px;border-radius:50%;background:#ff444f;color:#fff;display:grid;place-items:center;font-size:20px;font-weight:900;margin-bottom:16px}
  .cta{background:var(--cta);color:var(--cta-ink);padding:90px 24px;text-align:left}
  .cta h2{font-size:clamp(36px,5vw,58px);font-weight:900;margin:0 0 16px}
  .cta p{font-size:19px;color:var(--cta-body);max-width:620px;line-height:1.6}
  .risk{font-size:13px;line-height:1.7;color:var(--risk);max-width:780px;margin-top:30px}
  @media(max-width:820px){
    .tmr section.hero{padding:96px 20px 36px}.hero .bg{object-position:82% 8%}
    .hero h1{font-size:clamp(38px,11vw,58px)}.hero .kicker{font-size:26px}.hero .sub{font-size:19px}
    .w{padding:56px 20px}.mrow{grid-template-columns:1fr;gap:26px;padding:42px 0}
    .visual{min-height:400px;justify-content:flex-end;padding-right:6px}
    .paircards{left:0}.paircards.right{right:auto;left:0}
    .trust{grid-template-columns:repeat(2,1fr)}
    .daynight{grid-template-columns:1fr}.dn{min-height:480px;padding:52px 24px}
    .copygrid{grid-template-columns:repeat(2,1fr)}
    .chartpanel{padding:16px 12px;border-radius:18px}
    .tvwrap{height:560px;min-height:560px}
  }`;
  const markets = [
    { name:'Forex', pair:'EUR/USD', price:'1.0842', dark:true, cards:[['EUR/USD','Euro / Dollar','#bfe3ff'],['USD/JPY','Dollar / Yen','#ffc7ce']], text:'The Mamba Robot watches the most popular currency pairs day and night, so you do not miss a move while you sleep.' },
    { name:'Derived Indices', pair:'MAMBA 100', price:'1,284.5', cards:[['MAMBA 100','Robot index','#5eead4'],['USD BASKET','Dollar basket','#bfe3ff']], text:'Robot-built indices that move around the clock. The Mamba Robot trades them for anyone, anytime — even while you sleep.' },
    { name:'Stocks', pair:'AAPL', price:'232.40', dark:true, cards:[['AAPL','Apple','#e2e8f0'],['NVDA','NVIDIA','#bbf7d0']], text:'Big global companies, watched by the robot. You rest, the Mamba Robot keeps an eye on the market for you.' },
    { name:'Commodities', pair:'XAU/USD', price:'2,640.10', cards:[['GOLD','XAU/USD','#fde68a'],['OIL','Crude oil','#e2e8f0']], text:'Gold, oil and more. The robot follows commodity moves 24/7 and trades your plan while you sleep.' },
    { name:'Crypto', pair:'BTC/USD', price:'97,420', dark:true, cards:[['BTC','Bitcoin','#fbbf24'],['ETH','Ethereum','#1f2937']], text:'Crypto never sleeps — and neither does the Mamba Robot. It trades Bitcoin and Ethereum round the clock for you.' },
    { name:'Stock Indices', pair:'US 500', price:'5,984.2', cards:[['US 500','S&P 500','#bfe3ff'],['UK 100','FTSE 100','#ffc7ce']], text:'Whole markets in one trade. The robot tracks the top global indices so anyone can trade, anytime.' },
  ];
  const steps=[['Sign Up','Create your account in minutes.'],['Choose a Package','Pick Starter to Ultimate.'],['Robot Trades','Mamba Robot trades while you sleep.'],['Withdraw','Request your payout anytime.']];
  return <div className="tmr" ref={root}><style>{css}</style>
    <section className="hero"><img className="bg" src="/hero-man.webp" alt=""/><div className="shade"/>
      <div className="wrap"><p className="kicker rv on">Trading for</p><h1 className="rv on">Anyone,<br/>Anytime<br/>While you Sleep</h1>
      <p className="sub rv on d1">Widest range of products, markets, platforms with 24/7 customer support.</p>
      <button className="redbtn rv on d2" onClick={onStart}>Trade now</button>
      <InstallAppButton className="installbtn rv on d2" /></div></section>

    <div className="trust">
      {[['50','Mamba Robot packages'],['31','Tradable assets'],['$700','Packages from'],['24/7','Support, day and night']].map(([n,t])=>(
        <div className="t rv" key={t}><div className="laurel">❦</div><b>{n}</b><span>{t}</span></div>))}
    </div>

    <section className="w"><div className="wrap">
      <h2 className="rv">All your markets in<br/>one place</h2>
      <p className="rv d1">One robot for every market. The Mamba Robot trades for anyone, anytime — while you sleep.</p>
      {markets.map((m,i)=>(
        <div className="mrow" key={m.name}>
          <div className="rv"><h3>{m.name}</h3><p>{m.text}</p>
            <button className="learn" onClick={()=>onNavigate('market')}>Learn more &nbsp;›</button></div>
          <div className="visual rv d1">
            <div className={`paircards ${i%2?'right':''}`}>{m.cards.map(([n,s,c])=>(
              <div className="pcard" key={n} style={{background:c,color:c==='#1f2937'?'#fff':'#111'}}>{n}<small>{s}</small></div>))}</div>
            <PhoneChart pair={m.pair} price={m.price} dark={m.dark} seed={i}/>
          </div>
        </div>))}
    </div></section>


    <div className="daynight">
      <div className="dn day"><img src="/trade-day-office.webp" alt="Businesswoman checking her phone in a bright office during the day"/><div className="ov"/>
        <h2 className="rv">Trade all day</h2><p className="rv d1">Forex, gold, stocks and crypto — the Mamba Robot is awake with the markets.</p>
        <div><button className="redbtn rv d2" onClick={onStart}>Trade now</button></div></div>
      <div className="dn night"><img src="/trade-night-sleep.webp" alt="Man sleeping peacefully in bed at night while his phone rests beside him"/><div className="ov"/>
        <h2 className="rv">Trade all night</h2><p className="rv d1">You sleep. The robot keeps trading. Wake up and check what your Mamba Robot did.</p>
        <div><button className="redbtn rv d2" onClick={onStart}>Trade now</button></div></div>
    </div>

    <section className="w"><div className="wrap">
      <h2 className="rv">Trade the way you want</h2>
      <p className="rv d1">Clear charts, simple tools, and a robot doing the hard watching for you. See every move your Mamba Robot makes.</p>
      <div className="chartpanel rv d1">
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:10}}><b>XAU/USD · Gold</b><b style={{color:'#16c784'}}>Robot Active ●</b></div>
        <TradingViewChart/>
        <button className="learn" onClick={()=>onNavigate('market')}>Explore charts &nbsp;›</button>
      </div>
      <div className="feat">
        {[['Simple charts','See price moves clearly, no confusion.'],['Robot signals','The Mamba Robot spots moves for you.'],['Any device','Phone, tablet or laptop — your robot follows you.']].map(([t,d])=>(
          <div className="fcard rv" key={t}><b>{t}</b><p>{d}</p></div>))}
      </div>
    </div></section>

    <section className="w grey"><div className="wrap">
      <h2 className="rv">Mamba Exchange</h2>
      <p className="rv d1">Buy and sell crypto around the clock with clear fees and quick withdrawals — then let the robot trade it for you while you sleep.</p>
      <button className="learn rv d1" onClick={()=>onNavigate('market')}>Explore Exchange &nbsp;›</button>
      <div className="feat">
        {[['BTC','Bitcoin','#f59e0b'],['ETH','Ethereum','#3861fb'],['USDT','Tether','#16c784'],['SOL','Solana','#7c3aed']].map(([n,s,c])=>(
          <div className="fcard rv" key={n}><b style={{color:c}}>● {n}</b><p>{s} — trade anytime, day or night.</p></div>))}
      </div>
    </div></section>

    <section className="w"><div className="wrap">
      <h2 className="rv">Power of MT5,<br/>with the Mamba Robot</h2>
      <p className="rv d1">The world's favourite trading platform meets your robot: forex, stocks, commodities, crypto and indices — traded for anyone, anytime.</p>
      <button className="learn rv d1" onClick={()=>onNavigate('platform')}>Explore MT5 &nbsp;›</button>
      <div className="feat">
        {[['Multiple assets','Forex, gold, crypto, stocks and indices in one account.'],['Tight spreads','Fair prices on every robot trade.'],['Swap-free options','Hold positions overnight while the robot works.']].map(([t,d])=>(
          <div className="fcard rv" key={t}><b>{t}</b><p>{d}</p></div>))}
      </div>
    </div></section>

    <section className="w grey"><div className="wrap">
      <div className="mrow" style={{border:0,padding:0}}>
        <div className="rv"><h2>Copy the<br/>Mamba Robot</h2>
          <p>No expert needed. Pick a package and copy the robot's trades automatically — it trades for anyone, anytime, while you sleep.</p>
          <button className="learn" onClick={onStart}>Start copying &nbsp;›</button></div>
        <div className="copygrid rv d1">
          {[['Starter','$700','#3861fb'],['Silver','$2,500','#64748b'],['Gold','$10,000','#d97706'],['Platinum','$25,000','#0f766e'],['Diamond','$50,000','#7c3aed'],['Ultimate','$70,000','#e11d48']].map(([n,p,c])=>(
            <div className="copycard" key={n} style={{background:c}}><small>{n} package</small>{p}</div>))}
        </div>
      </div>
    </div></section>

    <section className="w"><div className="wrap">
      <h2 className="rv">Optimised payouts</h2>
      <p className="rv d1">Fast, clear withdrawals. Your robot trades while you sleep — your money comes out when you ask.</p>
      <div className="feat">
        {[['Quick withdrawals','Request payout anytime from your dashboard.'],['Clear fees','See every charge before you confirm. No surprises.'],['Secure payments','Bank and crypto payout options, protected.']].map(([t,d])=>(
          <div className="fcard rv" key={t}><b>{t}</b><p>{d}</p></div>))}
      </div>
      <h3 className="rv" style={{marginTop:64}}>How it works</h3>
      <div className="steps">{steps.map(([n,t],i)=>(
        <div className="step rv" key={n}><div className="num">{i+1}</div><b style={{fontSize:19}}>{n}</b><p style={{fontSize:16,marginTop:8}}>{t}</p></div>))}</div>
    </div></section>

    <section className="cta"><div className="wrap">
      <h2 className="rv">Anyone. Anytime.<br/>While you Sleep.</h2>
      <p className="rv d1">Start your Mamba Robot today and let it trade the markets for you, day and night.</p>
      <p style={{marginTop:28}}><button className="redbtn rv d2" onClick={onStart}>Trade now</button></p>
      <p className="risk">Risk warning: Trading Forex, Crypto and CFDs carries risk and you can lose money. Chart data is provided by TradingView. Other prices shown are examples for preview, not live prices. Robot trading does not guarantee profit. Never trade money you cannot afford to lose.</p>
    </div></section>
  </div>;
}
