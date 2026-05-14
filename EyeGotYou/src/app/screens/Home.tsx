import { Camera, MapPin, Headphones, Compass, Eye, Settings } from 'lucide-react';
import { useNavigate } from 'react-router';
import { AccessibleButton } from '../components/AccessibleButton';
import { VoiceButton } from '../components/VoiceButton';
import { EmergencyButton } from '../components/EmergencyButton';
import { DesktopDashboard } from '../components/DesktopDashboard';

export function Home() {
  const navigate = useNavigate();

  const handleVoiceCommand = (command: string) => {
    console.log('Voice command:', command);
    // In a real app, this would process the voice command
  };

  return (
    <>
      {/* Desktop Dashboard */}
      <DesktopDashboard />
      
      {/* Mobile View */}
      <div className="lg:hidden min-h-screen bg-background p-6 pb-24">
        <VoiceButton onVoiceCommand={handleVoiceCommand} />
        <EmergencyButton />
        
        {/* Settings Button */}
        <button
          onClick={() => navigate('/settings')}
          className="fixed top-6 left-6 z-40 bg-[#2d2d3d] text-white rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105 hover:bg-[#3d3d4d]"
          aria-label="Settings"
        >
          <Settings size={24} />
        </button>
        
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <header className="text-center mb-12 pt-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="bg-[#4a90ff] rounded-full p-4">
                <Eye size={40} className="text-white" aria-hidden="true" />
              </div>
            </div>
            <h1 className="text-white mb-3">EyeGotYou</h1>
            <p className="text-[#a0a0b0]">Your AI-Powered Travel Assistant</p>
          </header>

          {/* Main Actions */}
          <div className="space-y-4 mb-8">
            <AccessibleButton
              variant="primary"
              size="xl"
              icon={Camera}
              fullWidth
              onClick={() => navigate('/scan')}
            >
              Scan Environment
            </AccessibleButton>

            <AccessibleButton
              variant="accent"
              size="xl"
              icon={Compass}
              fullWidth
              onClick={() => navigate('/explore')}
            >
              Explore Nearby
            </AccessibleButton>

            <AccessibleButton
              variant="secondary"
              size="xl"
              icon={Headphones}
              fullWidth
              onClick={() => navigate('/audio-guide')}
            >
              Audio Guide Mode
            </AccessibleButton>

            <AccessibleButton
              variant="secondary"
              size="xl"
              icon={MapPin}
              fullWidth
              onClick={() => navigate('/navigation')}
            >
              Navigate
            </AccessibleButton>
          </div>

          {/* Quick Tips */}
          <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)]">
            <h3 className="text-white mb-4">Quick Tips</h3>
            <ul className="space-y-3 text-[#a0a0b0]">
              <li className="flex items-start gap-3">
                <span className="text-[#4a90ff] mt-1">•</span>
                <span>Tap the microphone for voice commands</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#4a90ff] mt-1">•</span>
                <span>Use the emergency button for assistance</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#4a90ff] mt-1">•</span>
                <span>All features work offline</span>
              </li>
            </ul>
            
            <button
              onClick={() => navigate('/onboarding')}
              className="mt-4 w-full bg-[#2d2d3d] text-[#4a90ff] rounded-xl py-3 hover:bg-[#3d3d4d] transition-all"
            >
              View Tutorial
            </button>
          </div>
        </div>
      </div>
    </>
  );
}