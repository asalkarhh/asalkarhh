import clsx from 'clsx';
import { motion } from 'framer-motion';

type OilDropAnimationProps = {
  className?: string;
  count?: number;
};

export function OilDropAnimation({ className, count = 5 }: OilDropAnimationProps) {
  return (
    <div className={clsx('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden>
      {Array.from({ length: count }).map((_, index) => (
        <motion.span
          animate={{ y: [0, 18, 0], opacity: [0.32, 0.8, 0.32] }}
          className="absolute block rounded-full bg-gold/70 shadow-[0_0_20px_rgba(200,169,107,0.5)]"
          key={index}
          style={{
            height: 12 + index * 3,
            left: `${12 + index * 18}%`,
            top: `${18 + (index % 3) * 21}%`,
            width: 8 + index * 2,
            borderRadius: '60% 60% 70% 70%',
            transform: 'rotate(16deg)',
          }}
          transition={{
            delay: index * 0.32,
            duration: 4.2 + index * 0.35,
            ease: 'easeInOut',
            repeat: Infinity,
          }}
        />
      ))}
    </div>
  );
}
