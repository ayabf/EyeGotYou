import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Upload, Zap, Search, Users, TrendingUp, CloudSun, Camera, Star, Layers, Sparkles, Compass, Navigation as NavIcon, Headphones, Mic } from 'lucide-react';
import { AccessibleButton } from '../components/AccessibleButton';
import { VoiceButton } from '../components/VoiceButton';
import { EmergencyButton } from '../components/EmergencyButton';
import { useNavigate } from 'react-router';
import logo from '../../assets/logo2.png';

type Detection = {
  label: string;
  confidence: number;
  bbox: { x1: number; y1: number; x2: number; y2: number };
};

type DetectResponse = {
  image: { width: number; height: number };
  detections: Detection[];
};

// Sidebar (inchangée)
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
                mod.to === '/detect' ? 'bg-teal-500/20 text-teal-200 border-l-2 border-teal-400' : ''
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

export function DetectObstacles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const navigate = useNavigate();
  const [isDetecting, setIsDetecting] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [detections, setDetections] = useState<Detection[]>([]);
  const [error, setError] = useState<string | null>(null);

  const previewUrl = useMemo(() => {
    if (!selectedFile) return null;
    return URL.createObjectURL(selectedFile);
  }, [selectedFile]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (file: File | null) => {
    setSelectedFile(file);
    setDetections([]);
    setError(null);
  };

  const draw = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !previewUrl) return;

    const img = new Image();
    img.src = previewUrl;
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Failed to load image'));
    });

    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);

    ctx.lineWidth = Math.max(2, Math.round(Math.min(canvas.width, canvas.height) / 250));
    ctx.font = `${Math.max(14, Math.round(Math.min(canvas.width, canvas.height) / 35))}px system-ui`;

    for (const det of detections) {
      const { x1, y1, x2, y2 } = det.bbox;
      const w = x2 - x1;
      const h = y2 - y1;

      ctx.strokeStyle = '#14b8a6';
      ctx.fillStyle = 'rgba(20, 184, 166, 0.18)';
      ctx.strokeRect(x1, y1, w, h);
      ctx.fillRect(x1, y1, w, h);

      const label = `${det.label} ${(det.confidence * 100).toFixed(0)}%`;
      const textPadding = 6;
      const textWidth = ctx.measureText(label).width;
      const textHeight = 22;
      const boxX = x1;
      const boxY = Math.max(0, y1 - textHeight - 4);

      ctx.fillStyle = 'rgba(3, 37, 42, 0.9)';
      ctx.fillRect(boxX, boxY, textWidth + textPadding * 2, textHeight);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(label, boxX + textPadding, boxY + 16);
    }
  };

  useEffect(() => {
    void draw();
  }, [previewUrl, detections]);

  const handleDetect = async () => {
    if (!selectedFile) {
      setError('Please select an image first.');
      return;
    }

    setIsDetecting(true);
    setError(null);
    setDetections([]);

    try {
      const form = new FormData();
      form.append('image', selectedFile);

      const response = await fetch('http://localhost:8000/detect', {
        method: 'POST',
        body: form,
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'Request failed');
      }

      const data = (await response.json()) as DetectResponse;
      setDetections(data.detections ?? []);

      if (!data.detections?.length) {
        setError('No objects detected. Try another image.');
      }
    } catch {
      setError('API error. Is the backend running on http://localhost:8000 ?');
    } finally {
      setIsDetecting(false);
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

      {/* Navbar – sans VoiceButton (plus en haut) */}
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
            {/* Emergency button reste dans la navbar (optionnel) */}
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
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-4 py-2 mb-4">
                <AlertTriangle size={18} className="text-teal-200" />
                <span className="text-sm font-medium">AI Powered Detection</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight drop-shadow-2xl">
                Detect <span className="text-teal-300">Obstacles</span>
              </h1>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mt-4">
                Upload an image to identify objects, obstacles, and potential hazards with confidence scores.
              </p>
            </div>

            <div className="grid gap-8">
              {/* Canvas Preview */}
              <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
                <div className="relative aspect-video w-full bg-black/30 flex items-center justify-center">
                  {previewUrl ? (
                    <canvas ref={canvasRef} className="w-full h-full object-contain" />
                  ) : (
                    <div className="text-center p-8">
                      <AlertTriangle size={56} className="text-teal-200/60 mx-auto mb-4" />
                      <p className="text-white/70">Select an image to detect obstacles</p>
                    </div>
                  )}
                </div>
                {isDetecting && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <Zap size={48} className="text-teal-200 mx-auto mb-4 animate-pulse" />
                      <p className="text-white text-lg">Detecting obstacles...</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Controls – maintenant avec micro */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  id="detect-image"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                />
                <AccessibleButton
                  variant="secondary"
                  size="lg"
                  icon={Upload}
                  fullWidth
                  onClick={() => document.getElementById('detect-image')?.click()}
                  disabled={isDetecting}
                >
                  {selectedFile ? 'Change Image' : 'Choose Image'}
                </AccessibleButton>

                <AccessibleButton
                  variant="primary"
                  size="lg"
                  icon={AlertTriangle}
                  fullWidth
                  onClick={handleDetect}
                  disabled={isDetecting}
                >
                  {isDetecting ? 'Detecting...' : 'Detect Obstacles'}
                </AccessibleButton>

                {/* Microphone button repositionné ici */}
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

              {/* Results */}
              {detections.length > 0 && (
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                    <AlertTriangle size={20} className="text-teal-200" />
                    Detected Objects
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {detections.slice(0, 20).map((det, idx) => (
                      <div
                        key={`${det.label}-${idx}`}
                        className="bg-black/30 rounded-xl p-3 flex justify-between items-center border border-white/10"
                      >
                        <span className="text-white font-medium">{det.label}</span>
                        <span className="text-teal-200 font-mono text-sm">{Math.round(det.confidence * 100)}%</span>
                      </div>
                    ))}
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