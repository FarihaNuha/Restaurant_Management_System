import { cn } from '@/lib/utils'
import GlassPanel from '@/components/ui/glass-panel'

export function TableElement({
  number,
  capacity,
  shape = 'round',
  status = 'available',
  label,
  onClick,
  className,
}) {
  const statusColors = {
    available: 'border-green-400 shadow-[0_0_20px_rgba(74,222,128,0.2)]',
    occupied: 'border-primary-container shadow-[0_0_20px_rgba(255,140,0,0.3)] pulse-orange',
    reserved: 'border-secondary-container shadow-[0_0_20px_rgba(255,191,0,0.3)]',
    cleaning: 'border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.2)]',
    maintenance: 'border-gray-500 shadow-[0_0_20px_rgba(107,114,128,0.2)]',
  }

  const shapeStyles = {
    round: 'w-24 h-24 rounded-full',
    square: 'w-24 h-24 rounded-xl',
    rectangle: 'w-32 h-20 rounded-xl',
    oval: 'w-36 h-20 rounded-[50%]',
  }

  return (
    <div className="relative group">
      <button
        onClick={onClick}
        className={cn(
          'bg-surface-container-high border-2 flex items-center justify-center transition-transform',
          'group-hover:scale-110 active:scale-95',
          shapeStyles[shape],
          statusColors[status] || statusColors.available,
          className
        )}
      >
        <div className="text-center">
          <p className="font-bold text-on-surface text-lg leading-none">{number}</p>
          <p className="text-label-sm text-on-surface-variant">{capacity}</p>
        </div>
      </button>
      {label && (
        <span className="absolute -top-2 -right-2 bg-primary text-on-primary px-2 py-0.5 rounded-full text-[10px] font-bold tracking-tight">
          {label}
        </span>
      )}
    </div>
  )
}

export function FloorPlanCanvas({ children, className }) {
  return (
    <GlassPanel
      opacity="light"
      className={cn(
        'relative w-full min-h-[500px] rounded-[40px] border border-white/5 p-12',
        'flex flex-wrap gap-12 justify-center items-center',
        className
      )}
    >
      {children}
    </GlassPanel>
  )
}

export function FloorPlanToolbar({ className, children }) {
  return (
    <div className={cn(
      'flex items-center gap-4 bg-surface-container-highest/60 backdrop-blur-xl border border-white/10',
      'px-8 py-4 rounded-full shadow-2xl',
      className
    )}>
      {children}
    </div>
  )
}
