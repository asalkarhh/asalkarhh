import clsx from 'clsx';
import { motion } from 'framer-motion';

type OilBowlIllustrationProps = {
  className?: string;
};

export function OilBowlIllustration({ className }: OilBowlIllustrationProps) {
  return (
    <motion.svg
      aria-hidden
      animate={{ y: [0, -5, 0] }}
      className={clsx('h-full w-full', className)}
      fill="none"
      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      viewBox="0 0 260 180"
    >
      <ellipse cx="130" cy="126" fill="#1F3A2E" opacity="0.18" rx="92" ry="18" />
      <path
        d="M45 84h170c-5 43-38 70-85 70S50 127 45 84Z"
        fill="#F5E9D7"
        stroke="#1F3A2E"
        strokeOpacity="0.22"
        strokeWidth="4"
      />
      <ellipse
        cx="130"
        cy="84"
        fill="#C8A96B"
        rx="86"
        ry="30"
        stroke="#6B4F3A"
        strokeOpacity="0.2"
        strokeWidth="4"
      />
      <path
        d="M75 80c26-13 82-13 110 0"
        stroke="#F5E9D7"
        strokeLinecap="round"
        strokeOpacity="0.5"
        strokeWidth="7"
      />
      <path
        d="M113 32c22 15 29 32 20 51"
        stroke="#C8A96B"
        strokeLinecap="round"
        strokeWidth="9"
      />
      <path
        d="M112 19c16 2 29 7 38 16"
        stroke="#6B4F3A"
        strokeLinecap="round"
        strokeWidth="9"
      />
    </motion.svg>
  );
}
