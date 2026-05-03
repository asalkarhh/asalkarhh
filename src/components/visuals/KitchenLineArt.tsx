import clsx from 'clsx';

type KitchenLineArtProps = {
  className?: string;
};

export function KitchenLineArt({ className }: KitchenLineArtProps) {
  return (
    <svg
      aria-hidden
      className={clsx('h-full w-full', className)}
      fill="none"
      viewBox="0 0 420 300"
    >
      <path
        d="M64 218h292M96 218V97c0-18 14-32 32-32h166c18 0 32 14 32 32v121M135 218v-76h153v76"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="8"
      />
      <path
        d="M140 107h139M140 136h78M152 190h100"
        stroke="currentColor"
        strokeLinecap="round"
        strokeOpacity="0.42"
        strokeWidth="6"
      />
      <path
        d="M103 233c53 18 156 20 222 0"
        stroke="currentColor"
        strokeLinecap="round"
        strokeOpacity="0.36"
        strokeWidth="7"
      />
      <path
        d="M292 83c16-20 44-25 66-12M74 83c-11-14-28-17-42-8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeOpacity="0.4"
        strokeWidth="7"
      />
      <circle cx="121" cy="187" r="8" fill="currentColor" opacity="0.48" />
      <circle cx="286" cy="187" r="8" fill="currentColor" opacity="0.48" />
    </svg>
  );
}
