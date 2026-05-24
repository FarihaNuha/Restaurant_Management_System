import GlassCard, { GlassCardHeader, GlassCardTitle } from '@/components/cards/glass-card'
import Heatmap from '@/components/charts/heatmap'

export default function OccupancyHeatmap({ data, title = 'Occupancy' }) {
  return (
    <GlassCard padding="panel" className="flex flex-col">
      <GlassCardHeader>
        <GlassCardTitle>{title}</GlassCardTitle>
        <span className="material-symbols-outlined text-primary">calendar_month</span>
      </GlassCardHeader>
      <div className="flex-1">
        <Heatmap data={data} />
      </div>
    </GlassCard>
  )
}
