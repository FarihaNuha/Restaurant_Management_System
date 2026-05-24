import GlassCard, { GlassCardHeader, GlassCardTitle } from '@/components/cards/glass-card'
import ProgressRing from '@/components/ui/progress-ring'
import { cn } from '@/lib/utils'

export default function KitchenFeed({ orders = [], title = 'Live Kitchen', onOrderClick }) {
  return (
    <GlassCard padding="panel" className="flex flex-col h-[500px]">
      <GlassCardHeader>
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-primary rounded-full pulse-orange" />
          <GlassCardTitle>{title}</GlassCardTitle>
        </div>
        <span className="text-label-sm font-bold text-primary tracking-widest uppercase">
          {orders.length} Active Tickets
        </span>
      </GlassCardHeader>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
        {orders.map((order, i) => (
          <div
            key={order._id || i}
            onClick={() => onOrderClick?.(order)}
            className={cn(
              'bg-white/5 rounded-lg p-4 border border-white/5 flex items-center justify-between group',
              'hover:bg-white/10 transition-colors cursor-pointer'
            )}
          >
            <div className="flex items-center gap-4">
              <ProgressRing
                size={48}
                progress={order.progress || 0}
                label={`${order.progress || 0}%`}
              />
              <div>
                <h4 className="font-bold text-on-surface">
                  {order.item}
                  <span className="text-on-surface-variant font-normal ml-1">x{order.quantity}</span>
                </h4>
                <p className="text-label-sm text-on-surface-variant">
                  Table {order.table} &bull; {order.details}
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              chevron_right
            </span>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}
