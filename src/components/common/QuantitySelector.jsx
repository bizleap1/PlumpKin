import { Minus, Plus } from 'lucide-react';

export default function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 20,
  size = 'md',
}) {
  const decrement = () => onChange(Math.max(min, value - 1));
  const increment = () => onChange(Math.min(max, value + 1));

  const btnPadding = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  const textWidth = size === 'sm' ? 'w-8 text-sm' : 'w-10 text-base';

  return (
    <div
      className="inline-flex items-center rounded-btn border border-warm-cocoa/20 bg-white"
      role="group"
      aria-label="Quantity selector"
    >
      <button
        type="button"
        onClick={decrement}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={`${btnPadding} inline-flex items-center justify-center text-warm-cocoa hover:bg-oat-tint transition-colors disabled:opacity-40`}
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <span
        className={`${textWidth} text-center font-sans font-bold text-warm-cocoa select-none`}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={increment}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={`${btnPadding} inline-flex items-center justify-center text-warm-cocoa hover:bg-oat-tint transition-colors disabled:opacity-40`}
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
