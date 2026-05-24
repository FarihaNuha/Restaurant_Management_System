import { motion } from 'framer-motion'
import GlassCard from './glass-card'
import { cn } from '@/lib/utils'
import { formatCurrency } from '@/lib/utils'

export default function DishCard({
  name,
  description,
  price,
  image,
  badge,
  badgeVariant = 'primary',
  soldCount,
  revenueShare,
  onClick,
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 15 },
        visible: { opacity: 1, y: 0 }
      }}
      whileHover={{ y: -2 }}
      className="group"
    >
      <GlassCard padding="none" neumorphic hover onClick={onClick}>
        {image && (
          <div className="relative h-40 md:h-48 overflow-hidden">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            {badge && (
              <span className={cn(
                'absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter',
                badgeVariant === 'primary' && 'bg-primary text-on-primary',
                badgeVariant === 'secondary' && 'bg-surface-variant text-on-surface',
              )}>
                {badge}
              </span>
            )}
            {price !== undefined && (
              <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 text-label-sm text-primary font-bold">
                {formatCurrency(price)}
              </span>
            )}
          </div>
        )}
        <div className={cn('space-y-3', image ? 'p-4 md:p-5' : 'p-panel-padding')}>
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-headline text-[18px] font-bold text-on-surface truncate">{name}</h3>
              {description && (
                <p className="text-on-surface-variant text-body-md mt-1 line-clamp-2">{description}</p>
              )}
            </div>
            {!image && price !== undefined && (
              <span className="font-label text-label-sm text-primary whitespace-nowrap">{formatCurrency(price)}</span>
            )}
          </div>
          {(soldCount !== undefined || revenueShare !== undefined) && (
            <div className="flex items-center justify-between pt-3 border-t border-white/5">
              {soldCount !== undefined && (
                <div>
                  <span className="text-label-sm text-on-surface-variant uppercase">Sold Today</span>
                  <p className="font-bold text-on-surface text-sm">{soldCount} Units</p>
                </div>
              )}
              {revenueShare !== undefined && (
                <div className="text-right">
                  <span className="text-label-sm text-on-surface-variant uppercase">Rev. Share</span>
                  <p className="font-bold text-primary text-sm">{revenueShare}%</p>
                </div>
              )}
            </div>
          )}
        </div>
      </GlassCard>
    </motion.div>
  )
}
