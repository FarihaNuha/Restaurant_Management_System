import { useDashboardStats, useRevenueChart, usePopularDishes, useRecentOrders } from '@/hooks'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { formatCurrency, formatRelativeTime } from '@/lib/utils'

const statCards = [
  { key: 'todayRevenue', label: 'Today Revenue', icon: 'trending_up', prefix: '$' },
  { key: 'todayOrders', label: 'Today Orders', icon: 'receipt' },
  { key: 'activeReservations', label: 'Active Reservations', icon: 'table_restaurant' },
  { key: 'lowStockItems', label: 'Low Stock Alerts', icon: 'inventory_2' },
]

export default function DashboardPage() {
  const { data: stats, isLoading } = useDashboardStats()
  const { data: revenue } = useRevenueChart()
  const { data: popularDishes } = usePopularDishes()
  const { data: recentOrders } = useRecentOrders()

  if (isLoading) return <PageLoader />

  return (
    <div className="space-y-gutter">
      <div>
        <h1 className="font-headline text-headline-lg text-on-surface tracking-tight">Dashboard</h1>
        <p className="text-on-surface-variant font-body text-body-md mt-1">
          Live performance tracking for your restaurant
        </p>
      </div>

      <div className="grid grid-cols-4 gap-gutter">
        {statCards.map((card) => (
          <Card key={card.key}>
            <CardHeader>
              <CardTitle className="text-on-surface-variant font-body text-body-md font-normal">
                {card.label}
              </CardTitle>
              <span className="material-symbols-outlined text-primary">{card.icon}</span>
            </CardHeader>
            <CardContent>
              <p className="font-headline text-headline-lg text-on-surface tracking-tighter">
                {card.prefix || ''}{stats?.[card.key] || 0}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-gutter">
        <Card className="col-span-8">
          <CardHeader>
            <CardTitle>Revenue Analytics</CardTitle>
            <span className="text-primary font-label text-label-sm">+12.4% vs last week</span>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end gap-2">
              {(revenue || []).map((item, i) => (
                <div
                  key={i}
                  className="flex-1 bg-primary/30 rounded-t hover:bg-primary/50 transition-colors relative group"
                  style={{ height: `${Math.max(10, (item.revenue / 10000) * 100)}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface-container-high text-on-surface px-2 py-1 rounded text-label-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {formatCurrency(item.revenue)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Popular Dishes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {(popularDishes || []).slice(0, 5).map((dish, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div>
                    <p className="text-on-surface font-medium">{dish._id}</p>
                    <p className="text-on-surface-variant text-label-sm">{dish.totalQuantity} sold</p>
                  </div>
                  <span className="text-primary font-label text-label-sm">
                    {formatCurrency(dish.totalRevenue)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {(recentOrders || []).map((order) => (
              <div
                key={order._id}
                className="flex items-center justify-between bg-white/5 rounded-lg px-4 py-3 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="font-label text-label-sm text-primary">{order.orderNumber}</span>
                  <span className="text-on-surface-variant">Table {order.tableNumber}</span>
                  <span className="text-on-surface">{formatCurrency(order.total)}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-on-surface-variant text-label-sm">
                    {formatRelativeTime(order.createdAt)}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-label-sm font-medium border
                    ${order.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' : ''}
                    ${order.status === 'preparing' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' : ''}
                    ${order.status === 'completed' ? 'bg-green-500/10 text-green-400 border-green-500/20' : ''}
                  `}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
