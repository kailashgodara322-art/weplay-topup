import { useState } from 'react';
import { Menu, X } from 'lucide-react';

type Page = 'home' | 'topup' | 'unban' | 'contact';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const navItems: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Coin Top Up', page: 'topup' },
  { label: 'ID Unban', page: 'unban' },
  { label: 'Contact', page: 'contact' },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (page: Page) => {
    onNavigate(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-[70px] flex items-center justify-between px-5"
        style={{
          background: 'rgba(4,8,24,0.88)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(168,85,247,0.18)',
          boxShadow: '0 1px 0 0 rgba(168,85,247,0.15)',
        }}>
        {/* Brand */}
        <button onClick={() => handleNav('home')}
          className="flex items-center gap-3 group cursor-pointer bg-transparent border-none">
          <img src="/logo.jpg" alt="WePlay TopUp Logo"
            className="w-11 h-11 rounded-xl object-cover"
            style={{ border: '2px solid rgba(168,85,247,0.5)', boxShadow: '0 0 12px rgba(168,85,247,0.4)' }} />
          <div className="text-left">
            <div className="font-game text-[0.95rem] font-bold neon-text leading-tight">WePlay TopUp</div>
            <div className="font-main text-[0.55rem] font-normal tracking-[2px] text-cyan-400 uppercase">Premium Gaming Store</div>
          </div>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-1 list-none">
          {navItems.map(item => (
            <li key={item.page}>
              <button onClick={() => handleNav(item.page)}
                className={`font-main font-semibold text-[0.9rem] px-4 py-2 rounded-xl transition-all duration-200 border-none cursor-pointer tracking-wide ${
                  currentPage === item.page
                    ? 'text-purple-300 bg-purple-500/10'
                    : 'text-slate-400 bg-transparent hover:text-purple-300 hover:bg-purple-500/10'
                }`}>
                {item.label}
                {currentPage === item.page && (
                  <div className="mx-auto mt-0.5 w-5 h-0.5 bg-purple-400 rounded-full" />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button className="md:hidden p-2 rounded-xl text-purple-300 hover:bg-purple-500/10 transition-colors border-none cursor-pointer"
          onClick={() => setMenuOpen(v => !v)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-[70px] left-0 right-0 z-40 flex flex-col gap-1 p-4"
          style={{
            background: 'rgba(4,8,24,0.97)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(168,85,247,0.2)',
            animation: 'slideDown 0.25s ease',
          }}>
          {navItems.map(item => (
            <button key={item.page} onClick={() => handleNav(item.page)}
              className={`font-main font-semibold text-[1rem] px-5 py-3 rounded-xl text-left transition-all duration-200 border-none cursor-pointer tracking-wide ${
                currentPage === item.page
                  ? 'text-purple-300 bg-purple-500/10'
                  : 'text-slate-400 bg-transparent hover:text-purple-300 hover:bg-purple-500/10'
              }`}>
              {item.label}
            </button>
          ))}
          <style>{`@keyframes slideDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}`}</style>
        </div>
      )}
    </>
  );
}
