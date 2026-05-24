import { forwardRef } from 'react'
import { cn } from '@/lib/utils'
import { getStatusColor, getStatusLabel } from '@/lib/utils'

const Badge = forwardRef(({
  className,
  variant = 'default',
  children,
  status,
  pulse = false,
  dot = false,
  ...props
}, ref) => {
  const statusClasses = status ? getStatusColor(status) : ''

  const variants = {
    default: 'bg-surface-container-high text-on-surface border-white/10',
    primary: 'bg-primary/10 text-primary border-primary/20',
    success: 'bg-green-500/10 text-green-400 border-green-500/20',
    warning: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    danger: 'bg-red-500/10 text-red-400 border-red-500/20',
    premium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  }

  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-colors',
        statusClasses || variants[variant] || variants.default,
        pulse && 'pulse-orange',
        className
      )}
      {...props}
    >
      {dot && (
        <span className={cn(
          'w-1.5 h-1.5 rounded-full',
          status ? `bg-[${getStatusColor(status).match(/text-(\S+)/)?.[1] || 'current'}]` : 'bg-current'
        )} />
      )}
      {children || (status && getStatusLabel(status))}
    </span>
  )
})

Badge.displayName = 'Badge'

export default Badge
