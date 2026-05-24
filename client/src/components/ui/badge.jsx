import { cn } from '@/lib/utils'

export default function Badge({ className, variant = 'default', children, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm font-medium border',
        variant === 'default' && 'bg-surface-container-high text-on-surface border-white/10',
        variant === 'primary' && 'bg-primary/10 text-primary border-primary/20',
        variant === 'success' && 'bg-green-500/10 text-green-400 border-green-500/20',
        variant === 'warning' && 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
        variant === 'danger' && 'bg-red-500/10 text-red-400 border-red-500/20',
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
