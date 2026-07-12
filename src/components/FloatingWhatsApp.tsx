export default function FloatingWhatsApp() {
  return (
    <a href="https://wa.me/+919999999999" target="_blank" rel="noopener noreferrer"
      className="fixed bottom-6 right-5 z-50 w-14 h-14 rounded-full flex items-center justify-center text-2xl no-underline"
      style={{
        background: 'linear-gradient(135deg,#25d366,#128c7e)',
        boxShadow: '0 4px 20px rgba(37,211,102,0.5)',
        animation: 'floatPulse 3s ease-in-out infinite',
      }}
      title="Chat on WhatsApp">
      💬
      <span className="absolute inset-[-4px] rounded-full border-2 border-green-400/30 animate-expand-ring pointer-events-none" />
      <style>{`@keyframes floatPulse{0%,100%{box-shadow:0 4px 20px rgba(37,211,102,0.5),0 0 0 0 rgba(37,211,102,0.3)}50%{box-shadow:0 8px 30px rgba(37,211,102,0.7),0 0 0 12px rgba(37,211,102,0)}}`}</style>
    </a>
  );
}
