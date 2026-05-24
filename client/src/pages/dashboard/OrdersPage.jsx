import { motion } from 'framer-motion'
import { useOrders, useUpdateOrderStatus } from '@/hooks'
import PageHeader from '@/components/layout/page-header'
import { GlassCard, GlassCardHeader, GlassCardContent, GlassCardTitle } from '@/components/cards'
import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { SearchInput } from '@/components/forms'
import { formatCurrency, formatRelativeTime } from '@/lib/utils'
import { useState } from 'react'

export default function OrdersPage() {
  const [search, setSearch] = useState('')
  const { data, isLoading } = useOrders({ limit: 50 })
  const updateStatus = useUpdateOrderStatus()

  if (isLoading) return <PageLoader />

  return (
    <motion.div
      className="space-y-gutter"
      initial="hidden"
      animate="visible"
    >
      <PageHeader
        title="Orders"
        description="Track and manage all orders"
        action={<SearchInput value={search} onChange={setSearch} placeholder="Search orders..." />}
      />

      <GlassCard padding="none">
        <div className="divide-y divide-tertiary-container/10">
          {(data?.orders || []).map((order) => (
            <div key={order._id} className="p-6 hover:bg-white/5 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div>
                    <p className="font-label text-label-sm text-primary">{order.orderNumber}</p>
                    <p className="text-on-surface-variant text-label-sm">{formatRelativeTime(order.createdAt)}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-on-surface-variant text-label-sm uppercase">Table</p>
                    <p className="font-bold text-on-surface">{order.tableNumber || 'N/A'}</p>
                  </div>
                  <p className="font-headline text-headline-md text-primary">{formatCurrency(order.total)}</p>
                </div>

                <div className="flex items-center gap-3">
                  <Badge status={order.status} />
                  {order.status === 'pending' && (
                    <Button size="sm" onClick={() => updateStatus.mutate({ id: order._id, data: { status: 'confirmed' } })}>
                      Confirm
                    </Button>
                  )}
                  {order.status === 'confirmed' && (
                    <Button size="sm" variant="outline" onClick={() => updateStatus.mutate({ id: order._id, data: { status: 'preparing' } })}>
                      Prepare
                    </Button>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/5 space-y-1.5">
                {order.items?.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-body-md">
                    <span className="text-on-surface">{item.quantity}x {item.name}</span>
                    <span className="text-on-surface-variant">{formatCurrency(item.totalPrice)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  )
}
