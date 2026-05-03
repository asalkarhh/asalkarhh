import clsx from 'clsx';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  full?: boolean;
  className?: string;
};

export const buttonClassName = ({
  variant = 'primary',
  size = 'md',
  full = false,
  className,
}: ButtonOptions = {}) =>
  clsx(
    'focus-ring inline-flex items-center justify-center gap-2 rounded-md font-semibold transition duration-300 disabled:cursor-not-allowed disabled:opacity-60',
    {
      'bg-forest text-cream shadow-soft hover:-translate-y-0.5 hover:bg-ink':
        variant === 'primary',
      'bg-cream text-forest shadow-soft hover:-translate-y-0.5 hover:bg-white':
        variant === 'secondary',
      'border border-forest/20 bg-transparent text-forest hover:border-gold hover:bg-gold/10':
        variant === 'outline',
      'text-forest hover:bg-forest/5': variant === 'ghost',
      'bg-gold text-forest shadow-soft hover:-translate-y-0.5 hover:bg-[#D7BA7D]':
        variant === 'gold',
      'px-3 py-2 text-sm': size === 'sm',
      'px-5 py-3 text-sm': size === 'md',
      'px-6 py-4 text-base': size === 'lg',
      'w-full': full,
    },
    className,
  );
