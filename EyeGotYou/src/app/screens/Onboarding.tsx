import { useState } from 'react';
import { Eye, Camera, Volume2, MapPin, ArrowRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router';
import { AccessibleButton } from '../components/AccessibleButton';

export function Onboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      icon: Eye,
      title: 'Welcome to EyeGotYou',
      description: 'Your personal AI-powered travel assistant designed specifically for visually impaired travelers.',
      color: '#4a90ff',
    },
    {
      icon: Camera,
      title: 'AI Scene Recognition',
      description: 'Point your camera at any landmark or street. Our AI will describe what you\'re seeing in real-time.',
      color: '#6b4aff',
    },
    {
      icon: Volume2,
      title: 'Audio Guidance',
      description: 'Listen to detailed descriptions of monuments, streets, and points of interest in your preferred language.',
      color: '#2ecc71',
    },
    {
      icon: MapPin,
      title: 'Safe Navigation',
      description: 'Get voice-guided directions with obstacle warnings and accessible routes to your destination.',
      color: '#f39c12',
    },
  ];

  const currentStepData = steps[currentStep];
  const Icon = currentStepData.icon;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/');
    }
  };

  const handleSkip = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mb-12">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentStep 
                  ? 'w-8 bg-[#4a90ff]' 
                  : index < currentStep
                  ? 'w-2 bg-[#2ecc71]'
                  : 'w-2 bg-[#2d2d3d]'
              }`}
              role="progressbar"
              aria-valuenow={currentStep + 1}
              aria-valuemin={1}
              aria-valuemax={steps.length}
              aria-label={`Step ${currentStep + 1} of ${steps.length}`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="text-center mb-12">
          <div 
            className="w-32 h-32 mx-auto mb-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${currentStepData.color}20` }}
          >
            <Icon size={64} style={{ color: currentStepData.color }} />
          </div>

          <h1 className="text-white mb-6">{currentStepData.title}</h1>
          <p className="text-[#a0a0b0] text-lg leading-relaxed max-w-xl mx-auto">
            {currentStepData.description}
          </p>
        </div>

        {/* Features Checklist (on last step) */}
        {currentStep === steps.length - 1 && (
          <div className="bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] mb-8">
            <h3 className="text-white mb-4">Key Features</h3>
            <div className="space-y-3">
              {[
                'Voice commands for hands-free control',
                'Multilingual support (EN, FR, AR)',
                'Offline mode for travel without internet',
                'Emergency assistance button',
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#2ecc71] rounded-full flex items-center justify-center flex-shrink-0">
                    <Check size={16} className="text-white" />
                  </div>
                  <span className="text-[#f5f5f7]">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-4">
          {currentStep < steps.length - 1 && (
            <button
              onClick={handleSkip}
              className="flex-1 bg-[#2d2d3d] text-white rounded-2xl py-4 min-h-[64px] hover:bg-[#3d3d4d] transition-all"
            >
              Skip
            </button>
          )}
          
          <AccessibleButton
            variant={currentStep === steps.length - 1 ? 'success' : 'primary'}
            size="xl"
            icon={currentStep === steps.length - 1 ? Check : ArrowRight}
            fullWidth={currentStep === steps.length - 1}
            onClick={handleNext}
            className={currentStep < steps.length - 1 ? 'flex-1' : ''}
          >
            {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
          </AccessibleButton>
        </div>

        {/* Accessibility Note */}
        {currentStep === 0 && (
          <div className="mt-8 text-center">
            <p className="text-[#a0a0b0] text-sm">
              This app is designed with accessibility in mind. All features are screen reader compatible.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
