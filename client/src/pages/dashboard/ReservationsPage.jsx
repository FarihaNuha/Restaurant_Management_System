import { motion } from 'framer-motion'
import { useReservations } from '@/hooks'
import PageHeader from '@/components/layout/page-header'
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from '@/components/cards'
import { Badge, Button } from '@/components/ui'
import { Timeline } from '@/components/widgets'
import { PageLoader, EmptyState } from '@/components/data-display'
import { formatDate } from '@/lib/utils'
import { useState } from 'react'

export default function ReservationsPage() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const { data, isLoading } = useReservations({ date })

  if (isLoading) return <PageLoader />

  const reservations = data?.reservations || []

  const timelineEvents = reservations.map(r => ({
    title: r.customer?.name,
    description: `${r.guestCount} guests • ${r.customer?.phone}`,
    time: r.time,
    color: r.status === 'confirmed' ? 'primary' : r.status === 'seated' ? 'green' : 'gray',
    pulse: r.status === 'confirmed',
  }))

  return (
    <motion.div className="flex gap-gutter min-h-[calc(100vh-160px)]" initial="hidden" animate="visible">
      <div className="flex-1 space-y-gutter">
        <PageHeader title="Floor Plan" description="Visual table management" />
        <GlassCard padding="large" className="rounded-[40px]">
          <div className="flex items-center justify-center py-16 text-on-surface-variant text-body-md">
            Interactive floor plan canvas — drag-and-enable tables
          </div>
        </GlassCard>
      </div>

      <div className="w-96 flex-shrink-0 space-y-gutter">
        <GlassCard padding="medium">
          <GlassCardHeader>
            <GlassCardTitle>Reservations</GlassCardTitle>
            <span className="text-label-sm text-primary font-bold">{reservations.length} Today</span>
          </GlassCardHeader>
          <GlassCardContent>
            {timelineEvents.length === 0 ? (
              <EmptyState icon="table_restaurant" title="No reservations" description="No reservations for today" />
            ) : (
              <Timeline events={timelineEvents} />
            )}
          </GlassCardContent>
        </GlassCard>

        <GlassCard padding="medium">
          <GlassCardHeader>
            <GlassCardTitle>Quick Actions</GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent className="space-y-3">
            <Button className="w-full" icon="add" variant="primary">New Reservation</Button>
            <Button className="w-full" icon="table_restaurant" variant="outline">Manage Tables</Button>
            <Button className="w-full" icon="history" variant="ghost">View History</Button>
          </GlassCardContent>
        </GlassCard>
      </div>
    </motion.div>
  )
}
