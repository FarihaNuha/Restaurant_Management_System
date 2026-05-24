import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const opacityMap = {
  light: 'rgba(20,20,20,0.4)',
  default: 'rgba(20,20,20,0.6)',
  heavy: 'rgba(20,20,20,0.7)',
  solid: 'rgba(19,19,19,0.95)',
}

const GlassPanel = forwardRef(({
  className,
  children,
  opacity = 'default',
  blur = '24px',
  as: Component = 'div',
  animated = false,
  ...props
}, ref) => {
  const Tag = animated ? motion.create(Component) : Component
  const motionProps = animated ? {
    initial: { opacity: 0, y: 10 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-50px' },
    transition: { duration: 0.4, ease: 'easeOut' },
  } : {}

  return (
    <Tag
      ref={ref}
      className={cn(
        'border-t border-l border-white/10',
        'rounded-xl',
        className
      )}
      style={{
        background: opacityMap[opacity] || opacity,
        backdropFilter: `blur(${blur})`,
        WebkitBackdropFilter: `blur(${blur})`,
      }}
      {...motionProps}
      {...props}
    >
      {children}
    </Tag>
  )
})

GlassPanel.displayName = 'GlassPanel'

export default GlassPanel
