import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const variants = {
  default: 'bg-primary text-on-primary hover:bg-primary/90 neumorphic-button',
  secondary: 'bg-surface-container-high text-on-surface hover:bg-surface-container-higher border border-white/10',
  outline: 'border border-white/20 text-on-surface hover:bg-white/5',
  ghost: 'text-on-surface-variant hover:text-on-surface hover:bg-white/5',
  danger: 'bg-error-container text-on-error-container hover:bg-error-container/90',
}

const sizes = {
  sm: 'px-3 py-1.5 text-label-sm',
  md: 'px-4 py-2 text-body-md',
  lg: 'px-6 py-3 text-body-lg',
  icon: 'p-2',
}

const Button = forwardRef(({ className, variant = 'default', size = 'md', children, disabled, ...props }, ref) => {
  return (
    <button
      ref={ref}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
})

Button.displayName = 'Button'

export default Button
