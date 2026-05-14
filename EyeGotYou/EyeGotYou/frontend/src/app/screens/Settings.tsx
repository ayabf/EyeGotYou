import { useState } from 'react';
import { Settings as SettingsIcon, Palette, Type, Volume2, Wifi, WifiOff, Moon, Sun } from 'lucide-react';
import { useNavigate } from 'react-router';
import { LanguageSelector } from '../components/LanguageSelector';
import { TourismModuleLayout } from '../components/TourismModuleLayout';

export function Settings() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState('en');
  const [fontSize, setFontSize] = useState(18);
  const [contrast, setContrast] = useState('high');
  const [voiceType, setVoiceType] = useState('female');
  const [offlineMode, setOfflineMode] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const adjustFontSize = (size: number) => {
    setFontSize(size);
    document.documentElement.style.setProperty('--font-size', `${size}px`);
  };

  return (
    <TourismModuleLayout
      title="Settings"
      description="Personalize language, accessibility, voice, and offline travel behavior."
      icon={<SettingsIcon size={22} className="text-teal-200" aria-hidden="true" />}
    >
      <div className="grid gap-6 max-w-5xl">
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Volume2 size={24} className="text-teal-200" aria-hidden="true" />
              Language
            </h3>
            <LanguageSelector value={language} onChange={setLanguage} />
          </div>

          <div className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Palette size={24} className="text-teal-200" aria-hidden="true" />
              Accessibility
            </h3>

            <div className="mb-5">
              <label className="text-white mb-3 flex items-center gap-2">
                <Type size={20} className="text-teal-200" aria-hidden="true" />
                Font Size
              </label>
              <div className="grid grid-cols-4 gap-3">
                {[16, 18, 20, 24].map((size) => (
                  <button
                    key={size}
                    onClick={() => adjustFontSize(size)}
                    className={`py-3 rounded-xl transition-all border ${
                      fontSize === size
                        ? 'bg-teal-500 text-white border-teal-200/40'
                        : 'bg-black/20 text-white/75 border-white/10 hover:bg-white/10'
                    }`}
                    aria-pressed={fontSize === size}
                  >
                    {size}px
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <label className="text-white mb-3 block">Contrast Level</label>
              <div className="grid grid-cols-3 gap-3">
                {['normal', 'high', 'ultra'].map((level) => (
                  <button
                    key={level}
                    onClick={() => setContrast(level)}
                    className={`py-3 rounded-xl transition-all capitalize border ${
                      contrast === level
                        ? 'bg-teal-500 text-white border-teal-200/40'
                        : 'bg-black/20 text-white/75 border-white/10 hover:bg-white/10'
                    }`}
                    aria-pressed={contrast === level}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-black/20 border border-white/10 rounded-xl">
              <div className="flex items-center gap-3">
                {darkMode ? (
                  <Moon size={24} className="text-teal-200" aria-hidden="true" />
                ) : (
                  <Sun size={24} className="text-amber-300" aria-hidden="true" />
                )}
                <span className="text-white">Dark Mode</span>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`relative w-14 h-8 rounded-full transition-all ${
                  darkMode ? 'bg-teal-500' : 'bg-black/30'
                }`}
                role="switch"
                aria-checked={darkMode}
                aria-label="Toggle dark mode"
              >
                <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                  darkMode ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>
        </section>

        <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Volume2 size={24} className="text-teal-200" aria-hidden="true" />
            Voice Settings
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {['male', 'female', 'neutral'].map((type) => (
              <button
                key={type}
                onClick={() => setVoiceType(type)}
                className={`py-3 rounded-xl transition-all capitalize border ${
                  voiceType === type
                    ? 'bg-teal-500 text-white border-teal-200/40'
                    : 'bg-black/20 text-white/75 border-white/10 hover:bg-white/10'
                }`}
                aria-pressed={voiceType === type}
              >
                {type}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <SettingsIcon size={24} className="text-teal-200" aria-hidden="true" />
            App Settings
          </h3>

          <div className="flex items-center justify-between p-4 bg-black/20 border border-white/10 rounded-xl">
            <div className="flex items-center gap-3">
              {offlineMode ? (
                <WifiOff size={24} className="text-teal-200" aria-hidden="true" />
              ) : (
                <Wifi size={24} className="text-emerald-300" aria-hidden="true" />
              )}
              <div>
                <p className="text-white">Offline Mode</p>
                <p className="text-white/70 text-sm">Save data and work without internet</p>
              </div>
            </div>
            <button
              onClick={() => setOfflineMode(!offlineMode)}
              className={`relative w-14 h-8 rounded-full transition-all ${
                offlineMode ? 'bg-teal-500' : 'bg-black/30'
              }`}
              role="switch"
              aria-checked={offlineMode}
              aria-label="Toggle offline mode"
            >
              <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                offlineMode ? 'translate-x-6' : 'translate-x-0'
              }`} />
            </button>
          </div>
        </section>

        <section className="rounded-3xl p-6 border border-white/15 bg-black/25 backdrop-blur-xl text-center">
          <h3 className="text-2xl font-bold mb-2">EyeGotYou</h3>
          <p className="text-white/70 mb-1">Version 1.0.0</p>
          <p className="text-white/70 text-sm mb-4">AI-Powered Travel Assistant</p>

          <div className="grid md:grid-cols-2 gap-3">
            <button
              onClick={() => navigate('/help')}
              className="w-full bg-white/10 border border-white/15 text-white rounded-2xl py-3 hover:bg-white/15 transition-all"
            >
              Help & FAQs
            </button>

            <button
              onClick={() => navigate('/about')}
              className="w-full bg-white/10 border border-white/15 text-white rounded-2xl py-3 hover:bg-white/15 transition-all"
            >
              About EyeGotYou
            </button>
          </div>
        </section>
      </div>
    </TourismModuleLayout>
  );
}