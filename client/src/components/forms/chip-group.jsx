import { cn } from '@/lib/utils'

export default function ChipGroup({ options = [], value, onChange, className }) {
  return (
    <div className={cn('flex gap-2 overflow-x-auto', className)}>
      {options.map((option) => {
        const isActive = value === option.value
        return (
          <button
            key={option.value}
            onClick={() => onChange?.(option.value)}
            className={cn(
              'px-6 py-2.5 rounded-full text-label-sm font-bold whitespace-nowrap transition-all',
              isActive
                ? 'bg-primary text-on-primary shadow-lg shadow-primary/20'
                : 'glass-panel border border-white/10 text-on-surface-variant hover:border-primary/50'
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
