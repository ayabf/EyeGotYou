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
    <div className="flex items-center gap-2 bg-[#2d2d3d] rounded-xl p-2">
      <Languages size={24} className="text-[#4a90ff] ml-2" aria-hidden="true" />
      <div className="flex gap-1">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => onChange(lang.code)}
            className={`px-4 py-2 rounded-lg min-w-[60px] transition-all duration-200 ${
              value === lang.code
                ? 'bg-[#4a90ff] text-white'
                : 'bg-transparent text-[#a0a0b0] hover:text-white'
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
