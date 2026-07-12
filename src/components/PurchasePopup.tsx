import { useEffect, useState } from 'react';
import { livePurchases } from '../data/packages';

interface Purchase { name: string; avatar: string; coins: string; price: string; }

export default function PurchasePopup() {
  const [current, setCurrent] = useState<Purchase | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const show = () => {
      const p = livePurchases[Math.floor(Math.random() * livePurchases.length)];
      setCurrent(p);
      setVisible(true);
      setTimeout(() => setVisible(false), 4000);
    };

    const schedule = () => {
      const delay = 12000 + Math.random() * 8000;
      return setTimeout(() => { show(); schedule(); }, delay);
    };

    const init = setTimeout(show, 3000);
    const loop = setTimeout(() => schedule(), 3000 + 4500);

    return () => { clearTimeout(init); clearTimeout(loop); };
  }, []);

  if (!current) return null;

  return (
    <div className={`fixed bottom-[100px] left-5 z-50 flex items-center gap-3 rounded-2xl px-4 py-3 min-w-[240px] max-w-[300px] pointer-events-none transition-all duration-500
      ${visible ? 'animate-slide-in' : 'animate-slide-out opacity-0'}`}
      style={{
        background: 'rgba(10,18,50,0.96)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(16,185,129,0.4)',
        boxShadow: '0 8px 32px rgba(16,185,129,0.15)',
      }}>
      <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0"
        style={{ background: 'linear-gradient(135deg,#a855f7,#3b82f6)', border: '2px solid rgba(168,85,247,0.4)' }}>
        {current.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-main font-bold text-sm text-white truncate">{current.name} purchased</div>
        <div className="text-xs font-semibold text-emerald-400">{current.coins} for {current.price}</div>
        <div className="text-[10px] text-slate-500">Just now</div>
      </div>
      <div className="flex-shrink-0 text-[10px] font-bold px-2 py-1 rounded-full text-white"
        style={{ background: 'linear-gradient(135deg,#059669,#10b981)' }}>
        SOLD
      </div>
    </div>
  );
}
