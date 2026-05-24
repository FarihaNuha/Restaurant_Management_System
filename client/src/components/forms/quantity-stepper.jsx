import { cn } from '@/lib/utils'

export default function QuantityStepper({ value = 0, min = 0, max = 99, onChange, className }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <button
        onClick={() => onChange?.(Math.max(min, value - 1))}
        disabled={value <= min}
        className="w-8 h-8 rounded-lg bg-surface-container-highest flex items-center justify-center shadow-[-2px_-2px_6px_rgba(255,183,125,0.03)_2px_2px_6px_rgba(0,0,0,0.5)] hover:bg-surface-container-high transition-colors disabled:opacity-30"
      >
        <span className="material-symbols-outlined text-sm">remove</span>
      </button>
      <span className="w-8 text-center font-bold text-on-surface">{value}</span>
      <button
        onClick={() => onChange?.(Math.min(max, value + 1))}
        disabled={value >= max}
        className="w-8 h-8 rounded-lg bg-surface-container-highest flex items-center justify-center shadow-[-2px_-2px_6px_rgba(255,183,125,0.03)_2px_2px_6px_rgba(0,0,0,0.5)] hover:bg-surface-container-high transition-colors disabled:opacity-30"
      >
        <span className="material-symbols-outlined text-sm">add</span>
      </button>
    </div>
  )
}
