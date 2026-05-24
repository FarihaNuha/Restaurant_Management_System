import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const Toggle = forwardRef(({ className, label, ...props }, ref) => {
  return (
    <label className="inline-flex items-center gap-3 cursor-pointer">
      <div className="relative">
        <input
          type="checkbox"
          ref={ref}
          className="sr-only peer"
          {...props}
        />
        <div className={cn(
          'w-11 h-6 bg-surface-container-highest rounded-full peer-checked:bg-primary',
          'after:content-[""] after:absolute after:top-[2px] after:left-[2px]',
          'after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5',
          'after:transition-all peer-checked:after:translate-x-full peer-checked:after:border-white',
          'transition-all',
          className
        )} />
      </div>
      {label && (
        <span className="text-body-md text-on-surface">{label}</span>
      )}
    </label>
  )
})

Toggle.displayName = 'Toggle'

export default Toggle
