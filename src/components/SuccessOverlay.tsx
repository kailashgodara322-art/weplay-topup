interface SuccessOverlayProps {
  visible: boolean;
  message: string;
  onClose: () => void;
}

export default function SuccessOverlay({ visible, message, onClose }: SuccessOverlayProps) {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-5"
      style={{ background: 'rgba(4,8,24,0.88)', backdropFilter: 'blur(10px)', animation: 'fadeIn 0.3s ease' }}>
      <div className="animate-pop-in rounded-3xl p-10 text-center w-full max-w-sm"
        style={{
          background: 'rgba(10,18,50,0.97)',
          border: '1px solid rgba(16,185,129,0.4)',
          boxShadow: '0 0 60px rgba(16,185,129,0.2)',
        }}>
        <div className="text-6xl mb-5" style={{ animation: 'bounce 0.5s ease 0.3s both' }}>✅</div>
        <div className="font-game text-xl font-bold text-emerald-400 mb-3">Order Submitted!</div>
        <p className="text-slate-400 text-sm leading-relaxed mb-7 font-main">{message}</p>
        <button onClick={onClose}
          className="w-full py-4 rounded-2xl text-white font-main font-bold text-[1rem] cursor-pointer border-none btn-glow-purple"
          style={{ background: 'linear-gradient(135deg,#a855f7,#7c3aed,#3b82f6)' }}>
          Back to Home
        </button>
      </div>
      <style>{`
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes bounce{from{transform:scale(0)}60%{transform:scale(1.2)}to{transform:scale(1)}}
      `}</style>
    </div>
  );
}
