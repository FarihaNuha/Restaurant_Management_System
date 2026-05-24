import { motion, AnimatePresence } from 'framer-motion'
import { useOrders, useUpdateOrderStatus } from '@/hooks'
import PageHeader from '@/components/layout/page-header'
import { KdsOrderCard } from '@/components/cards'
import { PageLoader, EmptyState } from '@/components/data-display'

export default function KitchenPage() {
  const { data, isLoading } = useOrders({ status: 'confirmed,preparing', limit: 50 })
  const updateStatus = useUpdateOrderStatus()

  if (isLoading) return <PageLoader />

  const orders = data?.orders || []

  return (
    <motion.div className="space-y-gutter" initial="hidden" animate="visible">
      <PageHeader
        title="Live Kitchen"
        description="Real-time order display for kitchen staff"
      />

      {orders.length === 0 ? (
        <EmptyState
          icon="local_fire_department"
          title="No Active Orders"
          description="All orders have been completed"
        />
      ) : (
        <div className="order-card-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence>
            {orders.map((order) => (
              <KdsOrderCard
                key={order._id}
                orderNumber={order.orderNumber}
                tableNumber={order.tableNumber}
                status={order.status}
                items={order.items?.map(item => ({
                  name: item.name,
                  quantity: item.quantity,
                  notes: item.notes,
                  modifiers: item.modifiers?.map(m => `${m.name}: ${m.optionName}`),
                  timeRemaining: item.preparationTime,
                }))}
                onStatusChange={(newStatus) => {
                  updateStatus.mutate({ id: order._id, data: { status: newStatus } })
                }}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  )
}
