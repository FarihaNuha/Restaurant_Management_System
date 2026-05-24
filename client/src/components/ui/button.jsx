import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const variantStyles = {
  primary: 'bg-primary text-on-primary font-bold hover:shadow-[0_0_20px_rgba(255,183,125,0.4)] active:scale-95',
  secondary: 'bg-surface-container-high text-on-surface border border-white/10 hover:bg-surface-container-higher',
  ghost: 'text-on-surface-variant hover:text-on-surface hover:bg-white/5',
  outline: 'border border-white/20 text-on-surface hover:bg-white/5',
  danger: 'bg-error-container/20 text-error border border-error/30 hover:bg-error-container/30',
  glass: 'glass-panel text-on-surface border border-white/10 hover:bg-white/5',
  neumorphic: 'bg-primary text-on-primary-container font-bold shadow-[-4px_-4px_12px_rgba(255,183,125,0.05)_4px_4px_12px_rgba(0,0,0,0.5)] active:shadow-[inset_5px_5px_10px_rgba(0,0,0,0.5)_inset_-5px_-5px_10px_rgba(255,255,255,0.02)] active:scale-[0.98] hover:translate-y-[-2px]',
  'neumorphic-alt': 'bg-surface-container-high text-on-surface font-bold shadow-[-4px_-4px_12px_rgba(255,183,125,0.05)_4px_4px_12px_rgba(0,0,0,0.5)] active:shadow-[inset_5px_5px_10px_rgba(0,0,0,0.5)_inset_-5px_-5px_10px_rgba(255,255,255,0.02)] active:scale-[0.98] transition-all',
  'pill-active': 'bg-primary text-on-primary font-bold shadow-lg shadow-primary/20',
  'pill-inactive': 'glass-panel border border-white/10 text-on-surface-variant hover:border-primary/50',
}

const sizeStyles = {
  xs: 'px-2 py-1 text-[10px] uppercase tracking-wider',
  sm: 'px-3 py-1.5 text-label-sm',
  md: 'px-4 py-2 text-body-md',
  lg: 'px-6 py-3 text-body-lg',
  xl: 'px-10 py-4 text-headline-md',
  icon: 'p-2',
  'icon-lg': 'w-10 h-10',
  fab: 'w-16 h-16',
}

const Button = forwardRef(({
  className,
  variant = 'primary',
  size = 'md',
  children,
  icon,
  iconOnly,
  animated = false,
  disabled,
  ...props
}, ref) => {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:pointer-events-none',
    variantStyles[variant] || variantStyles.primary,
    sizeStyles[size],
    iconOnly && 'p-0',
    className
  )

  if (animated) {
    return (
      <motion.button
        ref={ref}
        className={classes}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        disabled={disabled}
        {...props}
      >
        {icon && !children ? (
          <span className="material-symbols-outlined text-xl">{icon}</span>
        ) : (
          <>
            {icon && <span className="material-symbols-outlined text-lg">{icon}</span>}
            {children}
          </>
        )}
      </motion.button>
    )
  }

  return (
    <button
      ref={ref}
      className={classes}
      disabled={disabled}
      {...props}
    >
      {icon && !children ? (
        <span className="material-symbols-outlined text-xl">{icon}</span>
      ) : (
        <>
          {icon && <span className="material-symbols-outlined text-lg">{icon}</span>}
          {children}
        </>
      )}
    </button>
  )
})

Button.displayName = 'Button'

export default Button
