import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const sizes = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16',
  '2xl': 'w-20 h-20',
}

const Avatar = forwardRef(({
  className,
  src,
  alt,
  name,
  size = 'md',
  status,
  statusColor,
  border = false,
  bordered = false,
  ...props
}, ref) => {
  const initials = name
    ? name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : '?'

  return (
    <div
      ref={ref}
      className={cn(
        'relative flex-shrink-0',
        sizes[size],
        className
      )}
      {...props}
    >
      {src ? (
        <img
          src={src}
          alt={alt || name || 'Avatar'}
          className={cn(
            'w-full h-full object-cover',
            'rounded-lg',
            (border || bordered) && 'border-2 border-primary',
            (border || bordered) && 'shadow-lg shadow-primary/20'
          )}
        />
      ) : (
        <div className={cn(
          'w-full h-full flex items-center justify-center bg-surface-container-high',
          'rounded-lg',
          'font-bold text-primary text-sm',
          (border || bordered) && 'border-2 border-primary'
        )}>
          {initials}
        </div>
      )}

      {status && (
        <span
          className={cn(
            'absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-surface',
            status === 'online' && 'bg-green-400',
            status === 'away' && 'bg-yellow-400',
            status === 'busy' && 'bg-red-400',
            status === 'offline' && 'bg-gray-500',
            statusColor && `bg-[${statusColor}]`,
            (status === 'online' || status === 'busy') && 'pulse-orange'
          )}
        />
      )}
    </div>
  )
})

Avatar.displayName = 'Avatar'

export default Avatar
