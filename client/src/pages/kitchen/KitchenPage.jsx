import { useOrders, useUpdateOrderStatus } from '@/hooks'
import { Card } from '@/components/ui/card'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import PageHeader from '@/components/shared/PageHeader'

export default function KitchenPage() {
  const { data, isLoading } = useOrders({ status: 'confirmed,preparing', limit: 50 })
  const updateStatus = useUpdateOrderStatus()

  if (isLoading) return <PageLoader />

  return (
    <div className="space-y-gutter">
      <PageHeader
        title="Live Kitchen"
        description="Real-time order display for kitchen staff"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {data?.orders?.map((order) => (
          <Card key={order._id} className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1 h-full bg-primary/50" />

            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-label text-label-sm text-primary">{order.orderNumber}</p>
                <p className="text-on-surface-variant text-label-sm">Table {order.tableNumber}</p>
              </div>
              <div className={`w-3 h-3 rounded-full ${
                order.status === 'preparing' ? 'bg-orange-400 pulse-orange' : 'bg-primary'
              }`} />
            </div>

            <div className="space-y-3 mb-4">
              {order.items?.map((item, i) => (
                <div key={i} className="bg-white/5 rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-bold">{item.quantity}x</span>
                      <span className="text-on-surface font-medium">{item.name}</span>
                    </div>
                  </div>
                  {item.notes && (
                    <p className="text-on-surface-variant text-label-sm mt-1 italic">{item.notes}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              {order.status === 'confirmed' && (
                <button
                  onClick={() =>
                    updateStatus.mutate({ id: order._id, data: { status: 'preparing' } })
                  }
                  className="flex-1 bg-primary/10 text-primary py-2 rounded-lg text-label-sm font-medium hover:bg-primary/20 transition-colors"
                >
                  Start Preparing
                </button>
              )}
              {order.status === 'preparing' && (
                <button
                  onClick={() =>
                    updateStatus.mutate({ id: order._id, data: { status: 'ready' } })
                  }
                  className="flex-1 bg-green-500/10 text-green-400 py-2 rounded-lg text-label-sm font-medium hover:bg-green-500/20 transition-colors"
                >
                  Mark Ready
                </button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
