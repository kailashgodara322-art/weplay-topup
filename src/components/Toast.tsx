interface ToastProps { message: string; visible: boolean; }

export default function Toast({ message, visible }: ToastProps) {
  return (
    <div className={`fixed top-[88px] left-1/2 z-[3000] px-6 py-2.5 rounded-full text-white text-sm font-semibold font-main pointer-events-none transition-all duration-300 whitespace-nowrap
      ${visible ? 'opacity-100 -translate-x-1/2 translate-y-0' : 'opacity-0 -translate-x-1/2 -translate-y-3'}`}
      style={{ background: 'rgba(16,185,129,0.92)', backdropFilter: 'blur(8px)' }}>
      {message}
    </div>
  );
}
