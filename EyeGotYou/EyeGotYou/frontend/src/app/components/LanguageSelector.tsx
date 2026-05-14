import { Languages } from 'lucide-react';

interface LanguageSelectorProps {
  value: string;
  onChange: (language: string) => void;
}

const languages = [
  { code: 'en', label: 'EN', fullName: 'English' },
  { code: 'fr', label: 'FR', fullName: 'Français' },
  { code: 'ar', label: 'AR', fullName: 'العربية' },
];

export function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  return (
    <div className="flex items-center gap-2 rounded-2xl p-2 border border-white/15 bg-white/10 backdrop-blur-xl shadow-lg">
      <Languages size={24} className="text-teal-200 ml-2" aria-hidden="true" />
      <div className="flex gap-1">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => onChange(lang.code)}
            className={`px-4 py-2 rounded-lg min-w-[60px] transition-all duration-200 ${
              value === lang.code
                ? 'bg-teal-400/25 text-white border border-teal-200/30'
                : 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
            }`}
            aria-label={`Switch to ${lang.fullName}`}
            aria-pressed={value === lang.code}
          >
            {lang.label}
          </button>
        ))}
      </div>
    </div>
  );
}
