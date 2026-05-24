import { cn } from '@/lib/utils'

const levels = [
  'bg-surface-container-highest',
  'bg-primary/20',
  'bg-primary/40',
  'bg-primary/60',
  'bg-primary/80',
  'bg-primary',
]

export default function Heatmap({ days = 7, slots = 5, data, className }) {
  const cells = data || Array.from({ length: days * slots }, () =>
    Math.floor(Math.random() * levels.length)
  )

  return (
    <div className={cn('space-y-2', className)}>
      <div className="grid grid-cols-7 gap-2">
        {cells.map((level, i) => (
          <div
            key={i}
            className={cn(
              'aspect-square rounded-sm transition-all hover:ring-2 ring-white/20 cursor-help',
              levels[level] || levels[0]
            )}
            title={`Occupancy: ${Math.round((level / levels.length) * 100)}%`}
          />
        ))}
      </div>
      <div className="flex justify-between items-center text-label-sm text-on-surface-variant pt-2">
        <span>Low</span>
        <div className="flex gap-1">
          <div className="w-3 h-3 bg-surface-container-highest rounded-sm" />
          <div className="w-3 h-3 bg-primary/40 rounded-sm" />
          <div className="w-3 h-3 bg-primary rounded-sm" />
        </div>
        <span>High</span>
      </div>
    </div>
  )
}
