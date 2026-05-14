import { useState } from 'react';
import { Navigation as NavIcon, Volume2, MapPin, AlertTriangle, ArrowRight, TrendingUp, Search, Users, CloudSun, Camera, Star, Layers, Sparkles, Compass, Headphones } from 'lucide-react';
import { useNavigate } from 'react-router';
import { AccessibleButton } from '../components/AccessibleButton';
import { VoiceButton } from '../components/VoiceButton';
import { EmergencyButton } from '../components/EmergencyButton';
import logo from '../../assets/logo2.png';

interface RouteStep {
  id: string;
  instruction: string;
  distance: string;
  type: 'straight' | 'right' | 'left' | 'warning';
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
    { to: '/navigation', label: 'Navigation', icon: NavIcon },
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
                mod.to === '/navigation' ? 'bg-teal-500/20 text-teal-200 border-l-2 border-teal-400' : ''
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

export function Navigation() {
  const navigate = useNavigate();
  const [isNavigating, setIsNavigating] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const routeSteps: RouteStep[] = [
    { id: '1', instruction: 'Head north on Main Street', distance: '100m', type: 'straight' },
    { id: '2', instruction: 'Turn right onto Oak Avenue', distance: '250m', type: 'right' },
    { id: '3', instruction: 'Pedestrian crossing ahead - wait for signal', distance: '50m', type: 'warning' },
    { id: '4', instruction: 'Continue straight to destination', distance: '150m', type: 'straight' },
  ];

  const startNavigation = () => {
    setIsNavigating(true);
    const instruction = routeSteps[currentStep].instruction;
    const utterance = new SpeechSynthesisUtterance(instruction);
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const nextStep = () => {
    if (currentStep < routeSteps.length - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      const utterance = new SpeechSynthesisUtterance(routeSteps[next].instruction);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const repeatInstruction = () => {
    const utterance = new SpeechSynthesisUtterance(routeSteps[currentStep].instruction);
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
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
                <NavIcon size={18} className="text-teal-200" />
                <span className="text-sm font-medium">Accessible Navigation</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight drop-shadow-2xl">
                <span className="text-teal-300">Voice</span> Navigation
              </h1>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mt-4">
                Follow step‑by‑step voice guidance with accessibility‑aware route cues.
              </p>
            </div>

            <div className="grid gap-6">
              {/* Destination */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <MapPin size={24} className="text-teal-200" aria-hidden="true" />
                  <div className="flex-1">
                    <h3 className="text-white">Destination</h3>
                    <p className="text-white/70">Eiffel Tower</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white">550m</p>
                    <p className="text-white/70 text-sm">8 min walk</p>
                  </div>
                </div>
              </div>

              {/* Simplified Map View */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/20 shadow-xl">
                <div className="relative aspect-square bg-gradient-to-br from-black/20 to-[#03252a]/70 p-8">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mb-4 mx-auto animate-pulse">
                        <NavIcon size={32} className="text-white" />
                      </div>
                      <p className="text-white mb-2">Your Location</p>
                      <div className="h-32 w-1 bg-teal-300 mx-auto mb-4 opacity-50"></div>
                      <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center mx-auto">
                        <MapPin size={24} className="text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {!isNavigating ? (
                <div className="space-y-4">
                  <AccessibleButton
                    variant="primary"
                    size="xl"
                    icon={NavIcon}
                    fullWidth
                    onClick={startNavigation}
                  >
                    Start Voice Navigation
                  </AccessibleButton>
                  <div className="flex justify-center">
                    <VoiceButton onVoiceCommand={() => {}} />
                  </div>
                </div>
              ) : (
                <>
                  {/* Current Instruction */}
                  <div className="bg-gradient-to-r from-teal-500/80 to-cyan-500/70 rounded-3xl p-6 shadow-xl border border-white/20">
                    <div className="flex items-center gap-4 mb-4">
                      {routeSteps[currentStep].type === 'warning' ? (
                        <AlertTriangle size={40} className="text-white" aria-hidden="true" />
                      ) : routeSteps[currentStep].type === 'right' ? (
                        <ArrowRight size={40} className="text-white" aria-hidden="true" />
                      ) : (
                        <TrendingUp size={40} className="text-white" aria-hidden="true" />
                      )}
                      <div className="flex-1">
                        <p className="text-white/80 text-sm mb-1">In {routeSteps[currentStep].distance}</p>
                        <h3 className="text-white text-xl">{routeSteps[currentStep].instruction}</h3>
                      </div>
                    </div>
                    
                    {/* Progress */}
                    <div className="flex gap-1 mt-4">
                      {routeSteps.map((_, index) => (
                        <div
                          key={index}
                          className={`flex-1 h-1.5 rounded-full ${
                            index <= currentStep ? 'bg-white' : 'bg-white/30'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Controls with microphone */}
                  <div className="space-y-3">
                    <AccessibleButton
                      variant="accent"
                      size="lg"
                      icon={Volume2}
                      fullWidth
                      onClick={repeatInstruction}
                    >
                      Repeat Instruction
                    </AccessibleButton>

                    {currentStep < routeSteps.length - 1 && (
                      <AccessibleButton
                        variant="secondary"
                        size="lg"
                        fullWidth
                        onClick={nextStep}
                      >
                        Next Step
                      </AccessibleButton>
                    )}

                    <div className="flex justify-center">
                      <VoiceButton onVoiceCommand={() => {}} />
                    </div>
                  </div>

                  {/* Route Overview */}
                  <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
                    <h3 className="text-white mb-4">Route Overview</h3>
                    <div className="space-y-3">
                      {routeSteps.map((step, index) => (
                        <div
                          key={step.id}
                          className={`bg-black/30 rounded-xl p-4 border border-white/10 ${
                            index === currentStep ? 'ring-2 ring-teal-300' : ''
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                              index <= currentStep ? 'bg-teal-500' : 'bg-black/40'
                            }`}>
                              <span className="text-white">{index + 1}</span>
                            </div>
                            <div className="flex-1">
                              <p className="text-white mb-1">{step.instruction}</p>
                              <p className="text-white/60 text-sm">{step.distance}</p>
                            </div>
                            {step.type === 'warning' && (
                              <AlertTriangle size={20} className="text-yellow-400" aria-label="Warning" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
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