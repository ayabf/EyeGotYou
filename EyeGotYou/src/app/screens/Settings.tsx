import { useState } from 'react';
import { Settings as SettingsIcon, ArrowLeft, Palette, Type, Volume2, Wifi, WifiOff, Moon, Sun } from 'lucide-react';
import { useNavigate } from 'react-router';
import { LanguageSelector } from '../components/LanguageSelector';
import { VoiceButton } from '../components/VoiceButton';
import { EmergencyButton } from '../components/EmergencyButton';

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
          <h2 className="text-white flex-1">Settings</h2>
          <SettingsIcon size={24} className="text-[#4a90ff]" aria-hidden="true" />
        </div>
      </div>

      <div className="p-6 pb-24 max-w-2xl mx-auto">
        {/* Language Settings */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] mb-6">
          <h3 className="text-white mb-4 flex items-center gap-2">
            <Volume2 size={24} className="text-[#4a90ff]" aria-hidden="true" />
            Language
          </h3>
          <LanguageSelector value={language} onChange={setLanguage} />
        </div>

        {/* Accessibility Settings */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] mb-6">
          <h3 className="text-white mb-6 flex items-center gap-2">
            <Palette size={24} className="text-[#4a90ff]" aria-hidden="true" />
            Accessibility
          </h3>

          {/* Font Size */}
          <div className="mb-6">
            <label className="text-white mb-3 flex items-center gap-2">
              <Type size={20} className="text-[#6b4aff]" aria-hidden="true" />
              Font Size
            </label>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[#a0a0b0]">Current: {fontSize}px</span>
              </div>
              <div className="flex gap-3">
                {[16, 18, 20, 24].map((size) => (
                  <button
                    key={size}
                    onClick={() => adjustFontSize(size)}
                    className={`flex-1 py-3 rounded-xl transition-all ${
                      fontSize === size
                        ? 'bg-[#4a90ff] text-white'
                        : 'bg-[#2d2d3d] text-[#a0a0b0] hover:text-white'
                    }`}
                    aria-pressed={fontSize === size}
                  >
                    {size}px
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Contrast */}
          <div className="mb-6">
            <label className="text-white mb-3 block">Contrast Level</label>
            <div className="flex gap-3">
              {['normal', 'high', 'ultra'].map((level) => (
                <button
                  key={level}
                  onClick={() => setContrast(level)}
                  className={`flex-1 py-3 rounded-xl transition-all capitalize ${
                    contrast === level
                      ? 'bg-[#4a90ff] text-white'
                      : 'bg-[#2d2d3d] text-[#a0a0b0] hover:text-white'
                  }`}
                  aria-pressed={contrast === level}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between p-4 bg-[#2d2d3d] rounded-xl">
            <div className="flex items-center gap-3">
              {darkMode ? (
                <Moon size={24} className="text-[#4a90ff]" aria-hidden="true" />
              ) : (
                <Sun size={24} className="text-[#f39c12]" aria-hidden="true" />
              )}
              <span className="text-white">Dark Mode</span>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`relative w-14 h-8 rounded-full transition-all ${
                darkMode ? 'bg-[#4a90ff]' : 'bg-[#1a1a24]'
              }`}
              role="switch"
              aria-checked={darkMode}
              aria-label="Toggle dark mode"
            >
              <div
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                  darkMode ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Voice Settings */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] mb-6">
          <h3 className="text-white mb-4 flex items-center gap-2">
            <Volume2 size={24} className="text-[#4a90ff]" aria-hidden="true" />
            Voice Settings
          </h3>

          <div className="mb-4">
            <label className="text-white mb-3 block">Voice Type</label>
            <div className="flex gap-3">
              {['male', 'female', 'neutral'].map((type) => (
                <button
                  key={type}
                  onClick={() => setVoiceType(type)}
                  className={`flex-1 py-3 rounded-xl transition-all capitalize ${
                    voiceType === type
                      ? 'bg-[#4a90ff] text-white'
                      : 'bg-[#2d2d3d] text-[#a0a0b0] hover:text-white'
                  }`}
                  aria-pressed={voiceType === type}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* App Settings */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] mb-6">
          <h3 className="text-white mb-4 flex items-center gap-2">
            <SettingsIcon size={24} className="text-[#4a90ff]" aria-hidden="true" />
            App Settings
          </h3>

          <div className="flex items-center justify-between p-4 bg-[#2d2d3d] rounded-xl">
            <div className="flex items-center gap-3">
              {offlineMode ? (
                <WifiOff size={24} className="text-[#4a90ff]" aria-hidden="true" />
              ) : (
                <Wifi size={24} className="text-[#2ecc71]" aria-hidden="true" />
              )}
              <div>
                <p className="text-white">Offline Mode</p>
                <p className="text-[#a0a0b0] text-sm">Save data and work without internet</p>
              </div>
            </div>
            <button
              onClick={() => setOfflineMode(!offlineMode)}
              className={`relative w-14 h-8 rounded-full transition-all ${
                offlineMode ? 'bg-[#4a90ff]' : 'bg-[#1a1a24]'
              }`}
              role="switch"
              aria-checked={offlineMode}
              aria-label="Toggle offline mode"
            >
              <div
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                  offlineMode ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* About */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] text-center">
          <h3 className="text-white mb-2">EyeGotYou</h3>
          <p className="text-[#a0a0b0] mb-1">Version 1.0.0</p>
          <p className="text-[#a0a0b0] text-sm">AI-Powered Travel Assistant</p>
          
          <div className="space-y-2 mt-4">
            <button
              onClick={() => navigate('/help')}
              className="w-full bg-[#2d2d3d] text-[#4a90ff] rounded-xl py-3 hover:bg-[#3d3d4d] transition-all"
            >
              Help & FAQs
            </button>
            
            <button
              onClick={() => navigate('/about')}
              className="w-full bg-[#2d2d3d] text-[#4a90ff] rounded-xl py-3 hover:bg-[#3d3d4d] transition-all"
            >
              About EyeGotYou
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}