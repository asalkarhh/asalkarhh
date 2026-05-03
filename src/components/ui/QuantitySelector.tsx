import { Minus, Plus } from 'lucide-react';

type QuantitySelectorProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
};

export function QuantitySelector({
  value,
  onChange,
  min = 1,
}: QuantitySelectorProps) {
  return (
    <div className="inline-grid grid-cols-[40px_48px_40px] overflow-hidden rounded-md border border-forest/15 bg-white">
      <button
        aria-label="Decrease quantity"
        className="focus-ring grid h-10 place-items-center text-forest transition hover:bg-beige"
        onClick={() => onChange(Math.max(min, value - 1))}
        type="button"
      >
        <Minus size={16} />
      </button>
      <span className="grid h-10 place-items-center border-x border-forest/10 text-sm font-bold text-forest">
        {value}
      </span>
      <button
        aria-label="Increase quantity"
        className="focus-ring grid h-10 place-items-center text-forest transition hover:bg-beige"
        onClick={() => onChange(value + 1)}
        type="button"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
