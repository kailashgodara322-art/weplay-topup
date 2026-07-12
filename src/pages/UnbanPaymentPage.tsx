import { useEffect, useRef, useState } from 'react';
import { Copy, Smartphone, ChevronLeft } from 'lucide-react';

interface UnbanPaymentPageProps {
  onBack: () => void;
  onSuccess: (msg: string) => void;
  showToast: (msg: string) => void;
}

export default function UnbanPaymentPage({ onBack, onSuccess, showToast }: UnbanPaymentPageProps) {
  const [seconds, setSeconds] = useState(600);
  const [userId, setUserId] = useState('');
  const [utr, setUtr] = useState('');
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setSeconds(600);
    timerRef.current = setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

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

  const submit = () => {
    if (!userId.trim() || !utr.trim()) { showToast('Please fill all required fields!'); return; }
    onSuccess('Your ID Unban request has been submitted! Our team will process your case and contact you via WhatsApp within 24 hours.');
    setUserId(''); setUtr('');
  };

  const inputClass = "w-full rounded-xl px-4 py-3.5 text-white text-[0.95rem] outline-none transition-all duration-200 font-body placeholder-slate-500"
    + " bg-[rgba(10,18,50,0.6)] border border-purple-500/20 focus:border-purple-500/60 focus:shadow-[0_0_0_3px_rgba(168,85,247,0.1)]";

  return (
    <div className="pt-[70px] min-h-screen">
      <div className="max-w-[500px] mx-auto px-5 py-8">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-purple-300 font-main font-semibold text-sm mb-6 bg-transparent border-none cursor-pointer transition-colors">
          <ChevronLeft size={16} /> Back
        </button>

        <h2 className="font-game font-black text-center mb-1 neon-text" style={{ fontSize: 'clamp(1.3rem,4vw,2rem)' }}>🛡️ ID Unban Payment</h2>
        <div className="w-14 h-0.5 mx-auto mb-2 rounded-full" style={{ background: 'linear-gradient(90deg,#a855f7,#3b82f6)' }} />
        <p className="text-center text-slate-400 font-main text-sm mb-6">Pay ₹499 to request your account unban</p>

        <div className="glass-card p-5 mb-4 flex justify-between items-center">
          <div>
            <div className="text-slate-400 font-main text-xs font-semibold uppercase tracking-wide mb-1">Service</div>
            <div className="font-game font-bold text-white text-[1rem]">WePlay ID Unban</div>
          </div>
          <div className="text-right">
            <div className="text-slate-400 font-main text-xs font-semibold uppercase tracking-wide mb-1">Amount</div>
            <div className="font-game font-black text-purple-300 text-[1.4rem]">₹499</div>
          </div>
        </div>

        <div className="rounded-2xl p-4 text-center mb-4"
          style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.22)' }}>
          <div className="text-xs font-semibold tracking-[1.5px] uppercase text-red-500 mb-1 font-main">⏰ Session Expires In</div>
          <div className="font-game font-black timer-red text-[2rem] tracking-[4px]">{m}:{s}</div>
        </div>

        <div className="glass-card p-7 mb-4 text-center">
          <div className="text-xs font-semibold tracking-[2px] uppercase text-slate-500 mb-4 font-main">Scan &amp; Pay via UPI</div>
          <img src="/qr-code.jpg" alt="Payment QR Code"
            className="w-[220px] h-[220px] rounded-2xl mx-auto mb-5 object-contain bg-white p-2"
            style={{ border: '2px solid rgba(59,130,246,0.4)', boxShadow: '0 0 30px rgba(59,130,246,0.2)' }} />

          <div className="flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 mb-3"
            style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.22)' }}>
            <span className="font-main font-bold text-blue-300">jhons@ptaxis</span>
            <button onClick={() => copy('jhons@ptaxis', 'UPI ID Copied!')}
              className="flex items-center gap-1.5 text-blue-300 font-main font-bold text-xs px-3 py-1.5 rounded-lg cursor-pointer border-none"
              style={{ background: 'rgba(59,130,246,0.18)', border: '1px solid rgba(59,130,246,0.3)' }}>
              <Copy size={12} /> Copy UPI
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl px-4 py-3.5"
            style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.22)' }}>
            <span className="font-main font-bold text-blue-300">₹499</span>
            <button onClick={() => copy('499', 'Amount Copied!')}
              className="flex items-center gap-1.5 text-blue-300 font-main font-bold text-xs px-3 py-1.5 rounded-lg cursor-pointer border-none"
              style={{ background: 'rgba(59,130,246,0.18)', border: '1px solid rgba(59,130,246,0.3)' }}>
              <Copy size={12} /> Copy Amount
            </button>
          </div>
        </div>

        <button onClick={() => { window.location.href = 'upi://pay?pa=jhons@ptaxis&pn=WePlay+TopUp&am=499&cu=INR&tn=WePlay+ID+Unban'; }}
          className="w-full py-4 rounded-2xl text-white font-main font-bold text-[1.05rem] mb-4 cursor-pointer border-none btn-glow-purple flex items-center justify-center gap-2"
          style={{ background: 'linear-gradient(135deg,#a855f7,#7c3aed,#3b82f6)' }}>
          <Smartphone size={18} /> Open UPI App &amp; Pay
        </button>

        <div className="glass-card p-7">
          <h3 className="font-game font-bold text-purple-300 text-sm uppercase tracking-widest mb-5">📋 Unban Request Details</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-slate-400 font-main font-semibold text-xs uppercase tracking-wide mb-2">WePlay ID Number</label>
              <input className={inputClass} value={userId} onChange={e => setUserId(e.target.value)} placeholder="Enter your WePlay ID Number" />
            </div>
            <div>
              <label className="block text-slate-400 font-main font-semibold text-xs uppercase tracking-wide mb-2">Transaction ID (UTR)</label>
              <input className={inputClass} value={utr} onChange={e => setUtr(e.target.value)} placeholder="Enter UPI Transaction ID / UTR" />
            </div>
            <div>
              <label className="block text-slate-400 font-main font-semibold text-xs uppercase tracking-wide mb-2">Upload Payment Screenshot</label>
              <input type="file" accept="image/*"
                className="w-full rounded-xl px-4 py-3 text-slate-300 text-sm cursor-pointer bg-[rgba(10,18,50,0.6)] border border-purple-500/20 font-main file:bg-purple-500/20 file:border file:border-purple-500/30 file:text-purple-300 file:rounded-lg file:px-3 file:py-1.5 file:text-xs file:font-semibold file:cursor-pointer file:mr-3 file:font-main" />
            </div>
          </div>
          <button onClick={submit}
            className="w-full py-4 rounded-2xl text-white font-main font-bold text-[1.05rem] mt-6 cursor-pointer border-none btn-glow-purple"
            style={{ background: 'linear-gradient(135deg,#a855f7,#7c3aed,#3b82f6)' }}>
            🛡️ Submit Unban Request
          </button>
        </div>
      </div>
    </div>
  );
}
