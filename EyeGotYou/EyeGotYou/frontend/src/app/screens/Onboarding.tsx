import { useState } from 'react';
import { Eye, Camera, Volume2, MapPin, ArrowRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router';
import { AccessibleButton } from '../components/AccessibleButton';
import { TourismModuleLayout } from '../components/TourismModuleLayout';

export function Onboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      icon: Eye,
      title: 'Welcome to EyeGotYou',
      description: 'Your personal AI-powered travel assistant designed specifically for visually impaired travelers.',
      color: '#14b8a6',
    },
    {
      icon: Camera,
      title: 'AI Scene Recognition',
      description: 'Point your camera at any landmark or street. Our AI will describe what you\'re seeing in real-time.',
      color: '#06b6d4',
    },
    {
      icon: Volume2,
      title: 'Audio Guidance',
      description: 'Listen to detailed descriptions of monuments, streets, and points of interest in your preferred language.',
      color: '#10b981',
    },
    {
      icon: MapPin,
      title: 'Safe Navigation',
      description: 'Get voice-guided directions with obstacle warnings and accessible routes to your destination.',
      color: '#f59e0b',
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
    <TourismModuleLayout
      title="Onboarding"
      description="A short guided introduction to the EyeGotYou tourism and accessibility experience."
      icon={<Eye size={22} className="text-teal-200" aria-hidden="true" />}
    >
      <div className="grid gap-6 max-w-4xl mx-auto">
        <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-2xl text-center">
          <div className="flex justify-center gap-2 mb-8">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all ${
                  index === currentStep
                    ? 'w-8 bg-teal-300'
                    : index < currentStep
                    ? 'w-2 bg-emerald-300'
                    : 'w-2 bg-white/20'
                }`}
                role="progressbar"
                aria-valuenow={currentStep + 1}
                aria-valuemin={1}
                aria-valuemax={steps.length}
                aria-label={`Step ${currentStep + 1} of ${steps.length}`}
              />
            ))}
          </div>

          <div className="w-32 h-32 mx-auto mb-8 rounded-full flex items-center justify-center bg-teal-400/15 border border-teal-200/20">
            <Icon size={64} style={{ color: currentStepData.color }} />
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold mb-5">{currentStepData.title}</h1>
          <p className="text-white/75 text-lg leading-relaxed max-w-xl mx-auto">{currentStepData.description}</p>
        </section>

        {currentStep === steps.length - 1 && (
          <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl">
            <h3 className="text-2xl font-bold mb-4">Key Features</h3>
            <div className="space-y-3">
              {[
                'Voice commands for hands-free control',
                'Multilingual support (EN, FR, AR)',
                'Offline mode for travel without internet',
                'Emergency assistance button',
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3 rounded-2xl p-4 bg-black/20 border border-white/10">
                  <div className="w-6 h-6 bg-emerald-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check size={16} className="text-white" />
                  </div>
                  <span className="text-white/80">{feature}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="flex gap-4 flex-wrap">
          {currentStep < steps.length - 1 && (
            <button
              onClick={handleSkip}
              className="flex-1 min-w-[180px] bg-white/10 text-white rounded-2xl py-4 min-h-[64px] hover:bg-white/15 transition-all border border-white/15"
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
            className={currentStep < steps.length - 1 ? 'flex-1 min-w-[180px]' : ''}
          >
            {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
          </AccessibleButton>
        </div>

        {currentStep === 0 && (
          <p className="text-white/70 text-sm text-center">
            This app is designed with accessibility in mind. All features are screen reader compatible.
          </p>
        )}
      </div>
    </TourismModuleLayout>
  );
}
