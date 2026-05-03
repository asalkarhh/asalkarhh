import clsx from 'clsx';
import { motion } from 'framer-motion';

type OrganicBlobProps = {
  className?: string;
  variant?: 'gold' | 'cream' | 'wood' | 'leaf';
};

const variants = {
  gold: 'bg-gold/28',
  cream: 'bg-cream/18',
  wood: 'bg-wood/20',
  leaf: 'bg-leaf/20',
};

export function OrganicBlob({ className, variant = 'gold' }: OrganicBlobProps) {
  return (
    <motion.div
      aria-hidden
      animate={{
        borderRadius: [
          '54% 46% 62% 38% / 42% 58% 42% 58%',
          '42% 58% 46% 54% / 56% 40% 60% 44%',
          '54% 46% 62% 38% / 42% 58% 42% 58%',
        ],
        rotate: [0, 3, 0],
      }}
      className={clsx(
        'pointer-events-none absolute blur-[1px]',
        variants[variant],
        className,
      )}
      transition={{ duration: 12, ease: 'easeInOut', repeat: Infinity }}
    />
  );
}
