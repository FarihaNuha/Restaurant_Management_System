import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const Input = forwardRef(({ className, type = 'text', error, ...props }, ref) => {
  return (
    <input
      type={type}
      ref={ref}
      className={cn(
        'w-full bg-surface-container-low border border-white/10 rounded-lg px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/30 transition-all neumorphic-inset',
        error && 'border-error/50 focus:ring-error/30',
        className
      )}
      {...props}
    />
  )
})

Input.displayName = 'Input'

export default Input
