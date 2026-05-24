import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const inputStyles = {
  default: 'bg-surface-container-low border border-white/10 focus:ring-2 focus:ring-primary/50 focus:border-primary/30',
  inset: 'bg-surface-container-lowest border-none focus:ring-1 focus:ring-primary inset-well shadow-[inset_2px_2px_8px_rgba(0,0,0,0.6)_inset_-1px_-1px_4px_rgba(255,255,255,0.05)]',
  search: 'bg-surface-container-low border-none rounded-full focus:ring-2 focus:ring-primary/50 shadow-[inset_4px_4px_8px_rgba(0,0,0,0.5)_inset_-4px_-4px_8px_rgba(255,255,255,0.02)]',
  pill: 'bg-surface-container-low border border-white/10 rounded-full focus:ring-2 focus:ring-primary/50',
  transparent: 'bg-transparent border-none focus:ring-0',
}

const Input = forwardRef(({ className, type = 'text', variant = 'default', icon, error, ...props }, ref) => {
  return (
    <div className="relative w-full">
      {icon && (
        <span className={cn(
          'material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg pointer-events-none',
          type === 'search' && 'text-on-surface-variant'
        )}>
          {icon}
        </span>
      )}
      <input
        type={type}
        ref={ref}
        className={cn(
          'w-full px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/50 transition-all outline-none rounded-lg',
          icon && 'pl-12',
          inputStyles[variant] || inputStyles.default,
          error && 'border-error/50 focus:ring-error/30',
          className
        )}
        {...props}
      />
    </div>
  )
})

Input.displayName = 'Input'

export default Input
