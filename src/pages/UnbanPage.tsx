import { ChevronLeft } from 'lucide-react';

type Page = 'home' | 'unban-payment';

interface UnbanPageProps { onNavigate: (p: Page) => void; }

const features = [
  'Fast Resolution', '100% Secure', 'Expert Team', '24/7 Support', 'Money-back Guarantee', 'Quick Process',
];

export default function UnbanPage({ onNavigate }: UnbanPageProps) {
  return (
    <div className="pt-[70px] min-h-screen">
      <div className="max-w-[600px] mx-auto px-5 py-8">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-slate-400 hover:text-purple-300 font-main font-semibold text-sm mb-6 bg-transparent border-none cursor-pointer transition-colors">
          <ChevronLeft size={16} /> Back to Home
        </button>

        <h2 className="font-game font-black text-center mb-1 neon-text" style={{ fontSize: 'clamp(1.4rem,4vw,2.1rem)' }}>🛡️ WePlay ID Unban</h2>
        <div className="w-14 h-0.5 mx-auto mb-2 rounded-full" style={{ background: 'linear-gradient(90deg,#a855f7,#3b82f6)' }} />
        <p className="text-center text-slate-400 font-main text-sm mb-8">Restore your banned account professionally</p>

        <div className="relative overflow-hidden rounded-3xl p-9 text-center"
          style={{
            background: 'linear-gradient(135deg,rgba(10,18,50,0.92),rgba(40,10,80,0.92))',
            border: '1px solid rgba(168,85,247,0.42)',
            boxShadow: '0 0 50px rgba(168,85,247,0.14)',
          }}>
          <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] pointer-events-none animate-rotate-bg"
            style={{ background: 'conic-gradient(transparent 0deg,rgba(168,85,247,0.06) 60deg,transparent 120deg)' }} />

          <div className="relative z-10">
            <div className="text-5xl mb-4">🛡️</div>
            <div className="font-game font-black text-[1.6rem] mb-3"
              style={{ background: 'linear-gradient(135deg,#fff,#c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              ID Unban Service
            </div>
            <p className="text-slate-400 font-main text-sm mb-6">We handle WePlay account bans with professionalism and speed. Our team contacts support and resolves your ban efficiently.</p>

            <div className="grid grid-cols-2 gap-3 mb-6 text-left">
              {features.map(f => (
                <div key={f} className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-slate-400 font-main font-medium text-sm"
                  style={{ background: 'rgba(168,85,247,0.07)', border: '1px solid rgba(168,85,247,0.14)' }}>
                  <span className="text-emerald-400 font-bold">✓</span> {f}
                </div>
              ))}
            </div>

            <div className="font-game font-black text-purple-300 mb-7" style={{ fontSize: '2.8rem', textShadow: '0 0 20px rgba(168,85,247,0.5)' }}>₹499</div>

            <button onClick={() => onNavigate('unban-payment')}
              className="w-full py-4 rounded-2xl text-white font-main font-bold text-[1.05rem] cursor-pointer border-none btn-glow-purple"
              style={{ background: 'linear-gradient(135deg,#a855f7,#7c3aed,#3b82f6)' }}>
              🛡️ Request Unban Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
