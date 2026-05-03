import { Droplets, Leaf, Wheat } from 'lucide-react';
import clsx from 'clsx';

type ProductMarkProps = {
  slug?: string;
  className?: string;
};

export function ProductMark({ slug = 'groundnut-oil', className }: ProductMarkProps) {
  if (slug === 'coconut-oil') {
    return (
      <div className={clsx('relative h-16 w-16', className)} aria-hidden>
        <span className="absolute left-2 top-5 h-9 w-9 rounded-full border-[7px] border-wood bg-cream" />
        <span className="absolute right-1 top-2 h-10 w-10 rounded-full border-[7px] border-wood bg-cream" />
        <Droplets className="absolute bottom-0 left-6 text-gold" size={19} />
      </div>
    );
  }

  if (slug === 'sunflower-oil' || slug === 'safflower-oil') {
    return (
      <div className={clsx('relative grid h-16 w-16 place-items-center', className)} aria-hidden>
        {Array.from({ length: 10 }).map((_, index) => (
          <span
            className="absolute h-6 w-3 rounded-full bg-gold/70"
            key={index}
            style={{
              transform: `rotate(${index * 36}deg) translateY(-22px)`,
              backgroundColor: slug === 'safflower-oil' ? '#CF7A50' : '#C8A96B',
            }}
          />
        ))}
        <span className="relative h-7 w-7 rounded-full bg-wood" />
      </div>
    );
  }

  return (
    <div className={clsx('relative h-16 w-16', className)} aria-hidden>
      {Array.from({ length: 7 }).map((_, index) => (
        <span
          className="absolute h-8 w-4 rounded-full border border-wood/20 bg-gold/60"
          key={index}
          style={{
            left: `${8 + (index % 4) * 12}px`,
            top: `${8 + Math.floor(index / 4) * 20}px`,
            transform: `rotate(${index % 2 === 0 ? -28 : 24}deg)`,
          }}
        />
      ))}
      {slug === 'til-oil' ? (
        <Wheat className="absolute bottom-0 right-0 text-wood" size={20} />
      ) : (
        <Leaf className="absolute bottom-0 right-0 text-wood" size={20} />
      )}
    </div>
  );
}
