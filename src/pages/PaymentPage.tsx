import { useEffect, useRef, useState } from 'react';
import { Package } from '../data/packages';
import { Copy, Smartphone, ChevronLeft } from 'lucide-react';

interface PaymentPageProps {
  pkg: Package | null;
  onBack: () => void;
  onSuccess: (msg: string) => void;
  showToast: (msg: string) => void;
}

export default function PaymentPage({ pkg, onBack, onSuccess, showToast }: PaymentPageProps) {
  const [seconds, setSeconds] = useState(600);
  const [userId, setUserId] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [utr, setUtr] = useState('');
  const [, setScreenshot] = useState<File | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setSeconds(600);
    timerRef.current = setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [pkg]);

  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');

  const copy = (text: string, msg: string) => {
    navigator.clipboard.writeText(text).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); document.body.removeChild(ta);
    });
    showToast(msg);
  };

  const openUpi = () => {
    if (!pkg) return;
    window.location.href = `upi://pay?pa=jhons@ptaxis&pn=WePlay+TopUp&am=${pkg.price}&cu=INR&tn=WePlay+${encodeURIComponent(pkg.coins)}`;
  };

  const submit = () => {
    if (!userId.trim() || !whatsapp.trim() || !utr.trim()) {
      showToast('Please fill all required fields!'); return;
    }
    onSuccess(`Your order has been received! Our team will verify your payment and deliver ${pkg?.coins ?? 'coins'} to your account within minutes. Check WhatsApp for updates.`);
    setUserId(''); setWhatsapp(''); setUtr(''); setScreenshot(null);
  };

  const inputClass = "w-full rounded-xl px-4 py-3.5 text-white text-[0.95rem] outline-none transition-all duration-200 font-body placeholder-slate-500"
    + " bg-[rgba(10,18,50,0.6)] border border-purple-500/20 focus:border-purple-500/60 focus:shadow-[0_0_0_3px_rgba(168,85,247,0.1)]";

  return (
    <div className="pt-[70px] min-h-screen">
      <div className="max-w-[500px] mx-auto px-5 py-8">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-purple-300 font-main font-semibold text-sm mb-6 bg-transparent border-none cursor-pointer transition-colors">
          <ChevronLeft size={16} /> Back to Packages
        </button>

        <h2 className="font-game font-black text-center mb-1 neon-text" style={{ fontSize: 'clamp(1.3rem,4vw,2rem)' }}>💳 Complete Payment</h2>
        <div className="w-14 h-0.5 mx-auto mb-2 rounded-full" style={{ background: 'linear-gradient(90deg,#a855f7,#3b82f6)' }} />
        <p className="text-center text-slate-400 font-main text-sm mb-6">Pay via UPI and fill the form below</p>

        {/* Package info */}
        <div className="glass-card p-5 mb-4 flex justify-between items-center">
          <div>
            <div className="text-slate-400 font-main text-xs font-semibold uppercase tracking-wide mb-1">Selected Package</div>
            <div className="font-game font-bold text-white text-[1.05rem]">{pkg?.coins ?? '—'}</div>
          </div>
          <div className="text-right">
            <div className="text-slate-400 font-main text-xs font-semibold uppercase tracking-wide mb-1">Amount</div>
            <div className="font-game font-black text-purple-300 text-[1.4rem]">₹{pkg?.price.toLocaleString('en-IN') ?? '—'}</div>
          </div>
        </div>

        {/* Timer */}
        <div className="rounded-2xl p-4 text-center mb-4"
          style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.22)' }}>
          <div className="text-xs font-semibold tracking-[1.5px] uppercase text-red-500 mb-1 font-main">⏰ Session Expires In</div>
          <div className="font-game font-black timer-red text-[2rem] tracking-[4px]">{m}:{s}</div>
        </div>

        {/* QR Card */}
        <div className="glass-card p-7 mb-4 text-center">
          <div className="text-xs font-semibold tracking-[2px] uppercase text-slate-500 mb-4 font-main">Scan &amp; Pay via UPI</div>
          <img src="/qr-code.jpg" alt="Payment QR Code"
            className="w-[220px] h-[220px] rounded-2xl mx-auto mb-5 object-contain bg-white p-2"
            style={{ border: '2px solid rgba(59,130,246,0.4)', boxShadow: '0 0 30px rgba(59,130,246,0.2)' }} />

          {/* UPI ID */}
          <div className="flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 mb-3"
            style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.22)' }}>
            <span className="font-main font-bold text-blue-300 text-[1rem]">jhons@ptaxis</span>
            <button onClick={() => copy('jhons@ptaxis', 'UPI ID Copied!')}
              className="flex items-center gap-1.5 text-blue-300 font-main font-bold text-xs px-3 py-1.5 rounded-lg cursor-pointer border-none transition-all hover:bg-blue-500/20"
              style={{ background: 'rgba(59,130,246,0.18)', border: '1px solid rgba(59,130,246,0.3)' }}>
              <Copy size={12} /> Copy UPI
            </button>
          </div>

          {/* Amount */}
          <div className="flex items-center justify-between gap-3 rounded-xl px-4 py-3.5"
            style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.22)' }}>
            <span className="font-main font-bold text-blue-300 text-[1rem]">₹{pkg?.price.toLocaleString('en-IN') ?? '—'}</span>
            <button onClick={() => pkg && copy(String(pkg.price), 'Amount Copied!')}
              className="flex items-center gap-1.5 text-blue-300 font-main font-bold text-xs px-3 py-1.5 rounded-lg cursor-pointer border-none transition-all hover:bg-blue-500/20"
              style={{ background: 'rgba(59,130,246,0.18)', border: '1px solid rgba(59,130,246,0.3)' }}>
              <Copy size={12} /> Copy Amount
            </button>
          </div>
        </div>

        {/* Open UPI */}
        <button onClick={openUpi}
          className="w-full py-4 rounded-2xl text-white font-main font-bold text-[1.05rem] mb-4 cursor-pointer border-none btn-glow-purple flex items-center justify-center gap-2"
          style={{ background: 'linear-gradient(135deg,#a855f7,#7c3aed,#3b82f6)' }}>
          <Smartphone size={18} /> Open UPI App &amp; Pay
        </button>

        {/* Order Form */}
        <div className="glass-card p-7">
          <h3 className="font-game font-bold text-purple-300 text-sm uppercase tracking-widest mb-5">📋 Order Details</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-slate-400 font-main font-semibold text-xs uppercase tracking-wide mb-2">WePlay User ID</label>
              <input className={inputClass} value={userId} onChange={e => setUserId(e.target.value)} placeholder="Enter your WePlay User ID" />
            </div>
            <div>
              <label className="block text-slate-400 font-main font-semibold text-xs uppercase tracking-wide mb-2">WhatsApp Number</label>
              <input className={inputClass} type="tel" value={whatsapp} onChange={e => setWhatsapp(e.target.value)} placeholder="Enter your WhatsApp number" />
            </div>
            <div>
              <label className="block text-slate-400 font-main font-semibold text-xs uppercase tracking-wide mb-2">Transaction ID (UTR)</label>
              <input className={inputClass} value={utr} onChange={e => setUtr(e.target.value)} placeholder="Enter UPI Transaction ID / UTR" />
            </div>
            <div>
              <label className="block text-slate-400 font-main font-semibold text-xs uppercase tracking-wide mb-2">Upload Payment Screenshot</label>
              <input type="file" accept="image/*"
                onChange={e => setScreenshot(e.target.files?.[0] ?? null)}
                className="w-full rounded-xl px-4 py-3 text-slate-300 text-sm cursor-pointer bg-[rgba(10,18,50,0.6)] border border-purple-500/20 font-main file:bg-purple-500/20 file:border file:border-purple-500/30 file:text-purple-300 file:rounded-lg file:px-3 file:py-1.5 file:text-xs file:font-semibold file:cursor-pointer file:mr-3 file:font-main" />
            </div>
          </div>
          <button onClick={submit}
            className="w-full py-4 rounded-2xl text-white font-main font-bold text-[1.05rem] mt-6 cursor-pointer border-none btn-glow-purple flex items-center justify-center gap-2"
            style={{ background: 'linear-gradient(135deg,#a855f7,#7c3aed,#3b82f6)' }}>
            🚀 Submit Order
          </button>
        </div>
      </div>
    </div>
  );
}
