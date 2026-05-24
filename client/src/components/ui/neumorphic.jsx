import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const variants = {
  lift: 'shadow-[-5px_-5px_15px_rgba(255,183,125,0.05)_10px_10px_20px_rgba(0,0,0,0.5)]',
  inset: 'shadow-[inset_4px_4px_8px_rgba(0,0,0,0.5)_inset_-4px_-4px_8px_rgba(255,255,255,0.02)]',
  button: 'shadow-[-4px_-4px_12px_rgba(255,183,125,0.05)_4px_4px_12px_rgba(0,0,0,0.5)]',
  well: 'shadow-[inset_2px_2px_8px_rgba(0,0,0,0.6)_inset_-1px_-1px_4px_rgba(255,255,255,0.05)]',
  flat: '',
}

const NeumorphicBox = forwardRef(({
  className,
  children,
  variant = 'lift',
  as: Component = 'div',
  animated = false,
  hoverEffect = false,
  ...props
}, ref) => {
  const baseClasses = cn(
    variant === 'lift' && 'shadow-[-5px_-5px_15px_rgba(255,183,125,0.05),_10px_10px_20px_rgba(0,0,0,0.5)]',
    variant === 'inset' && 'shadow-[inset_4px_4px_8px_rgba(0,0,0,0.5),_inset_-4px_-4px_8px_rgba(255,255,255,0.02)]',
    variant === 'button' && 'shadow-[-4px_-4px_12px_rgba(255,183,125,0.05),_4px_4px_12px_rgba(0,0,0,0.5)]',
    variant === 'well' && 'shadow-[inset_2px_2px_8px_rgba(0,0,0,0.6),_inset_-1px_-1px_4px_rgba(255,255,255,0.05)]',
    className
  )

  if (animated || hoverEffect) {
    const MotionTag = motion.create(Component)
    return (
      <MotionTag
        ref={ref}
        className={baseClasses}
        whileHover={hoverEffect ? {
          boxShadow: '-5px -5px 20px rgba(255,183,125,0.08), 10px 10px 25px rgba(0,0,0,0.6)',
          transition: { duration: 0.3 },
        } : undefined}
        whileTap={hoverEffect ? { scale: 0.99 } : undefined}
        initial={animated ? { opacity: 0, y: 10 } : undefined}
        whileInView={animated ? { opacity: 1, y: 0 } : undefined}
        viewport={animated ? { once: true } : undefined}
        transition={animated ? { duration: 0.4 } : undefined}
        {...props}
      >
        {children}
      </MotionTag>
    )
  }

  return (
    <Component ref={ref} className={baseClasses} {...props}>
      {children}
    </Component>
  )
})

NeumorphicBox.displayName = 'NeumorphicBox'

export default NeumorphicBox
