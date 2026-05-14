import { useEffect, useState } from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  message: string;
  type?: ToastType;
  duration?: number;
  onClose?: () => void;
}

export function Toast({ message, type = 'info', duration = 3000, onClose }: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) return null;

  const styles = {
    success: {
      bg: 'bg-[#2ecc71]',
      icon: CheckCircle,
    },
    error: {
      bg: 'bg-[#ff4757]',
      icon: AlertCircle,
    },
    info: {
      bg: 'bg-[#4a90ff]',
      icon: Info,
    },
  };

  const config = styles[type];
  const Icon = config.icon;

  return (
    <div
      className={`fixed bottom-24 left-6 right-6 md:left-auto md:right-6 md:w-96 ${config.bg} text-white rounded-2xl p-4 shadow-2xl z-50 flex items-center gap-3 animate-in slide-in-from-bottom`}
      role="alert"
      aria-live="assertive"
    >
      <Icon size={24} aria-hidden="true" />
      <p className="flex-1">{message}</p>
      <button
        onClick={() => {
          setIsVisible(false);
          onClose?.();
        }}
        className="p-1 hover:bg-white/20 rounded-lg transition-all"
        aria-label="Close notification"
      >
        <X size={20} />
      </button>
    </div>
  );
}
