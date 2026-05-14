import { useState } from 'react';
import { Volume2, Pause, Play, SkipBack, SkipForward, ArrowLeft, Minus, Plus } from 'lucide-react';
import { useNavigate } from 'react-router';
import { AccessibleButton } from '../components/AccessibleButton';
import { LanguageSelector } from '../components/LanguageSelector';
import { VoiceButton } from '../components/VoiceButton';
import { EmergencyButton } from '../components/EmergencyButton';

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
      // Simulate playback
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
    <div className="min-h-screen bg-background">
      <VoiceButton />
      <EmergencyButton />
      
      {/* Header */}
      <div className="bg-[#1a1a24] border-b border-[rgba(255,255,255,0.1)] p-4">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="p-3 hover:bg-[#2d2d3d] rounded-xl transition-all"
            aria-label="Go back"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          <h2 className="text-white flex-1">Audio Description</h2>
          <Volume2 size={24} className="text-[#4a90ff]" aria-hidden="true" />
        </div>
      </div>

      <div className="p-6 pb-24 max-w-2xl mx-auto">
        {/* Language Selector */}
        <div className="mb-6">
          <label className="text-white block mb-3">Language</label>
          <LanguageSelector value={language} onChange={setLanguage} />
        </div>

        {/* Description Text */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] mb-6">
          <h3 className="text-white mb-4">Current Description</h3>
          <p 
            className="text-[#f5f5f7] leading-relaxed"
            lang={language}
          >
            {descriptions[language as keyof typeof descriptions]}
          </p>
        </div>

        {/* Audio Player */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] mb-6">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-[#a0a0b0] mb-2">
              <span>0:00</span>
              <span>2:45</span>
            </div>
            <div className="h-3 bg-[#2d2d3d] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#4a90ff] transition-all duration-300 rounded-full"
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
              className="p-4 bg-[#2d2d3d] rounded-full hover:bg-[#3d3d4d] transition-all"
              aria-label="Previous"
            >
              <SkipBack size={24} className="text-white" />
            </button>
            
            <button
              onClick={togglePlay}
              className="p-6 bg-[#4a90ff] rounded-full hover:bg-[#3a7ae0] transition-all shadow-lg"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause size={32} className="text-white" />
              ) : (
                <Play size={32} className="text-white" />
              )}
            </button>
            
            <button
              className="p-4 bg-[#2d2d3d] rounded-full hover:bg-[#3d3d4d] transition-all"
              aria-label="Next"
            >
              <SkipForward size={24} className="text-white" />
            </button>
          </div>

          {/* Speed Control */}
          <div className="bg-[#2d2d3d] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-white">Playback Speed</span>
              <span className="text-[#4a90ff]">{speed.toFixed(1)}x</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => adjustSpeed(-0.1)}
                className="p-3 bg-[#1a1a24] rounded-xl hover:bg-[#0a0a0f] transition-all"
                aria-label="Decrease speed"
              >
                <Minus size={20} className="text-white" />
              </button>
              <div className="flex-1 h-2 bg-[#1a1a24] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#4a90ff] rounded-full transition-all"
                  style={{ width: `${((speed - 0.5) / 1.5) * 100}%` }}
                />
              </div>
              <button
                onClick={() => adjustSpeed(0.1)}
                className="p-3 bg-[#1a1a24] rounded-xl hover:bg-[#0a0a0f] transition-all"
                aria-label="Increase speed"
              >
                <Plus size={20} className="text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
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
  );
}
