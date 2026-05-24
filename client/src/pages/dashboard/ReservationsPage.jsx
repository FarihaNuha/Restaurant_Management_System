import { useReservations } from '@/hooks'
import PageHeader from '@/components/shared/PageHeader'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { formatDate } from '@/lib/utils'

export default function ReservationsPage() {
  const today = new Date().toISOString().split('T')[0]
  const { data, isLoading } = useReservations({ date: today })

  if (isLoading) return <PageLoader />

  return (
    <div className="space-y-gutter">
      <PageHeader
        title="Floor Plan"
        description="Manage reservations and table occupancy"
      />

      <div className="grid grid-cols-1 gap-gutter">
        {data?.reservations?.map((res) => (
          <Card key={res._id}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="h-12 w-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">person</span>
                </div>
                <div>
                  <p className="font-headline text-[18px] text-on-surface">{res.customer?.name}</p>
                  <p className="text-on-surface-variant text-label-sm">{res.customer?.phone}</p>
                </div>
                <div className="text-center">
                  <p className="text-on-surface-variant text-label-sm uppercase">Guests</p>
                  <p className="font-bold text-on-surface">{res.guestCount}</p>
                </div>
                <div className="text-center">
                  <p className="text-on-surface-variant text-label-sm uppercase">Time</p>
                  <p className="font-bold text-on-surface">{res.time}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Badge
                  className={
                    res.status === 'confirmed'
                      ? 'bg-blue-500/10 text-blue-400'
                      : res.status === 'seated'
                      ? 'bg-emerald-500/10 text-emerald-400'
                      : res.status === 'completed'
                      ? 'bg-gray-500/10 text-gray-400'
                      : ''
                  }
                >
                  {res.status}
                </Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
