import { useState } from 'react';
import { Compass, MapPin, Navigation, Star, Clock, Search, Users, TrendingUp, CloudSun, Camera, AlertTriangle, Layers, Sparkles, Headphones } from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { VoiceButton } from '../components/VoiceButton';
import { EmergencyButton } from '../components/EmergencyButton';
import { useNavigate } from 'react-router';
import logo from '../../assets/logo2.png';

interface NearbyPlace {
  id: string;
  name: string;
  type: string;
  distance: string;
  rating: number;
  description: string;
  isOpen: boolean;
}

// Sidebar (identique aux autres pages)
const Sidebar = () => {
  const navigate = useNavigate();
  const modules = [
    { to: '/scan', label: 'Scan Landmark', icon: Camera },
    { to: '/detect', label: 'Detect Obstacles', icon: AlertTriangle },
    { to: '/landmark', label: 'Recognize Monument', icon: Star },
    { to: '/segment', label: 'Scene Segmentation', icon: Layers },
    { to: '/generate', label: 'Generate Images', icon: Sparkles },
    { to: '/explore', label: 'Explore Nearby', icon: Compass },
    { to: '/navigation', label: 'Navigation', icon: Navigation },
    { to: '/audio-guide', label: 'Audio Guide', icon: Headphones },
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
                mod.to === '/explore' ? 'bg-teal-500/20 text-teal-200 border-l-2 border-teal-400' : ''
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

export function Explore() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All', icon: Compass },
    { id: 'monuments', label: 'Monuments', icon: MapPin },
    { id: 'museums', label: 'Museums', icon: Star },
    { id: 'restaurants', label: 'Food', icon: Clock },
  ];

  const nearbyPlaces: NearbyPlace[] = [
    {
      id: '1',
      name: 'Eiffel Tower',
      type: 'Monument',
      distance: '550m',
      rating: 4.8,
      description: 'Iconic iron tower built in 1889',
      isOpen: true,
    },
    {
      id: '2',
      name: 'Louvre Museum',
      type: 'Museum',
      distance: '1.2km',
      rating: 4.9,
      description: 'World\'s largest art museum',
      isOpen: true,
    },
    {
      id: '3',
      name: 'Notre-Dame Cathedral',
      type: 'Monument',
      distance: '800m',
      rating: 4.7,
      description: 'Medieval Catholic cathedral',
      isOpen: false,
    },
    {
      id: '4',
      name: 'Café de Flore',
      type: 'Restaurant',
      distance: '300m',
      rating: 4.5,
      description: 'Historic Parisian café',
      isOpen: true,
    },
  ];

  const filteredPlaces = selectedCategory === 'all'
    ? nearbyPlaces
    : nearbyPlaces.filter(place => 
        place.type.toLowerCase() === selectedCategory.slice(0, -1) // 'monuments' -> 'monument'
      );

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
                <Compass size={18} className="text-teal-200" />
                <span className="text-sm font-medium">Local Discovery</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight drop-shadow-2xl">
                Explore <span className="text-teal-300">Nearby</span>
              </h1>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mt-4">
                Discover attractions, museums, and accessible experiences around you.
              </p>
            </div>

            <div className="grid gap-6">
              {/* Category Filter */}
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex items-center gap-2 px-5 py-3 rounded-xl whitespace-nowrap transition-all ${
                        selectedCategory === category.id
                          ? 'bg-teal-400/25 text-white border border-teal-200/30'
                          : 'bg-black/25 border border-white/10 text-white/70 hover:text-white hover:bg-white/10'
                      }`}
                      aria-pressed={selectedCategory === category.id}
                    >
                      <Icon size={20} aria-hidden="true" />
                      {category.label}
                    </button>
                  );
                })}
              </div>

              {/* Voice Button row */}
              <div className="flex justify-center">
                <VoiceButton onVoiceCommand={() => {}} />
              </div>

              {/* Location Info */}
              <div className="bg-gradient-to-r from-teal-500/80 to-cyan-500/70 rounded-3xl p-6 shadow-xl border border-white/20">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin size={24} className="text-white" aria-hidden="true" />
                  <h3 className="text-white font-semibold">Your Location</h3>
                </div>
                <p className="text-white/90">Champ de Mars, Paris</p>
                <p className="text-white/70 text-sm mt-2">{filteredPlaces.length} places nearby</p>
              </div>

              {/* Nearby Places */}
              <div>
                <h3 className="text-white mb-4 text-2xl font-bold">Nearby Places</h3>
                <div className="space-y-4">
                  {filteredPlaces.map((place) => (
                    <div
                      key={place.id}
                      className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 hover:border-teal-300/60 transition-all hover:-translate-y-1"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="text-white text-xl font-semibold mb-1">{place.name}</h4>
                          <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
                            <span>{place.type}</span>
                            <span>•</span>
                            <span>{place.distance}</span>
                          </div>
                        </div>
                        <div className={`px-3 py-1 rounded-lg text-sm font-medium ${
                          place.isOpen 
                            ? 'bg-emerald-500/80 text-white' 
                            : 'bg-rose-500/80 text-white'
                        }`}>
                          {place.isOpen ? 'Open' : 'Closed'}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 mb-3">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={i < Math.floor(place.rating) ? 'text-amber-400 fill-amber-400' : 'text-white/20'}
                            aria-hidden="true"
                          />
                        ))}
                        <span className="text-white/70 text-sm ml-2">{place.rating}</span>
                      </div>

                      <p className="text-white/70 mb-4">{place.description}</p>

                      <div className="flex gap-3">
                        <AccessibleButton
                          variant="primary"
                          size="md"
                          icon={Navigation}
                          fullWidth
                          onClick={() => navigate('/navigation')}
                        >
                          Navigate
                        </AccessibleButton>
                        <AccessibleButton
                          variant="secondary"
                          size="md"
                          fullWidth
                          onClick={() => navigate('/tourist-info')}
                        >
                          Learn More
                        </AccessibleButton>
                      </div>
                    </div>
                  ))}
                </div>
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