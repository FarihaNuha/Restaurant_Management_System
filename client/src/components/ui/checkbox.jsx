import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const Checkbox = forwardRef(({ className, label, ...props }, ref) => {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <input
        type="checkbox"
        ref={ref}
        className={cn(
          'w-5 h-5 rounded border border-white/10 bg-surface-container-highest text-primary',
          'focus:ring-primary focus:ring-offset-surface',
          'custom-checkbox appearance-none cursor-pointer transition-all',
          'checked:bg-primary checked:border-primary',
          'flex items-center justify-center',
          className
        )}
        {...props}
      />
      {label && (
        <span className="text-body-md text-on-surface group-hover:text-primary transition-colors">
          {label}
        </span>
      )}
    </label>
  )
})

Checkbox.displayName = 'Checkbox'

export default Checkbox
