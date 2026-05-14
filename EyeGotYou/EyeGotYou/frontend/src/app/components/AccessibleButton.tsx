import { forwardRef, ButtonHTMLAttributes } from 'react';
import { LucideIcon } from 'lucide-react';

interface AccessibleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'destructive' | 'success';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  icon?: LucideIcon;
  fullWidth?: boolean;
}

export const AccessibleButton = forwardRef<HTMLButtonElement, AccessibleButtonProps>(
  ({ variant = 'primary', size = 'lg', icon: Icon, children, className = '', fullWidth = false, ...props }, ref) => {
    const baseStyles = 'rounded-2xl transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg hover:shadow-xl border';
    
    const variants = {
      primary: 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white border-teal-200/40 hover:from-teal-400 hover:to-cyan-400 hover:-translate-y-0.5',
      secondary: 'bg-black/25 backdrop-blur text-white border-white/20 hover:bg-white/15 hover:-translate-y-0.5',
      accent: 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white border-teal-100/40 hover:from-cyan-400 hover:to-teal-400 hover:-translate-y-0.5',
      destructive: 'bg-[#ff4757] text-white hover:bg-[#e03747]',
      success: 'bg-[#2ecc71] text-white hover:bg-[#27ae60]',
    };
    
    const sizes = {
      sm: 'px-4 py-2 min-h-[44px]',
      md: 'px-6 py-3 min-h-[52px]',
      lg: 'px-8 py-4 min-h-[64px]',
      xl: 'px-10 py-6 min-h-[80px]',
    };
    
    const iconSizes = {
      sm: 20,
      md: 24,
      lg: 28,
      xl: 32,
    };
    
    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
        {...props}
      >
        {Icon && <Icon size={iconSizes[size]} aria-hidden="true" />}
        <span className="flex-1 text-center">{children}</span>
      </button>
    );
  }
);

AccessibleButton.displayName = 'AccessibleButton';
