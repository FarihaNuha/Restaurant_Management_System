import { forwardRef } from 'react'
import GlassPanel from '@/components/ui/glass-panel'
import NeumorphicBox from '@/components/ui/neumorphic'
import { cn } from '@/lib/utils'

const GlassCard = forwardRef(({
  className,
  children,
  padding = 'panel',
  neumorphic = true,
  hover = false,
  onClick,
  ...props
}, ref) => {
  const paddings = {
    panel: 'p-panel-padding',
    large: 'p-8',
    medium: 'p-6',
    small: 'p-4',
    none: 'p-0',
  }

  const content = (
    <div ref={ref} className={cn(paddings[padding] || paddings.panel, className)} {...props}>
      {children}
    </div>
  )

  if (neumorphic) {
    return (
      <NeumorphicBox variant="lift" className="rounded-xl" hoverEffect={hover}>
        <GlassPanel className={cn('rounded-xl overflow-hidden', hover && 'cursor-pointer')} onClick={onClick}>
          {content}
        </GlassPanel>
      </NeumorphicBox>
    )
  }

  return (
    <GlassPanel className={cn('rounded-xl', hover && 'cursor-pointer')} onClick={onClick}>
      {content}
    </GlassPanel>
  )
})

GlassCard.displayName = 'GlassCard'

export default GlassCard

export function GlassCardHeader({ className, children, action }) {
  return (
    <div className={cn('flex items-center justify-between mb-6', className)}>
      <div className="flex-1">{children}</div>
      {action && <div className="ml-4">{action}</div>}
    </div>
  )
}

export function GlassCardTitle({ className, as: Tag = 'h3', children, ...props }) {
  return (
    <Tag className={cn('font-headline text-headline-md text-on-surface font-bold tracking-tight', className)} {...props}>
      {children}
    </Tag>
  )
}

export function GlassCardContent({ className, children, ...props }) {
  return <div className={cn('', className)} {...props}>{children}</div>
}
