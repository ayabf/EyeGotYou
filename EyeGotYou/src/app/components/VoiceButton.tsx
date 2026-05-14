import { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';

interface VoiceButtonProps {
  onVoiceCommand?: (command: string) => void;
}

export function VoiceButton({ onVoiceCommand }: VoiceButtonProps) {
  const [isListening, setIsListening] = useState(false);

  const handleClick = () => {
    setIsListening(!isListening);
    
    // Simulate voice command after 2 seconds
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        onVoiceCommand?.('Voice command received');
      }, 2000);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`fixed bottom-6 right-6 z-50 w-16 h-16 md:w-20 md:h-20 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 ${
        isListening 
          ? 'bg-[#ff4757] animate-pulse scale-110' 
          : 'bg-[#4a90ff] hover:bg-[#3a7ae0] hover:scale-105'
      }`}
      aria-label={isListening ? 'Stop listening' : 'Start voice command'}
      aria-pressed={isListening}
    >
      {isListening ? (
        <MicOff size={32} className="text-white" />
      ) : (
        <Mic size={32} className="text-white" />
      )}
      {isListening && (
        <span className="absolute inset-0 rounded-full bg-[#ff4757] animate-ping opacity-75"></span>
      )}
    </button>
  );
}
