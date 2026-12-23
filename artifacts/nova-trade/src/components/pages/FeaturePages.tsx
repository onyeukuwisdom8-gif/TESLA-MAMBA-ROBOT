import PageShell, { type FeaturePage } from '@/components/pages/PageShell';
import type { ToastType } from '@/components/Toast';

export interface FeatureProps { onBack: () => void; onNavigate: (page: FeaturePage) => void; onOpenLogin: () => void; onOpenSignUp: () => void; onLaunchDashboard: () => void; notify: (type: ToastType, message: string) => void; }

type Item = { title: string; text: string; points?: string[] };
type Section = {
  id: string; label: string; heading: string; intro?: string; paragraphs?: string[];
  items?: Item[]; steps?: Item[]; faq?: Item[]; note?: string; image?: boolean;
  table?: { head: string[]; rows: string[][]; note?: string };
};
interface PageData {
  id: FeaturePage; eyebrow: string; title: string; intro: string; poster: string; video: string;
  image: string; imageAlt: string; sections: Section[]; ctaTitle: string; ctaText: string;
}

const DATA: Record<FeaturePage, PageData> = {
  market: {
    id: 'market', eyebrow: 'Market', title: 'All your markets in one place',
    intro: 'Forex, crypto, gold, stocks and indices — watched by the Mamba Robot for anyone, anytime, while you sleep. Explore each market family below and learn what moves it before you risk any money.',
    poster: '/pages/market-poster.webp', video: '/pages/market-video.mp4', image: '/pages/market-image.webp', imageAlt: 'Candlestick market chart',
    ctaTitle: 'Watch the markets with the Mamba Robot', ctaText: 'Open an account, learn the market you like, and let the robot keep watching while you work, rest or sleep.',
    sections: [
      { id: 'overview', label: 'Overview', heading: 'One market view, many opportunities', intro: 'A market is simply a place where buyers and sellers meet and agree a price. When more people want to buy, price can rise. When more people want to sell, price can fall. The Mamba Robot watches those price movements across the main market families so you do not need to stare at five different apps.',
        paragraphs: ['Busy people miss moves. A price can change while you are at work, in traffic, with family, or asleep. That is the problem the Mamba Robot is built for: it keeps watching the markets you choose, follows the rules on your account, and records what happened so you can review it later with clear eyes.', 'Watching is not the same as winning. Every market can move against a trade, sometimes very fast. Use this page to understand each market family first. Start small, learn how price behaves, and only risk money you can afford to lose.'],
        items: [
          { title: 'Forex', text: 'Currencies traded in pairs, like EUR/USD. It is the largest market in the world and moves with news, interest rates and world events.' },
          { title: 'Crypto', text: 'Digital coins like Bitcoin, Ethereum, Solana, Tron and USDC. Crypto trades day and night and can move sharply in minutes.' },
          { title: 'Gold & commodities', text: 'Gold is the classic safe-haven metal. Traders watch it closely when the world feels uncertain or inflation is high.' },
          { title: 'Stocks & indices', text: 'Shares in companies, and indices like US 500 that track many big companies together in one price.' },
        ] },
      { id: 'families', label: 'Market families', heading: 'Know each market family', intro: 'Each family has its own character. Some move slowly and steadily. Others jump. Knowing the character helps you choose settings that fit your comfort and your schedule.', image: true,
        items: [
          { title: 'Forex — currency pairs', text: 'In forex you always trade one currency against another. EUR/USD asks: how many US dollars is one euro worth? If you think the euro will grow stronger, you buy. If you think it will weaken, you sell.', points: ['Moves most when London and New York are open', 'News like jobs data and central-bank decisions can shake it', 'Good for people who like steady, liquid markets'] },
          { title: 'Crypto — coins that never sleep', text: 'Bitcoin, Ethereum, Solana, Tron and USDC trade twenty-four hours a day, seven days a week. That makes crypto attractive for a robot that watches while you sleep, but it also means big moves can happen at 3am.', points: ['Open all day, all night, all weekend', 'Very volatile — gains and losses can both be fast', 'News, regulation and big buyers move it strongly'] },
          { title: 'Gold — the safe haven', text: 'Gold (XAU/USD) has been money for thousands of years. When investors are afraid, they often buy gold. When the US dollar is strong, gold often feels pressure. The home page carries a live TradingView gold chart so you can see real candles.', points: ['Watched during war, crisis and inflation fears', 'Moves against the US dollar very often', 'A favourite for day and night robot watching'] },
          { title: 'Stocks — pieces of companies', text: 'A stock is a small piece of a company. Its price moves with earnings, products, leadership and the mood of the whole market. One bad report can drop a stock hard, even in a good year.', points: ['Earnings season brings the biggest moves', 'Company news matters more than chart lines', 'Diversify — never put everything on one company'] },
          { title: 'Indices — the whole basket', text: 'An index like US 500 follows hundreds of big companies in one price. Instead of picking one company, you follow the health of the whole basket. Indices suit people who want the broad market view.', points: ['One price for many companies together', 'Moves with the economy and interest rates', 'Often smoother than a single stock'] },
        ] },
      { id: 'example-table', label: 'Example table', heading: 'Example markets at a glance', intro: 'This table shows the kind of markets the robot can watch. The status column is honest: preview prices are examples, not live quotes. The gold chart on the home page is the live TradingView chart.',
        table: { head: ['Market', 'Family', 'Best watched', 'Preview status'], rows: [
          ['EUR/USD', 'Forex', 'London & New York hours', 'Example preview'],
          ['GBP/USD', 'Forex', 'London hours', 'Example preview'],
          ['BTC/USD', 'Crypto', 'Day and night', 'Example preview'],
          ['ETH/USD', 'Crypto', 'Day and night', 'Example preview'],
          ['SOL/USD', 'Crypto', 'Day and night', 'Example preview'],
          ['XAU/USD', 'Gold', 'Day and night', 'Live TradingView chart on home page'],
          ['US 500', 'Index', 'US market hours', 'Example preview'],
        ], note: 'Prices shown anywhere in this preview, other than the TradingView chart, are examples for design only — never live prices and never a promise.' } },
      { id: 'robot-watching', label: 'Robot watching', heading: 'How the robot watches while you sleep', intro: 'You cannot watch every chart. The Mamba Robot can. It follows the markets on your account, checks price against your settings, and keeps a record you can open in the morning.',
        steps: [
          { title: 'You choose the markets', text: 'Pick the families you understand — for example gold and one crypto pair — instead of chasing everything at once.' },
          { title: 'You set the rules', text: 'Your account settings decide how the robot behaves: when it may act, how much risk is allowed, and when it must stop.' },
          { title: 'The robot watches', text: 'Day and night, the robot follows price movement and market conditions, including hours when you are asleep.' },
          { title: 'You review', text: 'Open your dashboard to see activity, history and balance. Change settings, pause, or stop whenever you want. You stay the owner.' },
        ], note: 'A robot follows rules; it does not know the future. Sudden news can move any market against an open trade. Risk controls matter as much as entry rules.' },
      { id: 'chart-basics', label: 'Chart basics', heading: 'Reading a chart, in simple words', intro: 'A candlestick chart tells a short story. Each candle shows where price opened, where it closed, and how high and low it went in that period. Green usually means price closed higher. Red means it closed lower.',
        paragraphs: ['Trend is direction. If highs and lows keep rising, the market is trending up. If they keep falling, it is trending down. If price keeps bouncing between two levels, it is ranging — moving sideways. Many losses come from fighting a strong trend without a plan.', 'Support and resistance are memory levels: places where price turned before. They are not magic walls. Price can break through them, especially on big news. Use them as warning signs, not guarantees.'],
        items: [
          { title: 'Timeframe', text: 'A 5-minute candle tells a very short story. A daily candle tells a bigger one. Longer timeframes usually show the clearer direction.' },
          { title: 'Volatility', text: 'Volatility means how big and fast the moves are. High volatility can create opportunity and danger at the same time.' },
          { title: 'Volume & activity', text: 'Busy hours usually give cleaner moves. Quiet hours can give slow, jumpy prices and wider spreads.' },
        ] },
      { id: 'hours-risk', label: 'Hours & risk', heading: 'Market hours and honest risk', intro: 'Crypto never closes. Forex runs from Sunday evening to Friday night in most of the world. Stocks and indices follow their exchange hours. Gold trades almost around the clock on weekdays. The robot respects the market it is watching — if a market is closed, there is nothing to trade.',
        paragraphs: ['Risk is the price of opportunity. Leverage, where it applies, can grow both profit and loss. A trade can lose more than you expect if price gaps on news. Never trade with rent money, school fees, or borrowed money. If losing the amount would hurt your life, the amount is too big.'],
        items: [
          { title: 'Start small', text: 'Learn with a small amount while you study how the robot and the market behave together.' },
          { title: 'One market first', text: 'Master one family before adding more. Understanding beats excitement.' },
          { title: 'Review weekly', text: 'Read your history every week. What worked? What hurt? Adjust calmly, not in anger.' },
        ] },
      { id: 'faq', label: 'FAQ', heading: 'Market questions, answered simply', faq: [
          { title: 'Which market is best for a beginner?', text: 'The one you understand. Many beginners start by watching gold or one major forex pair because the moves are easier to follow. Crypto is exciting but very volatile. There is no best market — only the market that fits your knowledge and risk comfort.' },
          { title: 'Does the robot trade while I sleep?', text: 'Yes, that is the idea: anyone, anytime, while you sleep. The robot watches the markets on your account and follows your settings. You can pause or stop it from your dashboard whenever you like.' },
          { title: 'Are the prices on this page live?', text: 'No. Table prices in this preview are examples. The embedded TradingView gold chart on the home page shows real chart data from TradingView. Always confirm live prices inside your account before any decision.' },
          { title: 'Can I lose money?', text: 'Yes. Trading is risky and profit is never guaranteed. Prices can move against you quickly. Only risk money you can afford to lose, and use the risk controls on your account.' },
        ] },
    ],
  },
  platform: {
    id: 'platform', eyebrow: 'Platform', title: 'Trade on phone, web and MT5',
    intro: 'One Mamba Robot platform for your phone and computer, made simple for anyone, anytime. Explore how the platform works, what each tool does, and how a trade flows from watching to review.',
    poster: '/pages/platform-poster.webp', video: '/pages/platform-video.mp4', image: '/pages/platform-image.webp', imageAlt: 'Trading platform on computer and phone',
    ctaTitle: 'One platform, day and night', ctaText: 'Create your account and carry the Mamba Robot in your pocket — phone, web and MT5, anyone, anytime, while you sleep.',
    sections: [
      { id: 'overview', label: 'Overview', heading: 'Built for busy people', intro: 'Most people cannot sit in front of charts all day. The platform is designed phone-first: big readable numbers, clear buttons, and the robot status always one tap away. The same account opens on web for a bigger screen, and MT5 tools are there for traders who already know them.',
        paragraphs: ['Everything important is in one dashboard: balance, robot status, open activity, history, deposits, withdrawals and notifications. You should never need to ask, “Where is my money?” or “What did the robot do?” The answer is on the screen, in plain words.'],
        items: [
          { title: 'Mobile first', text: 'Check the robot from bed, bus or office. The layout is made for one hand and a small screen.' },
          { title: 'Web trader', text: 'Open the full platform in a browser when you want charts and history side by side.' },
          { title: 'MT5 connection', text: 'Familiar MetaTrader 5 tools for traders who want them, with Mamba Robot watching.' },
          { title: 'Day & night mode', text: 'The whole website and platform follow the sun/moon button — light by day, dark by night, nothing hidden in either mode.' },
        ] },
      { id: 'tools', label: 'Tools', heading: 'The tools inside the platform', intro: 'Good tools are simple tools. Each feature below has one clear job, so a beginner can learn the platform in an evening and an experienced trader can move fast.', image: true,
        items: [
          { title: 'Live charts', text: 'Candlestick charts with timeframes, so you can see trend, range and volatility before you decide anything.', points: ['Multiple timeframes from minutes to days', 'Clean candles, readable on phone', 'Gold chart powered by TradingView on the home page'] },
          { title: 'Robot controls', text: 'Start, pause and stop controls for the Mamba Robot, with settings you can review before anything runs.', points: ['Clear on/off status', 'Risk settings in plain words', 'You can stop the robot anytime'] },
          { title: 'Copy the robot', text: 'Follow the Mamba Robot strategy from your own account instead of watching charts all day.', points: ['Your account, your balance, your control', 'History shows every action taken', 'Pause copying whenever you choose'] },
          { title: 'Alerts & notifications', text: 'Important events come to you: robot activity, deposit and withdrawal updates, verification and security notices.', points: ['No need to refresh all day', 'Security alerts for account events', 'History of notifications inside the dashboard'] },
          { title: 'History & statements', text: 'Every deposit, withdrawal, trade and fee is recorded. Download statements and review your own performance honestly.', points: ['Full transaction ledger', 'Trade history with dates and results', 'Statements for your records'] },
          { title: 'Wallet', text: 'Deposit and withdraw from the wallet tab, track request status, and see balances clearly before you confirm anything.', points: ['Bank and crypto options shown in dashboard', 'Status tracking for every request', 'No hidden balance tricks'] },
        ] },
      { id: 'trade-flow', label: 'Trade flow', heading: 'How a trade flows, step by step', intro: 'From watching to review, the flow is always the same. Knowing the flow removes fear, because you know what happens next and where to check it.',
        steps: [
          { title: 'Watch', text: 'The robot follows your chosen markets and waits for conditions that match your settings. Most of the time, good trading is patient waiting.' },
          { title: 'Decide by rules', text: 'When conditions match, the robot acts according to the rules and risk controls on your account — not by emotion, not by rumour.' },
          { title: 'Manage', text: 'Open activity is monitored. Risk controls stay active while the trade runs, including while you sleep.' },
          { title: 'Close & record', text: 'When the trade ends, the result is written into your history with dates and amounts, win or lose, for honest review.' },
          { title: 'Review & adjust', text: 'You read the history, learn, and adjust settings calmly. Small steady improvements beat big emotional changes.' },
        ] },
      { id: 'devices', label: 'Devices', heading: 'Phone, computer, MT5 — your choice', intro: 'Start on the phone you already own. Move to web when you want a bigger view. Use MT5 if it is already your habit. Your account and history follow you across devices.',
        table: { head: ['Device', 'Best for', 'What you can do'], rows: [
          ['Android / iPhone', 'Daily checks, alerts, robot status', 'Monitor, pause, deposit, withdraw, read history'],
          ['Web browser', 'Charts and statements side by side', 'Full dashboard without heavy downloads'],
          ['MT5', 'Traders who know MetaTrader', 'Familiar charting tools with robot watching'],
        ], note: 'Platform availability can depend on your country, device and account approval. If a tool is not available to you, the dashboard will say so clearly.' } },
      { id: 'security', label: 'Security', heading: 'Security and session safety', intro: 'Your account holds real money, so the platform treats login seriously. Use a strong unique password, never share codes with anyone, and log out on shared devices.',
        items: [
          { title: 'Your password is yours', text: 'Nobody from the company needs your password or verification codes. Anyone who asks is not helping you.' },
          { title: 'Session awareness', text: 'If you see activity you do not recognise, change your password and contact support from inside your account.' },
          { title: 'Withdrawal codes', text: 'Withdrawals ask for client codes in order before completion. Keep those codes private and enter them only inside your dashboard.' },
        ] },
      { id: 'faq', label: 'FAQ', heading: 'Platform questions, answered simply', faq: [
          { title: 'Do I need a computer?', text: 'No. The platform is phone-first. A computer gives a bigger view, but your phone is enough to monitor the robot, read history and manage your account.' },
          { title: 'What is MT5?', text: 'MetaTrader 5 is a popular trading terminal. If you already know it, you can use its charting tools. If you do not, the mobile and web platform are enough.' },
          { title: 'Can I stop the robot anytime?', text: 'Yes. Robot controls include pause and stop. You own the account and you can change settings or stop activity whenever you choose.' },
          { title: 'Does dark mode hide anything?', text: 'No. The day/night button changes the whole website and platform colours only. Every button, price and warning stays visible in both modes.' },
        ] },
    ],
  },
  account: {
    id: 'account', eyebrow: 'Account', title: 'Your account, clear and secure',
    intro: 'Open an account, verify honestly, fund carefully, connect the Mamba Robot and follow everything in one dashboard. This page explains the full account journey before you sign up.',
    poster: '/pages/account-poster.webp', video: '/pages/account-video.mp4', image: '/pages/account-image.webp', imageAlt: 'Secure account shield',
    ctaTitle: 'Open your account with clear eyes', ctaText: 'Sign up, verify, fund only what you can afford to risk, and let the Mamba Robot watch for anyone, anytime, while you sleep.',
    sections: [
      { id: 'journey', label: 'Journey', heading: 'The account journey, from sign-up to robot', intro: 'Opening an account is a short journey with clear stops. Nothing is hidden: you always know which step you are on and what comes next.',
        steps: [
          { title: 'Sign up', text: 'Create your account with your own email and a strong password only you know. Use an email you control and check often.' },
          { title: 'Verify your details', text: 'Complete the identity checks asked in your dashboard. Verification protects your money and keeps the platform honest.' },
          { title: 'Fund your wallet', text: 'Choose a deposit method shown in your dashboard, follow the instructions exactly, and submit your payment reference or proof.' },
          { title: 'Wait for approval', text: 'Deposits are checked before they are credited. Nothing is credited until the company approves it — that protects both sides.' },
          { title: 'Connect the robot', text: 'Choose your markets and risk settings, review them slowly, then start the Mamba Robot when you are ready.' },
          { title: 'Monitor and review', text: 'Follow balance, activity and history from your dashboard. Pause or stop the robot anytime.' },
        ] },
      { id: 'who', label: 'Who can open', heading: 'Who can open an account?', intro: 'The account is for adults who understand that trading involves risk. You need your own email, your own phone, and identity details that match you. Never open an account in another person\u2019s name, and never let another person trade from your account.',
        paragraphs: ['Availability can depend on your country and on verification. If your country is not supported, or your documents cannot be verified, the account may not be approved. That is a protection, not an insult — honest platforms check before they take money.', 'Trading is not for borrowed money. If you need the money for rent, food, school or debt, keep it away from the market. The robot works best for people who can stay calm when a trade goes red.'],
        items: [
          { title: 'Your own email', text: 'Account messages, security notices and recovery go to your email. Keep control of it.' },
          { title: 'Your own identity', text: 'Name and documents must be yours and must match. Mismatches delay verification.' },
          { title: 'Your own decision', text: 'Nobody should pressure you to deposit. Take your time and read every page.' },
        ] },
      { id: 'verification', label: 'Verification', heading: 'Verification (KYC), explained simply', intro: 'KYC means “know your customer.” The company checks that you are who you say you are. This fights fraud, protects withdrawals, and keeps your account from being used by strangers.', image: true,
        items: [
          { title: 'What may be asked', text: 'Basic personal details and identity documents, as shown in your dashboard. Upload clear, readable copies — blurry photos are the number one cause of delay.' },
          { title: 'Why it matters', text: 'Verified accounts withdraw more smoothly, because the company knows the money is going back to its true owner.' },
          { title: 'If it is delayed', text: 'Check your notifications and email for what is missing. Correct it once, carefully, instead of uploading many times in panic.' },
        ], note: 'Never send your password or verification codes to anyone by chat, email or phone. Verification happens inside your dashboard only.' },
      { id: 'deposits', label: 'Deposits', heading: 'Deposits — methods in the system', intro: 'Inside the dashboard wallet you will see the deposit methods available to your account. The system supports bank transfer and crypto wallet deposits, with instructions shown before you send anything. A separate Mamba deposit form also exists for funding robot subscriptions from your balance.',
        steps: [
          { title: 'Open Wallet → Deposit', text: 'Choose bank or crypto. Read the account or wallet details shown on screen — they are the only details to trust.' },
          { title: 'Send payment', text: 'Send from an account or wallet in your own name where possible, and keep your receipt or transaction reference.' },
          { title: 'Submit proof', text: 'Enter the amount, method and payment reference, and upload proof if the form asks for it.' },
          { title: 'Track status', text: 'Your request stays pending while it is checked. When approved, your balance updates and the deposit appears in history.' },
        ], note: 'Only use deposit details shown inside your own dashboard. Details sent by strangers in chat or social media are a common fraud trick. If a method is not shown in your dashboard, it is not available to your account.' },
      { id: 'withdrawals', label: 'Withdrawals', heading: 'Withdrawals and client codes', intro: 'Withdrawals start in the wallet tab. Choose bank or crypto, enter the destination carefully, and confirm. A withdrawal request stays pending until verification is complete.',
        paragraphs: ['For security, withdrawals ask for six client codes in order: COT (Certificate of Transaction), IMF, TAX, APT, NRT and PIN. The company sets these codes for each user. Enter each code exactly as given, in order, inside your dashboard only. If a code has not been set for you, or you see “code not set by admin,” contact support from your account — do not guess codes and do not pay strangers who promise codes.', 'Check destination details twice before confirming. A wrong bank account number or crypto address can send money where it cannot be recovered. Small test withdrawals are a wise habit when you use a new destination.'],
        items: [
          { title: 'Bank withdrawal', text: 'Enter your bank account details exactly as they appear at your bank. Name mismatches can delay payout.' },
          { title: 'Crypto withdrawal', text: 'Paste the wallet address, then check the first and last characters. Crypto sent to a wrong address is usually gone.' },
          { title: 'Status tracking', text: 'Pending, verifying and completed states are shown in your wallet and notifications, so you never guess.' },
        ] },
      { id: 'balance-fees', label: 'Balance & fees', heading: 'Balance, history and honest fees', intro: 'Your dashboard shows balance, deposits, withdrawals, trades and fees in one ledger. If money moves, there is a record. Read it weekly — it is your truth, better than memory or screenshots.',
        paragraphs: ['Fees, where they apply, are shown in your account activity. This page does not invent fee numbers, because fees can depend on method and account. Before you confirm any deposit, withdrawal or subscription, read the amount and any fee shown on that screen. If something is unclear, ask support before confirming, not after.'],
        items: [
          { title: 'No fake balance', text: 'Balance grows only from approved deposits and real trade results. Nobody should show you a made-up number.' },
          { title: 'Statements', text: 'Download statements for your records, taxes or personal review. Keep them safe.' },
          { title: 'History is a teacher', text: 'Your ledger shows which markets and settings helped or hurt. Learn from it calmly.' },
        ] },
      { id: 'safety', label: 'Safety', heading: 'Keeping your account safe', intro: 'Most account losses to fraud start with a shared password or a rushed tap. Slow down for security — it takes one minute and protects everything.',
        items: [
          { title: 'Strong unique password', text: 'Use a password you use nowhere else. Change it if you ever typed it on a strange page.' },
          { title: 'Codes stay private', text: 'Client codes, email codes and passwords are never for chat. Support will not ask for them.' },
          { title: 'Check the address', text: 'Only log in from the official website. Bookmarks beat links sent by strangers.' },
          { title: 'Log out on shared phones', text: 'If the phone is not only yours, log out every time you finish.' },
        ] },
      { id: 'faq', label: 'FAQ', heading: 'Account questions, answered simply', faq: [
          { title: 'How long does a deposit take?', text: 'It depends on the method and the check. Your request shows pending until approved, then your balance updates. Keep your payment reference ready in case support asks for it.' },
          { title: 'Why does withdrawal ask for codes?', text: 'The six client codes — COT, IMF, TAX, APT, NRT, PIN — confirm the withdrawal is truly yours, in order. Enter them only inside your dashboard. If a code is not set, contact support.' },
          { title: 'Can someone deposit for me?', text: 'Use your own bank account or wallet where possible. Third-party payments can delay verification because the company must confirm the money is really yours.' },
          { title: 'Is profit guaranteed?', text: 'No. Trading can lose money and no robot can promise profit. Anyone who guarantees returns is not telling the truth. Risk only what you can afford to lose.' },
        ] },
    ],
  },
  about: {
    id: 'about', eyebrow: 'About', title: 'About TESLA MAMBA ROBOT',
    intro: 'Built so trading help can reach anyone, anytime — even while you sleep. Read our story, our values, and how human control and robot discipline work together.',
    poster: '/pages/about-poster.webp', video: '/pages/about-video.mp4', image: '/pages/about-image.webp', imageAlt: 'Global trading network',
    ctaTitle: 'Anyone. Anytime. While you Sleep.', ctaText: 'Join TESLA MAMBA ROBOT and let disciplined robot watching support your busy life — with your hand always on the controls.',
    sections: [
      { id: 'story', label: 'Story', heading: 'Why we built the Mamba Robot', intro: 'Markets do not wait for anybody. Prices move during work, during travel, during family time and during sleep. People with busy lives were locked out — not by lack of intelligence, but by lack of hours.',
        paragraphs: ['TESLA MAMBA ROBOT was built to close that gap. The robot watches forex, crypto, gold, stocks and indices with patience no human can keep all night. The human keeps the decisions that matter: which markets, how much risk, when to pause, when to stop.', 'The mamba is fast, focused and disciplined. That is the spirit of the product: quick eyes on the market, calm rules on the account, and honest records for the owner. Speed without discipline is gambling. Discipline without watching is missing the move. We built for both.'] },
      { id: 'mission', label: 'Mission', heading: 'Mission and vision', intro: 'Our mission is simple: make robot trading understandable, reachable and honest for everyday people, starting with the phone in their pocket.',
        items: [
          { title: 'Mission', text: 'Give anyone a disciplined market watcher, clear account records and plain-language education, anytime they need it.' },
          { title: 'Vision', text: 'A world where a nurse on night shift, a driver on the road, or a parent at home can follow global markets without giving up their life to a chart.' },
          { title: 'Promise we can keep', text: 'Clear words, visible history, working controls and honest risk warnings. We do not promise profit, because nobody honestly can.' },
        ] },
      { id: 'anyone', label: 'Anyone, anytime', heading: '“Anyone, anytime, while you sleep” — what it means', intro: 'Anyone means you do not need to be a professional trader to start learning. Anytime means the platform and robot are built for day and night, not office hours. While you sleep means the watching continues when you rest, and the record waits for you in the morning.', image: true,
        items: [
          { title: 'Anyone', text: 'Beginners get simple words and guided pages like this one. Experienced traders get charts, MT5 and full history.' },
          { title: 'Anytime', text: 'Crypto trades all night. Gold and forex move across world time zones. Your dashboard is open when you are awake.' },
          { title: 'While you sleep', text: 'The robot follows your settings through the night. You wake to a record, not a rumour.' },
        ] },
      { id: 'values', label: 'Values', heading: 'The values behind the robot', intro: 'Technology changes. Values should not. These four values decide how we build, how we write, and how we answer when something goes wrong.',
        items: [
          { title: 'Honesty first', text: 'No fake awards, no invented user numbers, no guaranteed returns, no made-up prices presented as live.' },
          { title: 'Owner control', text: 'Your account, your settings, your pause button. The robot serves; it does not rule.' },
          { title: 'Simple words', text: 'If a beginner cannot understand it, we rewrite it. Confusion is a design failure, not a user failure.' },
          { title: 'Records over stories', text: 'History, statements and notifications show what really happened, win or lose.' },
        ] },
      { id: 'human-robot', label: 'Human + robot', heading: 'How human control and robot discipline work together', intro: 'The robot is tireless but not wise. The human is wise but not tireless. Together they cover each other\u2019s weakness.',
        steps: [
          { title: 'Human chooses', text: 'You pick markets, risk level and when the robot may run. These are life decisions, so they stay yours.' },
          { title: 'Robot watches', text: 'The robot follows price and conditions without fear, greed or tiredness, including overnight.' },
          { title: 'Robot acts by rules', text: 'Actions follow the settings and risk controls on the account. No emotion, no chasing, no revenge trading.' },
          { title: 'Human reviews', text: 'You read history, learn from results, and adjust. The final word is always yours.' },
        ] },
      { id: 'transparency', label: 'Transparency', heading: 'Transparency and risk, in the open', intro: 'Trading is risky. Prices can fall as fast as they rise, and a robot cannot remove that truth. What we can remove is confusion: example prices are labelled, the live gold chart is identified, fees appear in activity, and risk warnings are written where you will actually read them.',
        paragraphs: ['We do not claim licences or regulation we do not hold, and we do not copy other companies\u2019 awards or statistics. If a claim matters to you, ask support to show you where it is written. A trustworthy platform welcomes that question.'] },
      { id: 'support', label: 'Support', heading: 'Support and community', intro: 'Help is part of the product. Customer support is available 24/7 through the channels shown on the website and inside your account. Bring your question in simple words — simple questions get clear answers.',
        items: [
          { title: 'Before you deposit', text: 'Ask about verification, methods and fees. Good questions before money moves prevent pain after.' },
          { title: 'While you trade', text: 'Ask about robot status, history entries or notifications you do not understand.' },
          { title: 'If something looks wrong', text: 'Screenshot it, note the time, and contact support from your account. Never share passwords or codes while asking.' },
        ] },
      { id: 'faq', label: 'FAQ', heading: 'About questions, answered simply', faq: [
          { title: 'Is TESLA MAMBA ROBOT part of Tesla the car company?', text: 'No. TESLA MAMBA ROBOT is a trading robot brand. It is not the car company and does not claim its name, logo or endorsement.' },
          { title: 'Do you guarantee profit?', text: 'No, and you should run from anyone who does. Markets are uncertain. We provide watching, rules, records and education — outcomes still carry risk.' },
          { title: 'Who controls my money?', text: 'You do. Deposits, withdrawals, robot settings and the pause button are in your dashboard. Keep your login and codes private so control stays yours.' },
          { title: 'What is coming next?', text: 'We keep improving education, platform tools and market coverage step by step. We announce features when they are ready, not before, and we do not promise dates we cannot keep.' },
        ] },
    ],
  },
};

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Contents({ sections }: { sections: Section[] }) {
  return (
    <nav aria-label="On this page" className="border-y border-border bg-surface-2">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-4 sm:px-6 lg:px-8">
        <span className="mr-1 text-xs font-black uppercase tracking-[0.18em] text-ink-soft/60">Explore</span>
        {sections.map((s) => (
          <button key={s.id} type="button" onClick={() => scrollToId(s.id)} className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-gold-500/50 hover:text-gold-300">
            {s.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

function ItemCards({ items }: { items: Item[] }) {
  return (
    <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <article key={item.title} className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
          <h3 className="text-lg font-bold text-ink">{item.title}</h3>
          <p className="mt-2 leading-relaxed text-ink-soft/75">{item.text}</p>
          {item.points && (
            <ul className="mt-4 space-y-2">
              {item.points.map((point) => (
                <li key={point} className="flex gap-2 text-sm leading-relaxed text-ink-soft/75">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e11d48]" />{point}
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}

function SectionBlock({ section, index, image, imageAlt }: { section: Section; index: number; image?: string; imageAlt?: string }) {
  const alt = index % 2 === 1;
  return (
    <section id={section.id} className={`scroll-mt-24 border-b border-border ${alt ? 'bg-surface-2' : 'bg-surface'}`}>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-gold-300">{section.label}</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl">{section.heading}</h2>
        {section.intro && <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-soft/75">{section.intro}</p>}
        {section.paragraphs?.map((p) => <p key={p.slice(0, 40)} className="mt-4 max-w-3xl leading-relaxed text-ink-soft/75">{p}</p>)}
        {section.image && image && (
          <img src={image} alt={imageAlt ?? ''} className="mt-8 aspect-[16/7] w-full rounded-[28px] border border-border object-cover shadow-xl" loading="lazy" />
        )}
        {section.items && <ItemCards items={section.items} />}
        {section.steps && (
          <ol className="mt-8 grid gap-5 md:grid-cols-2">
            {section.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4 rounded-3xl border border-border bg-surface p-6 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e11d48] font-black text-white">{i + 1}</span>
                <div><h3 className="font-bold text-ink">{step.title}</h3><p className="mt-1 leading-relaxed text-ink-soft/75">{step.text}</p></div>
              </li>
            ))}
          </ol>
        )}
        {section.table && (
          <div className="mt-8">
            <div className="overflow-x-auto rounded-3xl border border-border bg-surface shadow-sm">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead><tr className="border-b border-border bg-surface-3">{section.table.head.map((h) => <th key={h} scope="col" className="px-5 py-4 font-black text-ink">{h}</th>)}</tr></thead>
                <tbody>{section.table.rows.map((row) => (
                  <tr key={row.join('|')} className="border-b border-border last:border-0">
                    {row.map((cell, i) => i === 0
                      ? <th key={cell} scope="row" className="px-5 py-4 font-bold text-ink">{cell}</th>
                      : <td key={cell} className="px-5 py-4 text-ink-soft/75">{cell}</td>)}
                  </tr>
                ))}</tbody>
              </table>
            </div>
            {section.table.note && <p className="mt-4 rounded-2xl bg-surface-3 p-4 text-sm leading-relaxed text-ink-soft/80">{section.table.note}</p>}
          </div>
        )}
        {section.faq && (
          <div className="mt-8 space-y-3">
            {section.faq.map((item) => (
              <details key={item.title} className="group rounded-2xl border border-border bg-surface p-5 shadow-sm">
                <summary className="cursor-pointer list-none font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-4">{item.title}<span aria-hidden="true" className="text-xl leading-none text-gold-300 transition-transform group-open:rotate-45">+</span></span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink-soft/75">{item.text}</p>
              </details>
            ))}
          </div>
        )}
        {section.note && <p className="mt-8 max-w-3xl rounded-2xl border border-gold-500/30 bg-gold-500/10 p-5 leading-relaxed text-ink-soft/85">{section.note}</p>}
      </div>
    </section>
  );
}

function RelatedPages({ current, props }: { current: string; props: FeatureProps }) {
  const links: { id: string; label: string; text: string; action: () => void }[] = [
    { id: 'market', label: 'Market', text: 'Forex, crypto, gold, stocks and indices explained.', action: () => props.onNavigate('market') },
    { id: 'platform', label: 'Platform', text: 'Phone, web, MT5 and every robot tool.', action: () => props.onNavigate('platform') },
    { id: 'account', label: 'Account', text: 'Verification, deposits, withdrawals and safety.', action: () => props.onNavigate('account') },
    { id: 'about', label: 'About', text: 'Our story, values and honest risk promise.', action: () => props.onNavigate('about') },
    { id: 'sign-up', label: 'Sign up', text: 'Create your account and start learning.', action: props.onOpenSignUp },
    { id: 'sign-in', label: 'Login', text: 'Return to your robot and dashboard.', action: props.onOpenLogin },
  ].filter((link) => link.id !== current);
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-black tracking-tight text-ink">Keep exploring</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft/75">Every page opens fresh, in full. Choose where to go next.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <button key={link.id} type="button" onClick={link.action} className="rounded-3xl border border-border bg-surface-2 p-6 text-left shadow-sm transition-colors hover:border-gold-500/50">
              <span className="text-lg font-black text-ink">{link.label}</span>
              <span className="mt-2 block leading-relaxed text-ink-soft/75">{link.text}</span>
              <span className="mt-4 block text-sm font-bold text-gold-300">Open page →</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBlock({ title, text, onSignUp }: { title: string; text: string; onSignUp: () => void }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="rounded-[28px] bg-[#0b1220] p-8 text-center text-white shadow-2xl sm:p-12">
        <h2 className="text-3xl font-black sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-white/70">{text}</p>
        <button type="button" onClick={onSignUp} className="mt-7 rounded-full bg-[#e11d48] px-8 py-4 font-bold text-white shadow-lg">Trade now</button>
        <p className="mx-auto mt-5 max-w-2xl text-xs leading-relaxed text-white/50">Trading is risky and profit is not guaranteed. Only risk money you can afford to lose.</p>
      </div>
    </section>
  );
}

function MediaHero({ data, onSignUp }: { data: PageData; onSignUp: () => void }) {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold-300">{data.eyebrow}</p>
        <h1 className="mt-3 text-4xl font-black leading-[1.02] tracking-tight text-ink sm:text-6xl">{data.title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft/75">{data.intro}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" onClick={onSignUp} className="rounded-full bg-[#e11d48] px-8 py-4 font-bold text-white shadow-lg">Sign up</button>
          <button type="button" onClick={() => scrollToId(data.sections[0].id)} className="rounded-full border border-border bg-surface-2 px-8 py-4 font-bold text-ink">Explore this page</button>
        </div>
      </div>
      <div className="overflow-hidden rounded-[28px] border border-border bg-surface-2 shadow-2xl">
        <video className="aspect-video w-full object-cover" src={data.video} poster={data.poster} autoPlay muted loop playsInline controls preload="metadata" aria-label={`${data.eyebrow} video`} />
      </div>
    </section>
  );
}

export function FeaturePageView({ page, ...props }: FeatureProps & { page: FeaturePage }) {
  const data = DATA[page];
  return (
    <PageShell page={page} {...props}>
      <MediaHero data={data} onSignUp={props.onOpenSignUp} />
      <Contents sections={data.sections} />
      {data.sections.map((section, i) => (
        <SectionBlock key={section.id} section={section} index={i} image={data.image} imageAlt={data.imageAlt} />
      ))}
      <RelatedPages current={page} props={props} />
      <CtaBlock title={data.ctaTitle} text={data.ctaText} onSignUp={props.onOpenSignUp} />
    </PageShell>
  );
}

const AUTH_SECTIONS: Record<'sign-up' | 'sign-in', Section[]> = {
  'sign-up': [
    { id: 'benefits', label: 'Benefits', heading: 'What you get with a Mamba account', intro: 'One account opens the whole platform: robot watching, market pages, wallet, history and support. You learn at your pace, with records for every step.',
      items: [
        { title: 'Robot watching', text: 'The Mamba Robot follows your chosen markets day and night, including while you sleep.' },
        { title: 'Clear dashboard', text: 'Balance, activity, deposits, withdrawals and notifications in one readable place.' },
        { title: 'Phone-first platform', text: 'Full control from your phone, with web and MT5 tools when you want them.' },
        { title: 'Honest records', text: 'Every trade and money movement is written into history. No fake balance, no hidden story.' },
        { title: 'Education pages', text: 'Market, Platform, Account and About pages explain everything in simple words before you risk money.' },
        { title: '24/7 support', text: 'Customer support channels are available day and night for account questions.' },
      ] },
    { id: 'after-signup', label: 'After sign-up', heading: 'Four steps after you sign up', intro: 'Sign-up is only the door. These four steps turn a new account into a calm, controlled robot setup.',
      steps: [
        { title: 'Verify your identity', text: 'Complete the checks in your dashboard with clear documents. Verification protects deposits and withdrawals.' },
        { title: 'Secure the account', text: 'Confirm your email, keep your password unique, and learn where security notices appear.' },
        { title: 'Fund carefully', text: 'Deposit by bank or crypto using only details shown in your dashboard. Start with money you can afford to risk.' },
        { title: 'Choose and start the robot', text: 'Pick markets you understand, set risk controls, review slowly, then start. Pause or stop anytime.' },
      ] },
    { id: 'what-you-need', label: 'What you need', heading: 'What you need before you start', intro: 'Prepare these few things and sign-up will be smooth. Nothing here should be borrowed from another person.', image: true,
      items: [
        { title: 'Your own email', text: 'An email you control and check. Account recovery and security notices go there.' },
        { title: 'A strong password', text: 'Long, unique, and used nowhere else. Never share it with anyone.' },
        { title: 'Identity details', text: 'Your real name and documents for verification. They must match you.' },
        { title: 'A calm risk amount', text: 'Decide your learning amount before depositing. If losing it would hurt, it is too much.' },
      ] },
    { id: 'verification-security', label: 'Verification & security', heading: 'Verification, privacy and security', intro: 'Verification (KYC) confirms you are who you say you are. It fights fraud and makes withdrawals safer. Your documents are used for account checks — keep copies clear and upload only inside your dashboard.',
      paragraphs: ['Privacy matters. Use your own devices where possible, log out on shared phones, and treat client codes like bank PINs. The company will never ask for your password or codes by chat. Anyone who asks is trying to steal the account.'] },
    { id: 'choosing-robot', label: 'Choosing robot', heading: 'Choosing your robot settings wisely', intro: 'New users often want every market at once. Resist that. One market you understand, small risk, and weekly review will teach you more than excitement ever will.',
      items: [
        { title: 'Start with one market', text: 'Gold or one major pair is enough while you learn how the robot behaves.' },
        { title: 'Keep risk small', text: 'Small size keeps emotions calm and keeps you in the game to learn.' },
        { title: 'Review before raising', text: 'Only consider bigger settings after reading several weeks of honest history.' },
      ] },
    { id: 'faq', label: 'FAQ', heading: 'Sign-up questions, answered simply', faq: [
        { title: 'Is sign-up free?', text: 'Creating an account is the first step. Deposits, subscriptions or fees, where they apply, are shown inside your dashboard before you confirm anything. Read each screen before paying.' },
        { title: 'Can I sign up with another person\u2019s details?', text: 'No. Use your own email, name and documents. Accounts in another person\u2019s name create verification and withdrawal problems.' },
        { title: 'I already have an account. Where do I go?', text: 'Use the Login page from the hamburger menu. Do not create a second account — it splits your history and can delay verification.' },
        { title: 'Is profit guaranteed after sign-up?', text: 'No. The robot watches and follows rules, but markets are uncertain and losses are possible. Only risk money you can afford to lose.' },
      ], note: 'Already registered? Open Login from the hamburger menu and continue with your existing account.' },
  ],
  'sign-in': [
    { id: 'dashboard', label: 'Dashboard', heading: 'What your dashboard shows you', intro: 'Login opens your control room. In one glance you should know your balance, whether the robot is running, what happened while you were away, and whether anything needs your attention.',
      items: [
        { title: 'Balance & wallet', text: 'Current balance, deposit and withdrawal requests, and their status — pending, verifying or completed.' },
        { title: 'Robot status', text: 'Running, paused or stopped, with the markets and settings currently active.' },
        { title: 'Open activity', text: 'Trades or robot actions in progress, so nothing surprises you later.' },
        { title: 'History & statements', text: 'Every past trade and money movement, ready to review or download.' },
        { title: 'Notifications', text: 'Trade updates, money updates, verification notices and security alerts in one list.' },
        { title: 'Support access', text: 'Help channels for account questions, day and night.' },
      ] },
    { id: 'robot-check', label: 'Robot check', heading: 'Your two-minute robot check', intro: 'You do not need to watch charts all day. A short calm check, once or twice a day, keeps you in control without stealing your life.',
      steps: [
        { title: 'Check status', text: 'Is the robot running, paused or stopped — and is that what you intended?' },
        { title: 'Read new activity', text: 'Open history and notifications. Understand what happened while you slept or worked.' },
        { title: 'Check balance honestly', text: 'Compare balance with history. Every change should have a record explaining it.' },
        { title: 'Adjust only calmly', text: 'Change settings by plan, not by fear or excitement. Small steady steps win.' },
      ] },
    { id: 'security-tips', label: 'Security tips', heading: 'Login security tips that protect your money', intro: 'Most stolen accounts begin with a shared password or a fake login page. These habits close those doors.', image: true,
      items: [
        { title: 'Use the official site', text: 'Type or bookmark the real address. Do not log in from links sent by strangers.' },
        { title: 'Never share codes', text: 'Passwords, email codes and client codes stay with you. Support will never ask for them.' },
        { title: 'Unique password', text: 'Your trading password should exist nowhere else. Change it if you ever typed it on a strange page.' },
        { title: 'Log out on shared devices', text: 'Borrowed phone, shared computer — log out every time, without exception.' },
      ] },
    { id: 'forgot-help', label: 'Forgot password', heading: 'Forgot your password or locked out?', intro: 'Use the forgot-password option on the login form and follow the email instructions. Check spam or junk folders if the message is slow, and use only the newest recovery email.',
      paragraphs: ['If you no longer control the account email, contact support and be ready to prove your identity through verification. Never pay a stranger who promises to unlock your account — that is a common fraud. Real help comes through official channels only.'] },
    { id: 'new-visitor', label: 'New here?', heading: 'New visitor? Start the right way', intro: 'If you do not have an account yet, do not guess a login. Explore the Market, Platform, Account and About pages first, then sign up with your own email when you understand the risk.',
      steps: [
        { title: 'Explore first', text: 'Read the hamburger pages. Simple words, real risk warnings, no pressure.' },
        { title: 'Sign up', text: 'Create your account with your own email and a strong unique password.' },
        { title: 'Verify and fund carefully', text: 'Complete checks, deposit small, and learn the dashboard before starting the robot.' },
      ] },
    { id: 'faq', label: 'FAQ', heading: 'Login questions, answered simply', faq: [
        { title: 'Why can I not log in?', text: 'Check the email spelling, caps lock, and that you are on the official site. If the password is forgotten, use forgot password and the newest recovery email.' },
        { title: 'Someone asked for my code. What do I do?', text: 'Refuse and block them. Passwords and codes are never needed by support, agents or “helpers” in chat.' },
        { title: 'I see activity I do not recognise.', text: 'Change your password immediately, pause the robot, and contact support from your account with the date and time of the activity.' },
        { title: 'Can I check the robot at night?', text: 'Yes. The dashboard and day/night mode are built for night checks, and the robot keeps watching while you sleep.' },
      ], note: 'Trading is risky and profit is not guaranteed. Login often enough to stay in control, and only risk money you can afford to lose.' },
  ],
};

export function AuthMediaPage({ kind, children, ...props }: FeatureProps & { kind: 'sign-up' | 'sign-in'; children: React.ReactNode }) {
  const signup = kind === 'sign-up';
  const slug = signup ? 'signup' : 'login';
  const sections = AUTH_SECTIONS[kind];
  return (
    <PageShell page={kind} {...props}>
      <section className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-14">
        <div className="rounded-[28px] border border-border bg-surface-2 p-5 shadow-2xl sm:p-8">{children}</div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold-300">{signup ? 'Sign up' : 'Login'}</p>
          <h2 className="mt-3 text-4xl font-black leading-tight text-ink sm:text-5xl">{signup ? 'Anyone. Anytime. While you sleep.' : 'Back to your robot'}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft/75">{signup
            ? 'Join TESLA MAMBA ROBOT — trading help for anyone, anytime, while you sleep. Create the account here, then explore the full guide below before you fund anything.'
            : 'Login to check your Mamba Robot, markets and account. Your dashboard, history and controls are waiting — and the guide below explains every part.'}</p>
          <button type="button" onClick={() => scrollToId(sections[0].id)} className="mt-6 rounded-full border border-border bg-surface-2 px-7 py-3.5 font-bold text-ink">Explore this page</button>
        </div>
        <div className="overflow-hidden rounded-[28px] border border-border bg-surface-2 shadow-2xl lg:col-span-2">
          <video className="aspect-video w-full object-cover" src={`/pages/${slug}-video.mp4`} poster={`/pages/${slug}-poster.webp`} autoPlay muted loop playsInline controls preload="metadata" aria-label={`${signup ? 'Sign up' : 'Login'} video`} />
        </div>
      </section>
      <Contents sections={sections} />
      {sections.map((section, i) => (
        <SectionBlock key={section.id} section={section} index={i} image={`/pages/${slug}-image.webp`} imageAlt={signup ? 'Account sign up checklist' : 'Secure login on phone'} />
      ))}
      <RelatedPages current={kind} props={props} />
      <CtaBlock
        title={signup ? 'Ready when you are' : 'Back to your robot'}
        text={signup ? 'Create the account, verify honestly, fund carefully, and let the Mamba Robot watch while you sleep.' : 'Login, run your two-minute robot check, and rest while the Mamba Robot keeps watching.'}
        onSignUp={signup ? props.onOpenSignUp : props.onOpenLogin}
      />
    </PageShell>
  );
}
