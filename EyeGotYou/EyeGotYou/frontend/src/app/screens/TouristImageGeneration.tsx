import { useEffect, useMemo, useState } from 'react';
import { Sparkles, Zap, Search, Users, TrendingUp, CloudSun, Camera, AlertTriangle, Star, Layers, Compass, Navigation as NavIcon, Headphones } from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { VoiceButton } from '../components/VoiceButton';
import { EmergencyButton } from '../components/EmergencyButton';
import { useNavigate } from 'react-router';
import logo from '../../assets/logo2.png';

type GenerationResponse = {
  prompt: string;
  image_png_base64: string;
  width: number;
  height: number;
};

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
                mod.to === '/generate' ? 'bg-teal-500/20 text-teal-200 border-l-2 border-teal-400' : ''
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

export function TouristImageGeneration() {
  const navigate = useNavigate();
  const [isRunning, setIsRunning] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState<GenerationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generatedImageUrl = useMemo(() => {
    if (!result?.image_png_base64) return null;
    return `data:image/png;base64,${result.image_png_base64}`;
  }, [result?.image_png_base64]);

  useEffect(() => {
    return () => {
      if (generatedImageUrl) URL.revokeObjectURL(generatedImageUrl);
    };
  }, [generatedImageUrl]);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a landmark name or description.');
      return;
    }

    setIsRunning(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(
        `http://localhost:8000/generate?prompt=${encodeURIComponent(prompt)}`,
        { method: 'POST' }
      );

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'Request failed');
      }

      const data = (await response.json()) as GenerationResponse;
      setResult(data);
    } catch {
      setError('API error. Is the backend running on http://localhost:8000 ?');
    } finally {
      setIsRunning(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isRunning && prompt.trim()) {
      handleGenerate();
    }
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
                <Sparkles size={18} className="text-teal-200" />
                <span className="text-sm font-medium">AI Image Generation</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight drop-shadow-2xl">
                Generate <span className="text-teal-300">Landmarks</span>
              </h1>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mt-4">
                Create cinematic landmark images from text prompts for guided exploration.
              </p>
            </div>

            <div className="grid gap-8">
              {/* Generated Image Preview */}
              <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
                <div className="relative aspect-video w-full bg-black/30 flex items-center justify-center">
                  {generatedImageUrl ? (
                    <img src={generatedImageUrl} alt="Generated landmark" className="w-full h-full object-contain" />
                  ) : (
                    <div className="text-center p-8">
                      <Sparkles size={56} className="text-teal-200/60 mx-auto mb-4" />
                      <p className="text-white/70">Generate a tourist landmark image</p>
                    </div>
                  )}
                </div>
                {isRunning && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <Zap size={48} className="text-teal-200 mx-auto mb-4 animate-pulse" />
                      <p className="text-white text-lg">Generating...</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Prompt Input */}
              <div>
                <label htmlFor="landmark-prompt" className="block text-white font-medium mb-2">
                  Landmark or Description
                </label>
                <input
                  id="landmark-prompt"
                  type="text"
                  placeholder="e.g., Eiffel Tower, Big Ben, Taj Mahal..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isRunning}
                  className="w-full bg-black/30 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-teal-300 disabled:opacity-50"
                />
              </div>

              {/* Controls avec microphone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <AccessibleButton
                  variant="primary"
                  size="lg"
                  icon={Sparkles}
                  fullWidth
                  onClick={handleGenerate}
                  disabled={isRunning || !prompt.trim()}
                >
                  {isRunning ? 'Generating...' : 'Generate Image'}
                </AccessibleButton>

                {/* Microphone button */}
                <div className="flex justify-center">
                  <VoiceButton onVoiceCommand={() => {}} />
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="bg-red-500/20 backdrop-blur-xl rounded-2xl p-5 border border-red-400/30">
                  <p className="text-red-100">{error}</p>
                </div>
              )}

              {/* Result Info */}
              {result && (
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-semibold text-white mb-4">Generated Image Details</h3>
                  <div className="bg-black/30 rounded-xl p-4 mb-4 border border-white/10">
                    <p className="text-white">
                      <span className="text-white/60">Landmark: </span>
                      {result.prompt}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/30 rounded-xl p-3 border border-white/10">
                      <p className="text-white/60 text-sm">Dimensions</p>
                      <p className="text-white text-lg font-semibold">
                        {result.width}x{result.height}
                      </p>
                    </div>
                    <div className="bg-black/30 rounded-xl p-3 border border-white/10">
                      <p className="text-white/60 text-sm">Status</p>
                      <p className="text-teal-200 text-lg font-semibold">✅ Ready</p>
                    </div>
                  </div>
                </div>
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