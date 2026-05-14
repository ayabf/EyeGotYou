import { Search, Camera, MapPin, Headphones, Compass, AlertTriangle, Star, Layers, Sparkles, Navigation as NavIcon, Calendar, Users, TrendingUp, CloudSun, BookOpen, ChevronRight } from 'lucide-react';
import { AccessibleButton } from './AccessibleButton';
import { VoiceButton } from './VoiceButton';
import { EmergencyButton } from './EmergencyButton';
import { useNavigate } from 'react-router';
import { useEffect } from 'react';
// Import the real EyeGotYou logo
import logo from '../../assets/logo2.png'; 

// Animated section wrapper
const AnimatedSection = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <div
    data-reveal
    className="opacity-0 translate-y-6 transition-all duration-700"
    style={{ transitionDelay: `${delay}ms` }}
  >
    {children}
  </div>
);

// Destination Card Component (for "READ MORE" style)
const DestinationCard = ({ image, title, description, onReadMore }: any) => (
  <div className="group bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl border border-white/20 hover:scale-105 transition-all duration-300">
    <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />
    <div className="p-5">
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="text-white/80 text-sm mt-2 line-clamp-2">{description}</p>
      <button
        onClick={onReadMore}
        className="mt-4 inline-flex items-center gap-1 text-teal-200 hover:text-white transition-colors text-sm font-medium"
      >
        READ MORE <ChevronRight size={14} />
      </button>
    </div>
  </div>
);

// AI Module Shortcut Button
const ModuleButton = ({ to, label, icon: Icon }: any) => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(to)}
      className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/30 backdrop-blur border border-white/20 hover:bg-white/20 transition-all text-white text-sm"
    >
      <Icon size={16} className="text-teal-200" />
      <span>{label}</span>
    </button>
  );
};

export function LandingHero() {
  const navigate = useNavigate();

  // Destination data
  const destinations = [
    {
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format',
      title: 'Paris, France',
      description: 'Romantic city of lights, Eiffel Tower, Louvre museum, and Seine river cruises.',
    },
    {
      image: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=800&auto=format',
      title: 'Bali, Indonesia',
      description: 'Tropical paradise with rice terraces, volcanic mountains, and coral reefs.',
    },
    {
      image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&auto=format',
      title: 'New York, USA',
      description: 'The city that never sleeps – Times Square, Central Park, and Broadway shows.',
    },
  ];

  // AI modules list
  const aiModules = [
    { to: '/scan', label: 'Scan Landmark', icon: Camera },
    { to: '/detect', label: 'Detect Obstacles', icon: AlertTriangle },
    { to: '/landmark', label: 'Recognize Monument', icon: Star },
    { to: '/segment', label: 'Scene Segmentation', icon: Layers },
    { to: '/generate', label: 'Generate Images', icon: Sparkles },
    { to: '/explore', label: 'Explore Nearby', icon: Compass },
    { to: '/navigation', label: 'Navigation', icon: NavIcon },
    { to: '/audio-guide', label: 'Audio Guide', icon: Headphones },
  ];

  // Intersection Observer for reveal animations
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-6');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative text-white min-h-screen w-full overflow-x-hidden">
      {/* Hero Background - dreamy travel image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1800&q=80&auto=format')",
        }}
      />
      {/* Gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70 z-10" />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo + Brand - using real logo image, now larger */}
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="EyeGotYou Logo"
              className="h-12 w-auto" // Increased from h-8 to h-12 for bigger logo
            />
            <span className="font-bold text-xl tracking-tight">EyeGotYou</span>
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full ml-2">AI Tourism</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#" className="hover:text-teal-200 transition">Home</a>
            <a href="#" className="hover:text-teal-200 transition">Destination</a>
            <a href="#" className="hover:text-teal-200 transition">Contact Us</a>
            <a href="#" className="hover:text-teal-200 transition">Blog</a>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex bg-white/10 rounded-full px-3 py-1.5 items-center gap-2">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent outline-none text-sm w-36 placeholder-white/60"
              />
            </div>
            <button className="bg-white text-teal-800 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-teal-50 transition">
              Log In
            </button>
            <div className="md:hidden flex gap-2">
              <VoiceButton onVoiceCommand={() => {}} />
              <EmergencyButton />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 pt-32 pb-20">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto">
          <AnimatedSection>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight drop-shadow-2xl">
              EXPLORE <span className="text-teal-300">DREAM</span> DESTINATION
            </h1>
            <p className="text-lg md:text-xl text-white/90 mt-6 leading-relaxed drop-shadow">
              EyeGotYou blends AI landmark recognition, voice assistance, and accessible guidance into one cinematic travel experience.
              Premium AI tourism for visually impaired travelers.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <AccessibleButton variant="primary" size="lg" icon={BookOpen} onClick={() => navigate('/scan')}>
                BOOK NOW
              </AccessibleButton>
              <AccessibleButton variant="secondary" size="lg" icon={Headphones} onClick={() => navigate('/audio-guide')}>
                Audio Guide
              </AccessibleButton>
            </div>
          </AnimatedSection>
        </div>

        {/* Featured Destinations (READ MORE cards) */}
        <div className="mt-24">
          <AnimatedSection>
            <div className="flex justify-between items-end mb-8">
              <h2 className="text-3xl font-bold">Popular Destinations</h2>
              <button className="text-teal-200 text-sm flex items-center gap-1 hover:gap-2 transition-all">
                View all <ChevronRight size={14} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {destinations.map((dest, idx) => (
                <DestinationCard
                  key={idx}
                  {...dest}
                  onReadMore={() => navigate('/tourist-info')}
                />
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* AI Modules Section - integrated as smart tools */}
        <div className="mt-24 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/20 p-6 md:p-8">
          <AnimatedSection>
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold">AI Travel Assistant</h2>
              <p className="text-white/80 mt-2">Use smart modules for obstacle detection, navigation, scene understanding & more</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {aiModules.map((mod) => (
                <ModuleButton key={mod.to} to={mod.to} label={mod.label} icon={mod.icon} />
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Extra: Weather & Stats (optional, from first image) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur rounded-2xl p-4 flex items-center gap-3">
            <CloudSun className="text-yellow-300" size={28} />
            <div>
              <p className="text-sm font-medium">Today's Weather</p>
              <p className="text-2xl font-bold">17°C</p>
              <p className="text-xs text-white/70">Temps dégagé</p>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-2xl p-4 flex items-center gap-3">
            <Users size={28} className="text-teal-200" />
            <div>
              <p className="text-sm font-medium">Accessible Tours</p>
              <p className="text-2xl font-bold">120+</p>
              <p className="text-xs text-white/70">AI-guided experiences</p>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-2xl p-4 flex items-center gap-3">
            <TrendingUp size={28} className="text-green-300" />
            <div>
              <p className="text-sm font-medium">Live Navigation</p>
              <p className="text-2xl font-bold">24/7</p>
              <p className="text-xs text-white/70">Voice assistance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LandingHero;