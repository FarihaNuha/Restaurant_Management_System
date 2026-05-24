import { cn } from '@/lib/utils'

export default function LoadingState({ className, rows = 3 }) {
  return (
    <div className={cn('space-y-4', className)}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="animate-shimmer bg-white/5 rounded-lg" style={{
          height: `${60 + Math.random() * 40}px`,
        }} />
      ))}
    </div>
  )
}

export function TableSkeleton({ rows = 5, cols = 4 }) {
  return (
    <div className="space-y-3">
      <div className="flex gap-8 py-5 px-8">
        {Array.from({ length: cols }).map((_, i) => (
          <div key={i} className="h-3 bg-white/5 rounded animate-shimmer flex-1" />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-8 py-4 px-8">
          {Array.from({ length: cols }).map((_, j) => (
            <div key={j} className={cn(
              'h-4 bg-white/5 rounded animate-shimmer',
              j === 0 ? 'w-1/3' : 'flex-1'
            )} />
          ))}
        </div>
      ))}
    </div>
  )
}

export function CardSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="glass-panel rounded-xl p-panel-padding">
          <div className="space-y-4">
            <div className="h-4 bg-white/5 rounded w-1/2 animate-shimmer" />
            <div className="h-8 bg-white/5 rounded w-3/4 animate-shimmer" />
            <div className="h-3 bg-white/5 rounded w-full animate-shimmer" />
            <div className="h-3 bg-white/5 rounded w-2/3 animate-shimmer" />
          </div>
        </div>
      ))}
    </div>
  )
}
