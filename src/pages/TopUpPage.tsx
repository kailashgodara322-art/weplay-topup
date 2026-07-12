import { Package, packages } from '../data/packages';
import PackageCard from '../components/PackageCard';

interface TopUpPageProps { onBuyPackage: (pkg: Package) => void; }

export default function TopUpPage({ onBuyPackage }: TopUpPageProps) {
  return (
    <div className="pt-[70px]">
      <section className="px-5 py-16 max-w-6xl mx-auto">
        <h2 className="font-game font-black text-center mb-2 neon-text" style={{ fontSize: 'clamp(1.5rem,4vw,2.3rem)' }}>🪙 Coin Top Up</h2>
        <div className="w-14 h-0.5 mx-auto mb-2 rounded-full" style={{ background: 'linear-gradient(90deg,#a855f7,#3b82f6)', boxShadow: '0 0 10px rgba(168,85,247,0.5)' }} />
        <p className="text-center text-slate-400 font-main font-medium text-sm mb-12">Premium packages — instant delivery after payment</p>
        <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))' }}>
          {packages.map(pkg => <PackageCard key={pkg.id} pkg={pkg} onBuy={onBuyPackage} />)}
        </div>
      </section>
    </div>
  );
}
