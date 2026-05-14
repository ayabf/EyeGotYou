import { useState } from 'react';
import { Navigation as NavIcon, ArrowLeft, Volume2, MapPin, AlertTriangle, ArrowRight, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router';
import { AccessibleButton } from '../components/AccessibleButton';
import { VoiceButton } from '../components/VoiceButton';
import { EmergencyButton } from '../components/EmergencyButton';

interface RouteStep {
  id: string;
  instruction: string;
  distance: string;
  type: 'straight' | 'right' | 'left' | 'warning';
}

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
    // Simulate voice guidance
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
          <h2 className="text-white flex-1">Navigation</h2>
          <NavIcon size={24} className="text-[#4a90ff]" aria-hidden="true" />
        </div>
      </div>

      <div className="p-6 pb-24 max-w-2xl mx-auto">
        {/* Destination */}
        <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] mb-6">
          <div className="flex items-center gap-3 mb-4">
            <MapPin size={24} className="text-[#4a90ff]" aria-hidden="true" />
            <div className="flex-1">
              <h3 className="text-white">Destination</h3>
              <p className="text-[#a0a0b0]">Eiffel Tower</p>
            </div>
            <div className="text-right">
              <p className="text-white">550m</p>
              <p className="text-[#a0a0b0]">8 min walk</p>
            </div>
          </div>
        </div>

        {/* Simplified Map View */}
        <div className="bg-[#1a1a24] rounded-3xl overflow-hidden mb-6 border border-[rgba(255,255,255,0.1)]">
          <div className="relative aspect-square bg-gradient-to-br from-[#2d2d3d] to-[#1a1a24] p-8">
            {/* Simulated route visualization */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#4a90ff] rounded-full flex items-center justify-center mb-4 mx-auto animate-pulse">
                  <NavIcon size={32} className="text-white" />
                </div>
                <p className="text-white mb-2">Your Location</p>
                <div className="h-32 w-1 bg-[#4a90ff] mx-auto mb-4 opacity-50"></div>
                <div className="w-12 h-12 bg-[#6b4aff] rounded-full flex items-center justify-center mx-auto">
                  <MapPin size={24} className="text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {!isNavigating ? (
          <AccessibleButton
            variant="primary"
            size="xl"
            icon={NavIcon}
            fullWidth
            onClick={startNavigation}
          >
            Start Voice Navigation
          </AccessibleButton>
        ) : (
          <>
            {/* Current Instruction */}
            <div className="bg-gradient-to-r from-[#4a90ff] to-[#6b4aff] rounded-3xl p-6 mb-6 shadow-xl">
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

            {/* Controls */}
            <div className="space-y-3 mb-6">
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
            </div>

            {/* All Steps */}
            <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)]">
              <h3 className="text-white mb-4">Route Overview</h3>
              <div className="space-y-3">
                {routeSteps.map((step, index) => (
                  <div
                    key={step.id}
                    className={`bg-[#2d2d3d] rounded-xl p-4 ${
                      index === currentStep ? 'ring-2 ring-[#4a90ff]' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        index <= currentStep ? 'bg-[#4a90ff]' : 'bg-[#1a1a24]'
                      }`}>
                        <span className="text-white">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-white mb-1">{step.instruction}</p>
                        <p className="text-[#a0a0b0] text-sm">{step.distance}</p>
                      </div>
                      {step.type === 'warning' && (
                        <AlertTriangle size={20} className="text-[#f39c12]" aria-label="Warning" />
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
  );
}
