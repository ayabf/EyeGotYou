export default function Footer() {
  return (
    <footer className="w-full text-white border-t border-white/10 bg-black/35 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-3">
          <img src={new URL('../../assets/logo.png', import.meta.url).href} alt="EyeGotYou logo" className="w-12 h-12 rounded-full bg-white/8 border border-white/15 p-1 object-contain" />
          <div>
            <h3 className="font-semibold text-lg">EyeGotYou</h3>
            <p className="text-sm text-white/80">AI-powered accessible tourism</p>
          </div>
        </div>

        <div className="flex gap-6">
          <a href="/about" className="text-sm hover:text-teal-200 transition-colors">About</a>
          <a href="/help" className="text-sm hover:text-teal-200 transition-colors">Help</a>
          <a href="/settings" className="text-sm hover:text-teal-200 transition-colors">Settings</a>
        </div>

        <div className="text-sm text-white/80">© {new Date().getFullYear()} EyeGotYou — Accessible Tourism</div>
      </div>
    </footer>
  );
}
