import { useState } from 'react';
import { ArrowLeft, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router';
import { VoiceButton } from '../components/VoiceButton';
import { EmergencyButton } from '../components/EmergencyButton';

interface FAQItem {
  question: string;
  answer: string;
}

export function Help() {
  const navigate = useNavigate();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'How do I use the camera scan feature?',
      answer: 'Simply tap the "Scan Environment" button on the home screen. Point your camera at any monument, street sign, or landmark. The AI will analyze what you\'re seeing and provide a detailed description. You can then tap "Listen to Description" to hear it read aloud.',
    },
    {
      question: 'Does this work without internet?',
      answer: 'Yes! EyeGotYou is designed with an offline-first approach. Core features like navigation, saved locations, and previously scanned places work without an internet connection. Some features like real-time AI scanning may require connectivity for the best experience.',
    },
    {
      question: 'How do I change the language?',
      answer: 'Go to Settings and select your preferred language from the Language selector. EyeGotYou currently supports English, French, and Arabic. All audio descriptions and navigation will use your selected language.',
    },
    {
      question: 'Can I adjust the voice speed?',
      answer: 'Yes! When listening to audio descriptions, you\'ll see a speed control slider. You can adjust the playback speed from 0.5x (slower) to 2.0x (faster) to match your preference.',
    },
    {
      question: 'What should I do in an emergency?',
      answer: 'Tap the red emergency button in the top-right corner of any screen. This will prompt you to confirm, then share your location and contact emergency services. You can also set up emergency contacts in the Settings.',
    },
    {
      question: 'How accurate is the AI recognition?',
      answer: 'Our AI is trained on millions of landmarks and street scenes, achieving over 95% accuracy on well-lit, clear images. For best results, hold your device steady and ensure good lighting. The app will show confidence scores for each detection.',
    },
    {
      question: 'Can I save favorite locations?',
      answer: 'Yes! When exploring nearby places or viewing tourist information, tap the star icon to save locations to your favorites. Access them anytime from your profile.',
    },
    {
      question: 'Is my data private?',
      answer: 'Absolutely. EyeGotYou processes all data on your device when possible. We don\'t track your location history or share your personal information. See our Privacy Policy in Settings for more details.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-background">
      <VoiceButton />
      <EmergencyButton />
      
      {/* Header */}
      <div className="bg-[#1a1a24] border-b border-[rgba(255,255,255,0.1)] p-4">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-3 hover:bg-[#2d2d3d] rounded-xl transition-all"
            aria-label="Go back"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          <h2 className="text-white flex-1">Help & FAQs</h2>
          <HelpCircle size={24} className="text-[#4a90ff]" aria-hidden="true" />
        </div>
      </div>

      <div className="p-6 pb-24 max-w-2xl mx-auto">
        {/* Intro */}
        <div className="bg-gradient-to-br from-[#4a90ff] to-[#6b4aff] rounded-3xl p-6 mb-6 text-white">
          <h3 className="text-white mb-3">Need Help?</h3>
          <p className="text-white/90">
            Find answers to common questions below. For additional support, use the voice command feature or contact our accessibility support team.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button
            onClick={() => navigate('/onboarding')}
            className="bg-[#1a1a24] rounded-2xl p-4 border border-[rgba(255,255,255,0.1)] hover:border-[#4a90ff] transition-all text-left"
          >
            <h4 className="text-white mb-2">Tutorial</h4>
            <p className="text-[#a0a0b0] text-sm">Watch the intro guide</p>
          </button>
          
          <button
            onClick={() => navigate('/settings')}
            className="bg-[#1a1a24] rounded-2xl p-4 border border-[rgba(255,255,255,0.1)] hover:border-[#4a90ff] transition-all text-left"
          >
            <h4 className="text-white mb-2">Settings</h4>
            <p className="text-[#a0a0b0] text-sm">Customize your experience</p>
          </button>
        </div>

        {/* FAQs */}
        <div className="space-y-3">
          <h3 className="text-white mb-4">Frequently Asked Questions</h3>
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#1a1a24] rounded-2xl border border-[rgba(255,255,255,0.1)] overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-[#2d2d3d] transition-all"
                aria-expanded={expandedIndex === index}
              >
                <h4 className="text-white pr-4">{faq.question}</h4>
                {expandedIndex === index ? (
                  <ChevronUp size={24} className="text-[#4a90ff] flex-shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown size={24} className="text-[#a0a0b0] flex-shrink-0" aria-hidden="true" />
                )}
              </button>
              
              {expandedIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-[#a0a0b0] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Support */}
        <div className="mt-8 bg-[#1a1a24] rounded-3xl p-6 border border-[rgba(255,255,255,0.1)] text-center">
          <h3 className="text-white mb-3">Still Need Help?</h3>
          <p className="text-[#a0a0b0] mb-6">
            Our accessibility support team is here to assist you
          </p>
          <button className="w-full bg-[#4a90ff] text-white rounded-xl py-4 hover:bg-[#3a7ae0] transition-all">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}
