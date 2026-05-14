import { useState } from 'react';
import { BookOpen, ArrowLeft, Volume2, Sparkles, Clock, MapPin, Users } from 'lucide-react';
import { useNavigate } from 'react-router';
import { AccessibleButton } from '../components/AccessibleButton';
import { VoiceButton } from '../components/VoiceButton';
import { EmergencyButton } from '../components/EmergencyButton';

export function TouristInfo() {
  const navigate = useNavigate();
  const [showStory, setShowStory] = useState(false);

  const locationInfo = {
    name: 'Eiffel Tower',
    description: 'The Eiffel Tower is a wrought-iron lattice tower on the Champ de Mars in Paris, France. It is named after the engineer Gustave Eiffel, whose company designed and built the tower.',
    history: 'Constructed from 1887 to 1889 as the centerpiece of the 1889 World\'s Fair, it was initially criticized by some of France\'s leading artists and intellectuals but has become a global cultural icon of France.',
    facts: [
      'Height: 330 meters (1,083 ft)',
      'Completed: March 31, 1889',
      'Visitors: ~7 million per year',
      'Lights: 20,000 bulbs illuminate it at night',
    ],
    story: 'Imagine Paris in 1889. The World\'s Fair is about to begin, and the city unveils its masterpiece - a tower taller than anything the world has ever seen. Many Parisians were shocked at first, calling it an eyesore. But Gustave Eiffel had a vision. Today, this iron lady stands as a symbol of human ambition and engineering excellence, watched over by millions who come from around the world to witness her beauty.'
  };

  const speakText = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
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
          <h2 className="text-white flex-1">Tourist Information</h2>
          <BookOpen size={24} className="text-[#4a90ff]" aria-hidden="true" />
        </div>
      </div>

      <div className="p-6 pb-24 max-w-2xl mx-auto">
        {/* Location Header */}
        <div className="bg-gradient-to-br from-[#4a90ff] to-[#6b4aff] rounded-3xl p-6 mb-6 shadow-xl">
          <h1 className="text-white mb-2">{locationInfo.name}</h1>
          <div className="flex items-center gap-2 text-white/90">
            <MapPin size={20} aria-hidden="true" />
            <span>Paris, France</span>
          </div>
        </div>

        {/* Quick Facts */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-[#1a1a24] rounded-2xl p-4 border border-[rgba(255,255,255,0.1)]">
            <Clock size={24} className="text-[#4a90ff] mb-2" aria-hidden="true" />
            <p className="text-[#a0a0b0] text-sm mb-1">Built</p>
            <p className="text-white">1889</p>
          </div>
          <div className="bg-[#1a1a24] rounded-2xl p-4 border border-[rgba(255,255,255,0.1)]">
            <Users size={24} className="text-[#6b4aff] mb-2" aria-hidden="true" />
            <p className="text-[#a0a0b0] text-sm mb-1">Annual Visitors</p>
            <p className="text-white">7M+</p>
          </div>
        </div>

        {/* Description */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white">Overview</h3>
            <button
              onClick={() => speakText(locationInfo.description)}
              className="p-2 hover:bg-[#2d2d3d] rounded-lg transition-all"
              aria-label="Listen to overview"
            >
              <Volume2 size={20} className="text-[#4a90ff]" />
            </button>
          </div>
          <p className="text-[#f5f5f7] leading-relaxed mb-4">
            {locationInfo.description}
          </p>
        </div>

        {/* Historical Context */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white">History</h3>
            <button
              onClick={() => speakText(locationInfo.history)}
              className="p-2 hover:bg-[#2d2d3d] rounded-lg transition-all"
              aria-label="Listen to history"
            >
              <Volume2 size={20} className="text-[#4a90ff]" />
            </button>
          </div>
          <p className="text-[#f5f5f7] leading-relaxed">
            {locationInfo.history}
          </p>
        </div>

        {/* Key Facts */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] mb-6">
          <h3 className="text-white mb-4">Key Facts</h3>
          <div className="space-y-3">
            {locationInfo.facts.map((fact, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-[#2d2d3d] rounded-xl p-4"
              >
                <span className="text-[#4a90ff] mt-1">•</span>
                <span className="text-[#f5f5f7] flex-1">{fact}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Storytelling Feature */}
        {!showStory ? (
          <AccessibleButton
            variant="accent"
            size="xl"
            icon={Sparkles}
            fullWidth
            onClick={() => setShowStory(true)}
          >
            Generate AI Storytelling
          </AccessibleButton>
        ) : (
          <div className="bg-gradient-to-br from-[#6b4aff] to-[#4a90ff] rounded-3xl p-6 border-2 border-[#4a90ff] shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles size={28} className="text-white" aria-hidden="true" />
              <h3 className="text-white">AI Story</h3>
            </div>
            <p className="text-white leading-relaxed mb-6">
              {locationInfo.story}
            </p>
            <AccessibleButton
              variant="secondary"
              size="lg"
              icon={Volume2}
              fullWidth
              onClick={() => speakText(locationInfo.story)}
            >
              Listen to Story
            </AccessibleButton>
          </div>
        )}

        {/* Additional Actions */}
        <div className="mt-6 space-y-3">
          <AccessibleButton
            variant="secondary"
            size="lg"
            fullWidth
            onClick={() => navigate('/navigation')}
          >
            Get Directions
          </AccessibleButton>
        </div>
      </div>
    </div>
  );
}
