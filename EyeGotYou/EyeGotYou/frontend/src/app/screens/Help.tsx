import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router';
import { TourismModuleLayout } from '../components/TourismModuleLayout';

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
    <TourismModuleLayout
      title="Help & FAQs"
      description="Quick answers, tutorials, and support for an accessible travel experience."
      icon={<HelpCircle size={22} className="text-teal-200" aria-hidden="true" />}
    >
      <div className="grid gap-6 max-w-5xl">
        <section className="rounded-3xl p-6 md:p-8 border border-white/15 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 backdrop-blur-xl shadow-2xl">
          <h3 className="text-3xl font-bold mb-3">Need Help?</h3>
          <p className="text-white/85 max-w-3xl">
            Find answers to common questions below. For additional support, use the voice command feature or contact our accessibility support team.
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/onboarding')}
            className="text-left rounded-3xl p-5 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl hover:bg-white/12 transition-all"
          >
            <h4 className="text-xl font-semibold mb-2 text-white">Tutorial</h4>
            <p className="text-white/70 text-sm">Watch the intro guide</p>
          </button>

          <button
            onClick={() => navigate('/settings')}
            className="text-left rounded-3xl p-5 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl hover:bg-white/12 transition-all"
          >
            <h4 className="text-xl font-semibold mb-2 text-white">Settings</h4>
            <p className="text-white/70 text-sm">Customize your experience</p>
          </button>
        </section>

        <section className="space-y-3">
          <h3 className="text-2xl font-bold mb-2">Frequently Asked Questions</h3>
          {faqs.map((faq, index) => (
            <div key={index} className="rounded-2xl border border-white/15 bg-white/8 backdrop-blur-xl overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-5 flex items-center justify-between text-left hover:bg-white/10 transition-all"
                aria-expanded={expandedIndex === index}
              >
                <h4 className="text-white pr-4 font-medium">{faq.question}</h4>
                {expandedIndex === index ? (
                  <ChevronUp size={24} className="text-teal-200 flex-shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown size={24} className="text-white/70 flex-shrink-0" aria-hidden="true" />
                )}
              </button>

              {expandedIndex === index && (
                <div className="px-5 pb-5">
                  <p className="text-white/75 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </section>

        <section className="rounded-3xl p-6 border border-white/15 bg-white/8 backdrop-blur-xl shadow-xl text-center">
          <h3 className="text-2xl font-bold mb-3">Still Need Help?</h3>
          <p className="text-white/70 mb-6">Our accessibility support team is here to assist you.</p>
          <button className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-2xl py-4 font-semibold hover:opacity-95 transition-all">
            Contact Support
          </button>
        </section>
      </div>
    </TourismModuleLayout>
  );
}
