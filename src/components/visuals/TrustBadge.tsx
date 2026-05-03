import type { LucideIcon } from 'lucide-react';
import clsx from 'clsx';

type TrustBadgeProps = {
  icon: LucideIcon;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
  className?: string;
};

export function TrustBadge({
  icon: Icon,
  title,
  description,
  tone = 'light',
  className,
}: TrustBadgeProps) {
  return (
    <div
      className={clsx(
        'flex items-center gap-3 rounded-3xl border p-4 shadow-soft',
        tone === 'dark'
          ? 'border-cream/12 bg-cream/10 text-cream backdrop-blur'
          : 'border-forest/10 bg-white text-forest',
        className,
      )}
    >
      <span
        className={clsx(
          'grid h-12 w-12 shrink-0 place-items-center rounded-2xl',
          tone === 'dark' ? 'bg-gold text-forest' : 'bg-forest text-gold',
        )}
      >
        <Icon size={21} />
      </span>
      <span>
        <span className="block font-extrabold">{title}</span>
        {description ? (
          <span
            className={clsx(
              'mt-0.5 block text-xs font-semibold',
              tone === 'dark' ? 'text-cream/68' : 'text-forest/56',
            )}
          >
            {description}
          </span>
        ) : null}
      </span>
    </div>
  );
}
