interface ContactPageProps {}

const contacts = [
  {
    icon: '💬',
    platform: 'WhatsApp',
    handle: 'Chat with us instantly',
    href: 'https://wa.me/+919999999999',
    colorClass: 'rgba(37,211,102,0.14)',
    borderColor: 'rgba(37,211,102,0.28)',
  },
  {
    icon: '✈️',
    platform: 'Telegram',
    handle: '@weplaytopup',
    href: 'https://t.me/weplaytopup',
    colorClass: 'rgba(0,136,204,0.14)',
    borderColor: 'rgba(0,136,204,0.28)',
  },
  {
    icon: '📸',
    platform: 'Instagram',
    handle: '@weplaytopup',
    href: 'https://instagram.com/weplaytopup',
    colorClass: 'rgba(225,48,108,0.14)',
    borderColor: 'rgba(225,48,108,0.28)',
  },
];

export default function ContactPage(_: ContactPageProps) {
  return (
    <div className="pt-[70px] min-h-screen">
      <div className="max-w-[600px] mx-auto px-5 py-16 text-center">
        <h2 className="font-game font-black mb-1 neon-text" style={{ fontSize: 'clamp(1.4rem,4vw,2.2rem)' }}>📞 Contact Us</h2>
        <div className="w-14 h-0.5 mx-auto mb-2 rounded-full" style={{ background: 'linear-gradient(90deg,#a855f7,#3b82f6)' }} />
        <p className="text-slate-400 font-main text-sm mb-10">Reach us on your preferred platform — we respond fast!</p>

        <div className="flex flex-col gap-4">
          {contacts.map(c => (
            <a key={c.platform} href={c.href} target="_blank" rel="noopener noreferrer"
              className="glass-card flex items-center gap-5 px-6 py-5 no-underline text-left transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40"
              style={{ boxShadow: 'none' }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: c.colorClass, border: `1px solid ${c.borderColor}` }}>
                {c.icon}
              </div>
              <div className="flex-1">
                <div className="font-game font-bold text-white text-[0.95rem] mb-1">{c.platform}</div>
                <div className="font-main text-slate-400 text-sm">{c.handle}</div>
              </div>
              <div className="text-purple-300 text-xl">→</div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
