import { useState } from 'react';
import { Volume2, Pause, Play, SkipBack, SkipForward, Minus, Plus, Search, Users, TrendingUp, CloudSun, Camera, AlertTriangle, Star, Layers, Sparkles, Compass, Navigation as NavIcon } from 'lucide-react';
import { useNavigate } from 'react-router';
import { AccessibleButton } from '../components/AccessibleButton';
import { VoiceButton } from '../components/VoiceButton';
import { EmergencyButton } from '../components/EmergencyButton';
import { LanguageSelector } from '../components/LanguageSelector';
import logo from '../../assets/logo2.png';

// Sidebar identique aux autres pages
const Sidebar = () => {
  const navigate = useNavigate();
  const modules = [
    { to: '/scan', label: 'Scan Landmark', icon: Camera },
    { to: '/detect', label: 'Detect Obstacles', icon: AlertTriangle },
    { to: '/landmark', label: 'Recognize Monument', icon: Star },
    { to: '/segment', label: 'Scene Segmentation', icon: Layers },
    { to: '/generate', label: 'Generate Images', icon: Sparkles },
    { to: '/explore', label: 'Explore Nearby', icon: Compass },
    { to: '/navigation', label: 'Navigation', icon: NavIcon },
    { to: '/audio-guide', label: 'Audio Guide', icon: Volume2 },
  ];

  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-24 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-4 pb-8 h-full min-h-[calc(100vh-8rem)] flex flex-col">
        <h3 className="text-white font-semibold mb-4 px-2 text-lg">AI Modules</h3>
        <div className="flex flex-col gap-1 flex-1">
          {modules.map((mod) => (
            <button
              key={mod.to}
              onClick={() => navigate(mod.to)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-left text-white/80 hover:text-white hover:bg-white/10 ${
                mod.to === '/audio-guide' ? 'bg-teal-500/20 text-teal-200 border-l-2 border-teal-400' : ''
              }`}
            >
              <mod.icon size={18} className="text-teal-200 shrink-0" />
              <span className="text-sm font-medium">{mod.label}</span>
            </button>
          ))}
        </div>
        <div className="mt-6 pt-4 border-t border-white/10 text-center">
          <p className="text-[10px] text-white/40">AI Travel Assistant</p>
        </div>
      </div>
    </aside>
  );
};

export function AudioDescription() {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [language, setLanguage] = useState('en');
  const [speed, setSpeed] = useState(1.0);
  const [progress, setProgress] = useState(35);

  const descriptions = {
    en: "You are standing in front of the Eiffel Tower, a wrought-iron lattice tower built in 1889. It stands 330 meters tall and is one of the most recognizable structures in the world. The tower was designed by Gustave Eiffel for the 1889 World's Fair.",
    fr: "Vous vous trouvez devant la Tour Eiffel, une tour en treillis de fer forgé construite en 1889. Elle mesure 330 mètres de haut et est l'une des structures les plus reconnaissables au monde.",
    ar: "أنت تقف أمام برج إيفل، وهو برج شبكي من الحديد المطاوع تم بناؤه عام 1889. يبلغ ارتفاعه 330 مترًا وهو أحد أكثر المباني شهرة في العالم.",
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsPlaying(false);
            return 100;
          }
          return prev + 1;
        });
      }, 100);
    }
  };

  const adjustSpeed = (delta: number) => {
    setSpeed((prev) => Math.max(0.5, Math.min(2.0, prev + delta)));
  };

  return (
    <section className="relative text-white min-h-screen w-full overflow-x-hidden">
      {/* Hero Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1800&q=80&auto=format')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70 z-10" />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <img src={logo} alt="EyeGotYou Logo" className="h-12 w-auto" />
            <span className="font-bold text-xl tracking-tight">EyeGotYou</span>
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full ml-2">AI Tourism</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#" className="hover:text-teal-200 transition" onClick={() => navigate('/')}>Home</a>
            <a href="#" className="hover:text-teal-200 transition">Destination</a>
            <a href="#" className="hover:text-teal-200 transition">Contact Us</a>
            <a href="#" className="hover:text-teal-200 transition">Blog</a>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex bg-white/10 rounded-full px-3 py-1.5 items-center gap-2">
              <Search size={16} />
              <input type="text" placeholder="Search..." className="bg-transparent outline-none text-sm w-36 placeholder-white/60" />
            </div>
            <EmergencyButton />
            <button className="bg-white text-teal-800 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-teal-50 transition">
              Log In
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content with Sidebar */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="flex flex-col lg:flex-row gap-8">
          <Sidebar />
          <div className="flex-1">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-4 py-2 mb-4">
                <Volume2 size={18} className="text-teal-200" />
                <span className="text-sm font-medium">Immersive Audio</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight drop-shadow-2xl">
                Audio <span className="text-teal-300">Guide</span>
              </h1>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mt-4">
                Listen to rich location narratives with language and speed controls.
              </p>
            </div>

            <div className="grid gap-6">
              {/* Language Selector */}
              <div>
                <label className="text-white block mb-3 font-medium">Language</label>
                <LanguageSelector value={language} onChange={setLanguage} />
              </div>

              {/* Description Text */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
                <h3 className="text-white mb-4 text-lg font-semibold">Current Description</h3>
                <p 
                  className="text-white/90 leading-relaxed"
                  lang={language}
                >
                  {descriptions[language as keyof typeof descriptions]}
                </p>
              </div>

              {/* Audio Player */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm text-white/60 mb-2">
                    <span>0:00</span>
                    <span>2:45</span>
                  </div>
                  <div className="h-2 bg-black/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-teal-300 transition-all duration-300 rounded-full"
                      style={{ width: `${progress}%` }}
                      role="progressbar"
                      aria-valuenow={progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                </div>

                {/* Playback Controls */}
                <div className="flex items-center justify-center gap-4 mb-6">
                  <button
                    className="p-3 bg-black/30 border border-white/15 rounded-full hover:bg-white/15 transition-all"
                    aria-label="Previous"
                  >
                    <SkipBack size={20} className="text-white" />
                  </button>
                  
                  <button
                    onClick={togglePlay}
                    className="p-5 bg-teal-500 rounded-full hover:bg-teal-400 transition-all shadow-lg"
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? (
                      <Pause size={28} className="text-white" />
                    ) : (
                      <Play size={28} className="text-white" />
                    )}
                  </button>
                  
                  <button
                    className="p-3 bg-black/30 border border-white/15 rounded-full hover:bg-white/15 transition-all"
                    aria-label="Next"
                  >
                    <SkipForward size={20} className="text-white" />
                  </button>
                </div>

                {/* Speed Control */}
                <div className="bg-black/30 border border-white/10 rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white font-medium">Playback Speed</span>
                    <span className="text-teal-200 font-mono">{speed.toFixed(1)}x</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => adjustSpeed(-0.1)}
                      className="p-2 bg-black/30 rounded-xl hover:bg-black/50 transition-all"
                      aria-label="Decrease speed"
                    >
                      <Minus size={18} className="text-white" />
                    </button>
                    <div className="flex-1 h-1.5 bg-black/30 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-teal-300 rounded-full transition-all"
                        style={{ width: `${((speed - 0.5) / 1.5) * 100}%` }}
                      />
                    </div>
                    <button
                      onClick={() => adjustSpeed(0.1)}
                      className="p-2 bg-black/30 rounded-xl hover:bg-black/50 transition-all"
                      aria-label="Increase speed"
                    >
                      <Plus size={18} className="text-white" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Microphone + Quick Actions */}
              <div className="space-y-3">
                <div className="flex justify-center">
                  <VoiceButton onVoiceCommand={() => {}} />
                </div>
                <AccessibleButton
                  variant="secondary"
                  size="lg"
                  fullWidth
                  onClick={() => navigate('/tourist-info')}
                >
                  Learn More About This Location
                </AccessibleButton>
              </div>
            </div>
          </div>
        </div>

        {/* Weather & Stats */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4">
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