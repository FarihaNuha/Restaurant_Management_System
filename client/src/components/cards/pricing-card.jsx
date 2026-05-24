import GlassCard from './glass-card'
import GlassPanel from '@/components/ui/glass-panel'
import Button from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function PricingCard({
  name,
  price,
  period = '/mo',
  features = [],
  highlighted = false,
  badge,
  onAction,
  actionLabel = 'Get Started',
}) {
  if (highlighted) {
    return (
      <div className="flex-1 p-[2px] rounded-[40px] shadow-[0_0_50px_rgba(255,183,125,0.1)] bg-surface-container-high">
        <div className="relative bg-surface-container-high h-full w-full rounded-[38px] p-panel-padding flex flex-col border-2 border-primary/30">
          {badge && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-on-primary-container px-6 py-1 rounded-full font-label text-label-sm font-bold uppercase tracking-widest whitespace-nowrap">
              {badge}
            </div>
          )}
          <span className="font-label text-label-sm uppercase tracking-widest text-primary mb-4">{name}</span>
          <div className="mb-8">
            <span className="font-display text-[48px] md:text-[56px] text-on-surface leading-none">{price}</span>
            {period && <span className="text-on-surface-variant text-body-md">{period}</span>}
          </div>
          <ul className="space-y-4 flex-grow">
            {features.map((f, j) => (
              <li key={j} className="flex items-center gap-3 text-body-md">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  check_circle
                </span>
                {f}
              </li>
            ))}
          </ul>
          <Button variant="primary" size="xl" className="mt-12 w-full" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <GlassCard padding="panel" className="flex flex-col flex-1 rounded-[40px] border border-white/5">
      <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant mb-4">{name}</span>
      <div className="mb-8">
        <span className="font-display text-[48px] md:text-[56px] text-on-surface leading-none">{price}</span>
        {period && <span className="text-on-surface-variant text-body-md">{period}</span>}
      </div>
      <ul className="space-y-4 flex-grow">
        {features.map((f, j) => (
          <li key={j} className="flex items-center gap-3 text-body-md">
            <span className="material-symbols-outlined text-primary">check_circle</span>
            {f}
          </li>
        ))}
      </ul>
      <Button variant="outline" size="xl" className="mt-12 w-full" onClick={onAction}>
        {actionLabel}
      </Button>
    </GlassCard>
  )
}
