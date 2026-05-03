import clsx from 'clsx';

type SeedPatternBackgroundProps = {
  className?: string;
};

export function SeedPatternBackground({ className }: SeedPatternBackgroundProps) {
  return (
    <div
      aria-hidden
      className={clsx(
        'pointer-events-none absolute inset-0 opacity-[0.18]',
        className,
      )}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg width='84' height='84' viewBox='0 0 84 84' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23C8A96B' stroke-opacity='.7' stroke-width='1.4'%3E%3Cellipse cx='18' cy='18' rx='4' ry='8' transform='rotate(-28 18 18)'/%3E%3Cellipse cx='60' cy='28' rx='4' ry='8' transform='rotate(32 60 28)'/%3E%3Cellipse cx='34' cy='62' rx='4' ry='8' transform='rotate(-12 34 62)'/%3E%3Cpath d='M12 50c12-6 22-6 30 0M52 62c7-8 14-11 22-9' stroke-linecap='round'/%3E%3C/g%3E%3C/svg%3E\")",
        backgroundSize: '84px 84px',
      }}
    />
  );
}
