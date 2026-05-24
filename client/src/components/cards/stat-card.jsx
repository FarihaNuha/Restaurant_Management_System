import { motion } from 'framer-motion'
import GlassCard from './glass-card'
import { cn } from '@/lib/utils'

export default function StatCard({
  label,
  value,
  icon,
  trend,
  trendDirection = 'up',
  color = 'primary',
  format,
}) {
  const trendColors = {
    up: 'text-green-400',
    down: 'text-red-400',
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
    >
      <GlassCard padding="medium">
        <div className="flex items-start justify-between mb-2">
          <span className="text-label-sm text-on-surface-variant uppercase tracking-widest font-medium">
            {label}
          </span>
          {icon && (
            <span className={cn(
              'material-symbols-outlined text-xl',
              color === 'primary' && 'text-primary',
              color === 'success' && 'text-green-400',
              color === 'warning' && 'text-yellow-400',
              color === 'danger' && 'text-red-400',
            )}>
              {icon}
            </span>
          )}
        </div>
        <div className="flex items-end gap-3">
          <span className="font-headline text-headline-lg md:text-[32px] text-on-surface tracking-tighter leading-none">
            {format ? format(value) : value ?? '—'}
          </span>
          {trend && (
            <span className={cn(
              'text-label-sm font-bold',
              trendColors[trendDirection]
            )}>
              {trend}
            </span>
          )}
        </div>
      </GlassCard>
    </motion.div>
  )
}

export function StatCardsGrid({ stats, columns = 4 }) {
  const colClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  }

  return (
    <motion.div
      className={cn('grid gap-gutter', colClasses[columns] || colClasses[4])}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } }
      }}
    >
      {stats.map((stat, i) => (
        <StatCard key={i} {...stat} />
      ))}
    </motion.div>
  )
}
