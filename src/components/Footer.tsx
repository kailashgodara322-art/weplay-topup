type Page = 'home' | 'topup' | 'unban' | 'contact';

interface FooterProps { onNavigate: (p: Page) => void; }

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative text-center pt-10 pb-6 px-5"
      style={{ background: 'rgba(4,8,24,0.92)', borderTop: '1px solid rgba(168,85,247,0.15)' }}>
      <div className="absolute top-0 left-0 right-0 h-px glow-line" />

      <div className="flex items-center justify-center gap-3 mb-5">
        <img src="/logo.jpg" alt="WePlay TopUp" className="w-9 h-9 rounded-xl object-cover"
          style={{ border: '1px solid rgba(168,85,247,0.4)' }} />
        <span className="font-game font-bold text-[1rem] neon-text">WePlay TopUp</span>
      </div>

      <div className="flex items-center justify-center gap-6 mb-5 flex-wrap">
        <button onClick={() => {}} className="text-slate-500 hover:text-purple-300 text-sm font-main font-medium transition-colors bg-transparent border-none cursor-pointer">
          Terms &amp; Conditions
        </button>
        <button onClick={() => {}} className="text-slate-500 hover:text-purple-300 text-sm font-main font-medium transition-colors bg-transparent border-none cursor-pointer">
          Privacy Policy
        </button>
        <button onClick={() => onNavigate('contact')} className="text-slate-500 hover:text-purple-300 text-sm font-main font-medium transition-colors bg-transparent border-none cursor-pointer">
          Contact
        </button>
      </div>

      <p className="text-slate-600 text-xs font-main">
        Copyright &copy; <span className="text-purple-400">WePlay TopUp</span> 2024 — All Rights Reserved
      </p>
    </footer>
  );
}
