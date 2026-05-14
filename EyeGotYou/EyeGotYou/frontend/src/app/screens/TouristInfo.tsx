import { useState } from 'react';
import { BookOpen, Volume2, Sparkles, Clock, MapPin, Users } from 'lucide-react';
import { useNavigate } from 'react-router';
import { AccessibleButton } from '../components/AccessibleButton';
import { TourismModuleLayout } from '../components/TourismModuleLayout';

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
    <TourismModuleLayout
      title="Tourist Information"
      description="Landmark details, history, audio narration, and travel storytelling in one place."
      icon={<BookOpen size={22} className="text-teal-200" aria-hidden="true" />}
    >
      <div className="grid gap-6 max-w-5xl">
        <section className="rounded-3xl p-6 md:p-8 border border-white/15 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 backdrop-blur-xl shadow-2xl">
          <h1 className="text-4xl font-extrabold mb-2">{locationInfo.name}</h1>
          <div className="flex items-center gap-2 text-white/85">
            <MapPin size={20} aria-hidden="true" />
            <span>Paris, France</span>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl p-5 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl">
            <Clock size={24} className="text-teal-200 mb-2" aria-hidden="true" />
            <p className="text-white/70 text-sm mb-1">Built</p>
            <p className="text-white text-xl font-semibold">1889</p>
          </div>
          <div className="rounded-2xl p-5 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl">
            <Users size={24} className="text-teal-200 mb-2" aria-hidden="true" />
            <p className="text-white/70 text-sm mb-1">Annual Visitors</p>
            <p className="text-white text-xl font-semibold">7M+</p>
          </div>
        </section>

        <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-bold">Overview</h3>
            <button onClick={() => speakText(locationInfo.description)} className="p-2 rounded-lg bg-white/10 hover:bg-white/15 transition-all" aria-label="Listen to overview">
              <Volume2 size={20} className="text-teal-200" />
            </button>
          </div>
          <p className="text-white/80 leading-relaxed">{locationInfo.description}</p>
        </section>

        <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-bold">History</h3>
            <button onClick={() => speakText(locationInfo.history)} className="p-2 rounded-lg bg-white/10 hover:bg-white/15 transition-all" aria-label="Listen to history">
              <Volume2 size={20} className="text-teal-200" />
            </button>
          </div>
          <p className="text-white/80 leading-relaxed">{locationInfo.history}</p>
        </section>

        <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl">
          <h3 className="text-2xl font-bold mb-4">Key Facts</h3>
          <div className="space-y-3">
            {locationInfo.facts.map((fact, index) => (
              <div key={index} className="flex items-start gap-3 rounded-2xl p-4 bg-black/20 border border-white/10">
                <span className="text-teal-200 mt-1">•</span>
                <span className="text-white/80 flex-1">{fact}</span>
              </div>
            ))}
          </div>
        </section>

        {!showStory ? (
          <AccessibleButton variant="accent" size="xl" icon={Sparkles} fullWidth onClick={() => setShowStory(true)}>
            Generate AI Storytelling
          </AccessibleButton>
        ) : (
          <section className="rounded-3xl p-6 border border-white/15 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 backdrop-blur-xl shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles size={28} className="text-teal-200" aria-hidden="true" />
              <h3 className="text-2xl font-bold">AI Story</h3>
            </div>
            <p className="text-white/85 leading-relaxed mb-6">{locationInfo.story}</p>
            <AccessibleButton variant="secondary" size="lg" icon={Volume2} fullWidth onClick={() => speakText(locationInfo.story)}>
              Listen to Story
            </AccessibleButton>
          </section>
        )}

        <AccessibleButton variant="secondary" size="lg" fullWidth onClick={() => navigate('/navigation')}>
          Get Directions
        </AccessibleButton>
      </div>
    </TourismModuleLayout>
  );
}
