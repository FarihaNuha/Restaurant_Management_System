import { useOrders, useUpdateOrderStatus } from '@/hooks'
import PageHeader from '@/components/shared/PageHeader'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { formatCurrency, formatRelativeTime } from '@/lib/utils'

export default function OrdersPage() {
  const { data, isLoading } = useOrders({ limit: 50 })
  const updateStatus = useUpdateOrderStatus()

  if (isLoading) return <PageLoader />

  return (
    <div className="space-y-gutter">
      <PageHeader
        title="Orders"
        description="Track and manage all orders"
      />

      <div className="grid grid-cols-1 gap-gutter">
        {data?.orders?.map((order) => (
          <Card key={order._id}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div>
                  <p className="font-label text-label-sm text-primary">{order.orderNumber}</p>
                  <p className="text-on-surface-variant text-label-sm">
                    {formatRelativeTime(order.createdAt)}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-on-surface-variant text-label-sm uppercase">Table</p>
                  <p className="font-bold text-on-surface">{order.tableNumber || 'N/A'}</p>
                </div>
                <div className="text-center">
                  <p className="text-on-surface-variant text-label-sm uppercase">Items</p>
                  <p className="font-bold text-on-surface">{order.items?.length || 0}</p>
                </div>
                <p className="font-headline text-headline-md text-primary">
                  {formatCurrency(order.total)}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Badge
                  className={
                    order.status === 'pending'
                      ? 'bg-yellow-500/10 text-yellow-400'
                      : order.status === 'preparing'
                      ? 'bg-orange-500/10 text-orange-400'
                      : order.status === 'completed'
                      ? 'bg-green-500/10 text-green-400'
                      : ''
                  }
                >
                  {order.status}
                </Badge>

                {order.status === 'pending' && (
                  <button
                    onClick={() =>
                      updateStatus.mutate({ id: order._id, data: { status: 'confirmed' } })
                    }
                    className="bg-primary/10 text-primary px-3 py-1 rounded-lg text-label-sm font-medium hover:bg-primary/20 transition-colors"
                  >
                    Confirm
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 space-y-2">
              {order.items?.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-body-md">
                  <span className="text-on-surface">
                    {item.quantity}x {item.name}
                  </span>
                  <span className="text-on-surface-variant">{formatCurrency(item.totalPrice)}</span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
