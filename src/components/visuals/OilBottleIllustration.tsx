import clsx from 'clsx';
import { motion } from 'framer-motion';

const bottleThemes: Record<
  string,
  { oil: string; accent: string; glow: string; cap: string }
> = {
  'groundnut-oil': {
    oil: '#D89439',
    accent: '#8C542C',
    glow: '#E8BD74',
    cap: '#6B4F3A',
  },
  'sunflower-oil': {
    oil: '#E8B94F',
    accent: '#9A7427',
    glow: '#F2CF76',
    cap: '#6B4F3A',
  },
  'safflower-oil': {
    oil: '#CF7A50',
    accent: '#8E4A38',
    glow: '#E6A071',
    cap: '#6B4F3A',
  },
  'coconut-oil': {
    oil: '#F5E9D7',
    accent: '#8D765B',
    glow: '#FFFFFF',
    cap: '#6B4F3A',
  },
  'til-oil': {
    oil: '#B96F37',
    accent: '#71442A',
    glow: '#D99959',
    cap: '#4D3323',
  },
};

type OilBottleIllustrationProps = {
  name?: string;
  marathiName?: string;
  slug?: string;
  className?: string;
  size?: 'mini' | 'card' | 'hero';
  animate?: boolean;
};

const sizeClass = {
  mini: 'w-20',
  card: 'w-36 sm:w-40',
  hero: 'w-64 sm:w-80 lg:w-[23rem]',
};

export function OilBottleIllustration({
  name = 'Cold Pressed Oil',
  marathiName,
  slug = 'groundnut-oil',
  className,
  size = 'card',
  animate = true,
}: OilBottleIllustrationProps) {
  const theme = bottleThemes[slug] ?? bottleThemes['groundnut-oil'];
  const labelName = name.replace(' Oil', '');

  return (
    <motion.div
      aria-label={`${name} premium glass food oil bottle illustration`}
      animate={animate ? { y: [0, -8, 0] } : undefined}
      className={clsx('relative isolate mx-auto aspect-[0.52]', sizeClass[size], className)}
      role="img"
      transition={animate ? { duration: 6, repeat: Infinity, ease: 'easeInOut' } : undefined}
    >
      <div className="absolute bottom-0 left-1/2 h-6 w-3/4 -translate-x-1/2 rounded-full bg-forest/25 blur-xl" />
      <svg
        className="relative z-10 h-full w-full overflow-visible drop-shadow-[0_28px_38px_rgba(31,58,46,0.24)]"
        viewBox="0 0 220 420"
      >
        <defs>
          <linearGradient id={`glass-${slug}`} x1="34" x2="176" y1="24" y2="392">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.7" />
            <stop offset="0.28" stopColor="#F5E9D7" stopOpacity="0.22" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.42" />
          </linearGradient>
          <linearGradient id={`oil-${slug}`} x1="55" x2="165" y1="168" y2="382">
            <stop offset="0" stopColor={theme.glow} />
            <stop offset="0.48" stopColor={theme.oil} />
            <stop offset="1" stopColor={theme.accent} />
          </linearGradient>
          <linearGradient id={`shine-${slug}`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M85 74V35h50v39c0 20 10 35 24 49 20 20 31 48 31 83v134c0 36-22 58-58 58H88c-36 0-58-22-58-58V206c0-35 11-63 31-83 14-14 24-29 24-49Z"
          fill={`url(#glass-${slug})`}
          stroke="#F5E9D7"
          strokeOpacity="0.82"
          strokeWidth="5"
        />
        <path
          d="M52 202c0-34 24-58 58-58s58 24 58 58v141c0 20-13 33-33 33H85c-20 0-33-13-33-33V202Z"
          fill={`url(#oil-${slug})`}
          opacity="0.92"
        />
        <path
          d="M88 26h44c10 0 18 8 18 18v18H70V44c0-10 8-18 18-18Z"
          fill={theme.cap}
        />
        <path
          d="M81 64h58v24H81z"
          fill="#F5E9D7"
          opacity="0.45"
        />
        <path
          d="M57 187c0-32 18-57 43-65"
          fill="none"
          stroke={`url(#shine-${slug})`}
          strokeLinecap="round"
          strokeWidth="13"
        />
        <path
          d="M69 208v118"
          fill="none"
          stroke="#FFFFFF"
          strokeLinecap="round"
          strokeOpacity="0.45"
          strokeWidth="13"
        />
        <rect
          x="55"
          y="214"
          width="110"
          height="104"
          rx="18"
          fill="#F5E9D7"
          stroke="#1F3A2E"
          strokeOpacity="0.12"
          strokeWidth="2"
        />
        <text
          fill="#1F3A2E"
          fontFamily="Playfair Display, serif"
          fontSize="24"
          fontWeight="800"
          textAnchor="middle"
          x="110"
          y="249"
        >
          Asalkar
        </text>
        <path d="M80 260h60" stroke={theme.accent} strokeLinecap="round" strokeWidth="3" />
        <text
          fill="#1F3A2E"
          fontFamily="Inter, sans-serif"
          fontSize="13"
          fontWeight="800"
          letterSpacing="1"
          textAnchor="middle"
          x="110"
          y="282"
        >
          COLD PRESSED
        </text>
        <text
          fill="#6B4F3A"
          fontFamily="Mukta, sans-serif"
          fontSize="14"
          fontWeight="700"
          textAnchor="middle"
          x="110"
          y="302"
        >
          {marathiName || labelName}
        </text>
        <path
          d="M76 338c21 12 47 12 68 0"
          fill="none"
          stroke="#F5E9D7"
          strokeLinecap="round"
          strokeOpacity="0.42"
          strokeWidth="5"
        />
      </svg>
    </motion.div>
  );
}
