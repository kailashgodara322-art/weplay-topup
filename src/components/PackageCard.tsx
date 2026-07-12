import { Package } from '../data/packages';

interface PackageCardProps {
  pkg: Package;
  onBuy: (pkg: Package) => void;
}

export default function PackageCard({ pkg, onBuy }: PackageCardProps) {
  return (
    <div onClick={() => onBuy(pkg)}
      className="glass-card package-card-hover relative overflow-hidden cursor-pointer text-center p-7"
      style={pkg.popular ? { borderColor: 'rgba(168,85,247,0.5)', boxShadow: '0 0 30px rgba(168,85,247,0.18)' } : {}}>

      {/* Radial sheen */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(168,85,247,0.07) 0%, transparent 70%)' }} />

      {/* Popular ribbon */}
      {pkg.popular && (
        <div className="absolute top-4 right-[-28px] text-white text-[0.6rem] font-bold py-1 px-9 tracking-widest uppercase"
          style={{ background: 'linear-gradient(135deg,#a855f7,#7c3aed)', transform: 'rotate(40deg)', boxShadow: '0 2px 10px rgba(168,85,247,0.4)' }}>
          Popular
        </div>
      )}

      {/* Coin icon */}
      <div className="text-5xl mb-3 animate-coin-spin" style={{ filter: 'drop-shadow(0 0 10px rgba(245,158,11,0.6))' }}>🪙</div>

      <div className="font-game text-xs font-semibold text-slate-400 tracking-[2px] uppercase mb-1.5">{pkg.name}</div>

      <div className="font-game font-black mb-3 text-[1.5rem]"
        style={{ background: 'linear-gradient(135deg,#f59e0b,#fbbf24,#fff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
        {pkg.coins}
      </div>

      <div className="flex items-center justify-center gap-2 flex-wrap mb-3">
        <span className="text-[0.65rem] font-bold px-2.5 py-1 rounded-full text-emerald-400 font-main uppercase tracking-wide"
          style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)' }}>
          {pkg.discount}
        </span>
        <span className="text-[0.65rem] font-bold px-2.5 py-1 rounded-full text-amber-300 font-main uppercase tracking-wide"
          style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.3)' }}>
          {pkg.cashback}
        </span>
      </div>

      <div className="font-main font-black text-[1.8rem] text-white mb-4 leading-none">
        <sup className="text-[1rem] align-super text-purple-400">₹</sup>
        {pkg.price.toLocaleString('en-IN')}
      </div>

      <button onClick={e => { e.stopPropagation(); onBuy(pkg); }}
        className="w-full py-3.5 rounded-2xl text-white font-main font-bold text-[1rem] cursor-pointer border-none btn-glow-purple relative z-10"
        style={{ background: 'linear-gradient(135deg,#a855f7,#7c3aed,#3b82f6)' }}>
        Buy Now →
      </button>
    </div>
  );
}
