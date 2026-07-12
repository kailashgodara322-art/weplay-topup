import { Package, packages } from '../data/packages';
import PackageCard from '../components/PackageCard';

type Page = 'home' | 'topup' | 'unban' | 'contact' | 'payment' | 'unban-payment';

interface HomePageProps {
  onNavigate: (p: Page) => void;
  onBuyPackage: (pkg: Package) => void;
}

const stats = [
  { icon: '📡', value: 'ONLINE', label: 'Status', green: true },
  { icon: '🪙', value: '50M+', label: 'Coins Delivered' },
  { icon: '😊', value: '12K+', label: 'Happy Customers' },
  { icon: '🔒', value: '100%', label: 'Secure Payments' },
  { icon: '⚡', value: '<5 Min', label: 'Fast Delivery' },
];

export default function HomePage({ onNavigate, onBuyPackage }: HomePageProps) {
  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #040818 0%, #0a1232 30%, #0d1f5c 60%, #1a0a40 100%)',
        }}>

        {/* Animated background blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute w-[600px] h-[600px] rounded-full opacity-20"
            style={{
              top: '-100px', left: '-100px',
              background: 'radial-gradient(circle, rgba(59,130,246,0.5) 0%, transparent 70%)',
              animation: 'pulseBg 6s ease-in-out infinite',
            }} />
          <div className="absolute w-[500px] h-[500px] rounded-full opacity-15"
            style={{
              bottom: '-100px', right: '-50px',
              background: 'radial-gradient(circle, rgba(168,85,247,0.6) 0%, transparent 70%)',
              animation: 'pulseBg 8s ease-in-out infinite 2s',
            }} />
          <div className="absolute w-[300px] h-[300px] rounded-full opacity-10"
            style={{
              top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
              background: 'radial-gradient(circle, rgba(34,211,238,0.4) 0%, transparent 70%)',
              animation: 'pulseBg 5s ease-in-out infinite 1s',
            }} />
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-5"
          style={{
            backgroundImage: 'linear-gradient(rgba(168,85,247,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
          style={{ background: 'linear-gradient(to top, #040818, transparent)' }} />

        {/* Content grid */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-24 pb-16 flex flex-col lg:flex-row items-center justify-between gap-12">

          {/* Left: Text */}
          <div className="flex-1 max-w-xl text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 font-main font-semibold text-xs tracking-widest uppercase text-purple-300"
              style={{ background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.35)' }}>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-dot" />
              Online &amp; Active
            </div>

            <h1 className="font-game font-black leading-[1.05] mb-5"
              style={{
                fontSize: 'clamp(2.4rem, 7vw, 4rem)',
                background: 'linear-gradient(135deg, #ffffff 0%, #c084fc 40%, #60a5fa 70%, #22d3ee 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
              WePlay<br />TopUp
            </h1>

            <p className="font-main font-semibold mb-3 text-white/70"
              style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', letterSpacing: '0.5px' }}>
              #1 Gaming Coin Top-Up Platform
            </p>

            <p className="font-main font-medium mb-8 text-slate-400"
              style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)' }}>
              <span className="text-cyan-400 font-bold">Fast</span> &bull;{' '}
              <span className="text-cyan-400 font-bold">Secure</span> &bull;{' '}
              <span className="text-cyan-400 font-bold">Instant</span> Coin Delivery
            </p>

            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <button onClick={() => onNavigate('topup')}
                className="btn-glow-purple text-white font-main font-bold text-[1.05rem] px-8 py-4 rounded-2xl border-none cursor-pointer flex items-center gap-2"
                style={{ background: 'linear-gradient(135deg,#a855f7,#7c3aed,#3b82f6)' }}>
                🪙 Buy Coins
              </button>
              <button onClick={() => onNavigate('unban')}
                className="font-main font-bold text-[1.05rem] px-8 py-4 rounded-2xl border-none cursor-pointer transition-all duration-300 hover:-translate-y-0.5 text-blue-300"
                style={{ background: 'rgba(30,63,168,0.2)', border: '1px solid rgba(59,130,246,0.4)', boxShadow: '0 4px 20px rgba(59,130,246,0.2)' }}>
                🛡️ ID Unban
              </button>
            </div>

            {/* Mini stats */}
            <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
              {[
                { v: '50M+', l: 'Coins Delivered' },
                { v: '12K+', l: 'Customers' },
                { v: '<5 Min', l: 'Delivery' },
              ].map(s => (
                <div key={s.l} className="flex flex-col items-center lg:items-start">
                  <div className="font-game font-black text-purple-300 text-lg">{s.v}</div>
                  <div className="font-main text-slate-500 text-xs">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Hero character image */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-[-20px] rounded-full opacity-30"
                style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.8) 0%, transparent 70%)', filter: 'blur(20px)' }} />
              {/* Outer ring */}
              <div className="absolute inset-[-12px] rounded-full border-2 border-purple-500/20 animate-spin"
                style={{ animationDuration: '20s' }} />
              <div className="absolute inset-[-6px] rounded-full border border-cyan-400/10 animate-spin"
                style={{ animationDuration: '15s', animationDirection: 'reverse' }} />

              {/* Character image */}
              <img
                src="/hero-banner.png"
                alt="WePlay Game Character"
                className="relative z-10 animate-float"
                style={{
                  width: 'clamp(200px, 30vw, 340px)',
                  height: 'clamp(200px, 30vw, 340px)',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 0 40px rgba(168,85,247,0.6)) drop-shadow(0 0 80px rgba(59,130,246,0.3))',
                  borderRadius: '24px',
                }}
              />

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 z-20 px-3 py-1.5 rounded-xl font-game font-bold text-xs text-white"
                style={{ background: 'linear-gradient(135deg,#a855f7,#7c3aed)', boxShadow: '0 4px 15px rgba(168,85,247,0.5)' }}>
                ⚡ INSTANT
              </div>
              <div className="absolute -bottom-4 -left-4 z-20 px-3 py-1.5 rounded-xl font-game font-bold text-xs text-white"
                style={{ background: 'linear-gradient(135deg,#059669,#10b981)', boxShadow: '0 4px 15px rgba(16,185,129,0.5)' }}>
                🔒 SECURE
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
          <div className="w-0.5 h-8 rounded-full"
            style={{ background: 'linear-gradient(to bottom, rgba(168,85,247,0.8), transparent)', animation: 'scrollPulse 2s ease-in-out infinite' }} />
        </div>
        <style>{`
          @keyframes pulseBg{0%,100%{transform:scale(1);opacity:.15}50%{transform:scale(1.2);opacity:.25}}
          @keyframes scrollPulse{0%,100%{opacity:.3;transform:translateX(-50%) scaleY(1)}50%{opacity:.8;transform:translateX(-50%) scaleY(1.3)}}
        `}</style>
      </section>

      {/* ── STATS ── */}
      <section className="px-5 py-16 max-w-5xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {stats.map(s => (
            <div key={s.label} className="glass-card p-6 text-center relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40">
              <div className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: 'linear-gradient(90deg,transparent,rgba(168,85,247,0.6),transparent)' }} />
              <div className="text-3xl mb-2">{s.icon}</div>
              {s.green ? (
                <div className="font-game font-black text-emerald-400 text-sm mb-1 flex items-center justify-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-dot" />{s.value}
                </div>
              ) : (
                <div className="font-game font-black text-purple-300 text-[1.15rem] mb-1">{s.value}</div>
              )}
              <div className="font-main font-semibold text-slate-400 text-[0.7rem] uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="glow-line max-w-xl mx-auto" />

      {/* ── PACKAGES ── */}
      <section className="px-5 py-16 max-w-6xl mx-auto">
        <h2 className="font-game font-black text-center mb-2 neon-text" style={{ fontSize: 'clamp(1.4rem,4vw,2.2rem)' }}>🪙 Coin Packages</h2>
        <div className="w-14 h-0.5 mx-auto mb-2 rounded-full" style={{ background: 'linear-gradient(90deg,#a855f7,#3b82f6)', boxShadow: '0 0 10px rgba(168,85,247,0.5)' }} />
        <p className="text-center text-slate-400 font-main font-medium text-sm mb-10">Choose your package — instant delivery after payment verification</p>
        <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))' }}>
          {packages.map(pkg => <PackageCard key={pkg.id} pkg={pkg} onBuy={onBuyPackage} />)}
        </div>
      </section>

      <div className="glow-line max-w-xl mx-auto" />

      {/* ── UNBAN CARD ── */}
      <section className="px-5 py-16 max-w-xl mx-auto text-center">
        <h2 className="font-game font-black mb-2 neon-text" style={{ fontSize: 'clamp(1.4rem,4vw,2rem)' }}>🛡️ ID Unban Service</h2>
        <div className="w-14 h-0.5 mx-auto mb-2 rounded-full" style={{ background: 'linear-gradient(90deg,#a855f7,#3b82f6)' }} />
        <p className="text-slate-400 font-main font-medium text-sm mb-8">Get your banned WePlay account restored quickly</p>

        <div className="relative overflow-hidden rounded-3xl p-10 text-center"
          style={{
            background: 'linear-gradient(135deg,rgba(10,18,50,0.85),rgba(40,10,80,0.85))',
            border: '1px solid rgba(168,85,247,0.45)',
            boxShadow: '0 0 50px rgba(168,85,247,0.18), inset 0 0 40px rgba(168,85,247,0.03)',
          }}>
          <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] pointer-events-none animate-rotate-bg"
            style={{ background: 'conic-gradient(transparent 0deg,rgba(168,85,247,0.06) 60deg,transparent 120deg)' }} />
          <div className="relative z-10">
            <div className="text-5xl mb-4">🛡️</div>
            <div className="font-game font-black text-2xl mb-2"
              style={{ background: 'linear-gradient(135deg,#fff,#c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              WePlay ID Unban
            </div>
            <p className="text-slate-400 font-main text-sm mb-5">Restore your banned WePlay account quickly and securely. Our expert team handles your case professionally.</p>
            <div className="font-game font-black text-purple-300 mb-6" style={{ fontSize: '2.5rem', textShadow: '0 0 20px rgba(168,85,247,0.5)' }}>₹499</div>
            <button onClick={() => onNavigate('unban-payment')}
              className="w-full py-4 rounded-2xl text-white font-main font-bold text-[1.05rem] cursor-pointer border-none btn-glow-purple"
              style={{ background: 'linear-gradient(135deg,#a855f7,#7c3aed,#3b82f6)' }}>
              Request Now →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
