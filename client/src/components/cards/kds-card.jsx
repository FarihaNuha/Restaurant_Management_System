import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import GlassPanel from '@/components/ui/glass-panel'
import Badge from '@/components/ui/badge'

export default function KdsOrderCard({
  orderNumber,
  tableNumber,
  status,
  items,
  onStatusChange,
}) {
  const isUrgent = status === 'overdue' || status === 'urgent'
  const isPreparing = status === 'preparing'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      className={cn(
        'flex flex-col rounded-2xl overflow-hidden border border-white/5',
        'shadow-[0_40px_60px_-15px_rgba(0,0,0,0.7)]',
        isUrgent && 'border-error/30'
      )}
    >
      <GlassPanel opacity="heavy" className={cn('p-6 border-b border-white/5', isUrgent && 'bg-error-container/10')}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div>
              <p className="font-label text-label-sm text-primary font-bold">{orderNumber}</p>
              <p className="text-on-surface-variant text-label-sm">Table {tableNumber}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isUrgent && (
              <span className="w-2 h-2 rounded-full bg-error pulse-urgent" />
            )}
            {isPreparing && (
              <span className="w-2 h-2 rounded-full bg-primary pulse-orange" />
            )}
            <Badge status={status === 'overdue' ? 'urgent' : status} />
          </div>
        </div>
      </GlassPanel>

      <GlassPanel opacity="solid" className="p-6 flex-1 space-y-3">
        {items?.map((item, i) => (
          <div key={i} className="bg-white/5 rounded-lg p-4 border border-white/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-primary font-bold text-lg">{item.quantity}x</span>
                <span className="text-on-surface font-medium">{item.name}</span>
              </div>
              {item.timeRemaining !== undefined && (
                <span className={cn(
                  'text-label-sm font-bold',
                  item.timeRemaining < 5 ? 'text-error' : 'text-on-surface-variant'
                )}>
                  {item.timeRemaining}m
                </span>
              )}
            </div>
            {item.notes && (
              <p className="text-on-surface-variant text-label-sm mt-2 italic">{item.notes}</p>
            )}
            {item.modifiers?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {item.modifiers.map((mod, j) => (
                  <span key={j} className="text-label-sm text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded">
                    {mod}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </GlassPanel>

      {onStatusChange && (
        <button
          onClick={() => onStatusChange(status === 'confirmed' ? 'preparing' : 'ready')}
          className={cn(
            'p-4 text-center font-label text-label-sm font-bold uppercase tracking-[0.2em] cursor-pointer relative group transition-all duration-300 border-t border-white/5',
            'bg-gradient-to-r from-primary/10 via-primary/5 to-transparent',
            'hover:from-primary/20 hover:text-primary'
          )}
        >
          <span className="group-hover:tracking-[0.25em] transition-all duration-300">
            {status === 'confirmed' ? 'Accept Order' : 'Complete Order'}
          </span>
          <span className="material-symbols-outlined ml-2 text-lg group-hover:translate-x-1 transition-transform inline-block align-middle">
            double_arrow
          </span>
        </button>
      )}
    </motion.div>
  )
}
