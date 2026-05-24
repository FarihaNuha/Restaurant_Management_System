import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const Select = forwardRef(({ className, children, icon, error, ...props }, ref) => {
  return (
    <div className="relative w-full">
      {icon && (
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg pointer-events-none">
          {icon}
        </span>
      )}
      <select
        ref={ref}
        className={cn(
          'w-full bg-surface-container-low border border-white/10 rounded-lg py-2.5 pr-10 text-body-md text-on-surface appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/30 transition-all',
          icon && 'pl-10',
          error && 'border-error/50',
          className
        )}
        {...props}
      >
        {children}
      </select>
      <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg pointer-events-none">
        expand_more
      </span>
    </div>
  )
})

Select.displayName = 'Select'

export default Select
