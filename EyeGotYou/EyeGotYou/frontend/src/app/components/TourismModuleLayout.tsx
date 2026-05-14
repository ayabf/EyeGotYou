import { ReactNode } from 'react';
import { NavLink } from 'react-router';
import {
  Camera,
  AlertTriangle,
  Star,
  Layers,
  Sparkles,
  Compass,
  Navigation,
  Headphones,
  Search,
  MapPin,
  Route,
} from 'lucide-react';
import { VoiceButton } from './VoiceButton';
import { EmergencyButton } from './EmergencyButton';

type ModuleLayoutProps = {
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
};

const moduleLinks = [
  { to: '/scan', label: 'Scan Environment', icon: Camera },
  { to: '/detect', label: 'Detect Obstacles', icon: AlertTriangle },
  { to: '/landmark', label: 'Recognize Monument', icon: Star },
  { to: '/segment', label: 'Scene Segmentation', icon: Layers },
  { to: '/generate', label: 'Generate Images', icon: Sparkles },
  { to: '/explore', label: 'Explore Nearby', icon: Compass },
  { to: '/navigation', label: 'Navigation', icon: Navigation },
  { to: '/audio-guide', label: 'Audio Guide', icon: Headphones },
];

export function TourismModuleLayout({ title, description, icon, children }: ModuleLayoutProps) {
  // logo for header/sidebar
  // import via relative path to assets folder
  // this keeps a single source of truth for branding
  // and ensures proper bundling by Vite
  const logo = new URL('../../assets/logo.png', import.meta.url).href;
  const destinationCards = [
    {
      title: 'Eiffel Tower',
      meta: 'Paris · 550m away',
      img: 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=1200&q=80&auto=format&fit=crop',
    },
    {
      title: 'Louvre Museum',
      meta: 'Paris · 1.2km away',
      img: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200&q=80&auto=format&fit=crop',
    },
  ];

  return (
    <div className="relative min-h-screen text-white overflow-x-hidden">
      <div
        className="fixed inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1800&q=80&auto=format&fit=crop')",
        }}
        aria-hidden="true"
      />
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-slate-950/70 via-[#032d33]/85 to-black/90" aria-hidden="true" />

      <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/10 bg-black/30 backdrop-blur-xl">
        <div className="max-w-[1600px] mx-auto px-4 md:px-6 h-20 flex items-center justify-between gap-4">
          <NavLink to="/" className="flex items-center gap-3 rounded-full px-2 py-1 hover:bg-white/10 transition-colors" aria-label="Go to EyeGotYou home">
            <img src={logo} alt="EyeGotYou logo" className="w-10 h-10 rounded-full object-contain border border-white/10 bg-white/6 p-1" />
            <span>
              <span className="block text-lg font-semibold leading-none">EyeGotYou</span>
              <span className="text-xs text-white/70">Accessible Tourism Platform</span>
            </span>
          </NavLink>

          <div className="hidden md:flex items-center bg-white/10 border border-white/20 rounded-full px-4 py-2 w-full max-w-md">
            <Search size={18} className="text-white/70" />
            <input
              aria-label="Search modules"
              placeholder="Search modules or landmarks"
              className="ml-2 bg-transparent w-full text-sm placeholder:text-white/60 focus:outline-none"
            />
          </div>

          <div className="hidden lg:flex items-center gap-2 text-sm text-white/80">
            <span className="px-3 py-2 rounded-full bg-white/10">AI-powered</span>
            <span className="px-3 py-2 rounded-full bg-white/10">Accessibility-first</span>
          </div>
        </div>
      </header>

      <aside className="hidden lg:block fixed top-20 left-0 bottom-0 w-72 z-30 p-4">
        <div className="h-full rounded-3xl border border-white/10 bg-black/30 backdrop-blur-xl p-4 overflow-y-auto">
          <p className="text-xs uppercase tracking-wider text-white/60 mb-3">Modules</p>
          <nav className="space-y-2">
            {moduleLinks.map((item) => {
              const ItemIcon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-3 rounded-2xl transition-all ${
                      isActive
                        ? 'bg-teal-500/30 border border-teal-300/40 text-white'
                        : 'hover:bg-white/10 text-white/85 border border-transparent'
                    }`
                  }
                >
                  <ItemIcon size={18} />
                  <span className="text-sm font-medium">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      </aside>

      <main className="pt-24 lg:pl-72 pb-16 px-4 md:px-6">
        <section className="max-w-6xl mx-auto animate-[fadeIn_.45s_ease-out]">
          <div className="rounded-3xl border border-white/15 bg-white/8 backdrop-blur-xl shadow-2xl p-6 md:p-8 mb-6">
            <div className="flex items-start md:items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-400/20 border border-teal-200/30 flex items-center justify-center">
                {icon}
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">{title}</h1>
                <p className="text-white/80 mt-1">{description}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {destinationCards.map((card) => (
              <article
                key={card.title}
                className="rounded-3xl overflow-hidden border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl hover:-translate-y-1 transition-all"
              >
                <div
                  className="h-28 bg-cover bg-center"
                  style={{ backgroundImage: `url('${card.img}')` }}
                  role="img"
                  aria-label={card.title}
                />
                <div className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold">{card.title}</h3>
                    <p className="text-sm text-white/75">{card.meta}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center"><MapPin size={16} /></span>
                    <span className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center"><Route size={16} /></span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {children}
        </section>
      </main>

      <VoiceButton />
      <EmergencyButton />
    </div>
  );
}
