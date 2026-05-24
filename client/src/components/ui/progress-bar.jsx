import { cn } from '@/lib/utils'

export default function ProgressBar({ value = 0, max = 100, color = 'bg-primary', size = 'md', className, animated = true }) {
  const percent = Math.min((value / max) * 100, 100)
  const heights = { sm: 'h-1', md: 'h-2', lg: 'h-3' }

  return (
    <div className={cn('w-full bg-white/5 rounded-full overflow-hidden', heights[size], className)}>
      <div
        className={cn('h-full rounded-full', color, animated && 'transition-all duration-500')}
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}
