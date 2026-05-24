import { useDashboardStats, useRevenueChart, usePopularDishes, useRecentOrders } from '@/hooks'
import PageHeader from '@/components/layout/page-header'
import { StatCardsGrid, GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from '@/components/cards'
import { RevenueChart, Heatmap } from '@/components/charts'
import { KitchenFeed, PopularDishesGrid, OccupancyHeatmap } from '@/components/widgets'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { formatCurrency, formatRelativeTime } from '@/lib/utils'
import { motion } from 'framer-motion'

export default function DashboardPage() {
  const { data: stats, isLoading } = useDashboardStats()
  const { data: revenue } = useRevenueChart()
  const { data: popularDishes } = usePopularDishes()
  const { data: recentOrders } = useRecentOrders()

  if (isLoading) return <PageLoader />

  const statCards = [
    { label: 'Today Revenue', value: stats?.todayRevenue || 0, icon: 'trending_up', format: (v) => formatCurrency(v) },
    { label: 'Today Orders', value: stats?.todayOrders || 0, icon: 'receipt' },
    { label: 'Active Reservations', value: stats?.activeReservations || 0, icon: 'table_restaurant' },
    { label: 'Low Stock Alerts', value: stats?.lowStockItems || 0, icon: 'inventory_2', color: stats?.lowStockItems > 0 ? 'warning' : 'primary' },
  ]

  const revenueData = (revenue || []).map(r => ({ label: r._id?.slice(5) || '', value: r.revenue || 0 }))

  const kitchenOrders = [
    { _id: 1, item: 'Wagyu Ribeye', quantity: 2, table: 12, details: 'Medium Rare • 08m remaining', progress: 75 },
    { _id: 2, item: 'Truffle Risotto', quantity: 1, table: 4, details: 'Extra Garnish • 14m remaining', progress: 30 },
    { _id: 3, item: 'Sea Bass Crudo', quantity: 3, table: 7, details: 'PLATING NOW • Urgent', progress: 95 },
  ]

  return (
    <motion.div
      className="space-y-gutter"
      initial="hidden"
      animate="visible"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
    >
      <PageHeader
        title="Dashboard"
        description="Live performance tracking for fiscal Q4"
      />

      <StatCardsGrid stats={statCards} />

      <div className="grid grid-cols-12 gap-gutter">
        <GlassCard className="col-span-12 lg:col-span-8">
          <GlassCardHeader>
            <div>
              <GlassCardTitle>Revenue Analytics</GlassCardTitle>
              <p className="text-on-surface-variant font-body text-body-md mt-1">Live performance tracking</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase font-bold text-primary tracking-widest">Real-time Total</p>
              <p className="font-headline text-headline-md text-on-surface tracking-tighter">
                {formatCurrency(stats?.todayRevenue || 0)}
              </p>
            </div>
          </GlassCardHeader>
          <GlassCardContent>
            <RevenueChart data={revenueData} height={256} />
          </GlassCardContent>
        </GlassCard>

        <OccupancyHeatmap className="col-span-12 lg:col-span-4" />
      </div>

      <div className="grid grid-cols-12 gap-gutter">
        <div className="col-span-12 lg:col-span-5">
          <KitchenFeed orders={kitchenOrders} />
        </div>

        <div className="col-span-12 lg:col-span-7">
          <PopularDishesGrid
            dishes={(popularDishes || []).slice(0, 4).map(d => ({
              name: d._id,
              price: d.totalRevenue / (d.totalQuantity || 1),
              soldCount: d.totalQuantity,
              revenueShare: ((d.totalRevenue / (stats?.todayRevenue || 1)) * 100).toFixed(1),
              badge: d.totalQuantity > 30 ? 'Bestseller' : 'Trending',
              image: ''
            }))}
          />
        </div>
      </div>

      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle>Recent Orders</GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="space-y-2">
            {(recentOrders || []).map((order) => (
              <div
                key={order._id}
                className="flex items-center justify-between bg-white/5 rounded-lg px-4 py-3 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="font-label text-label-sm text-primary">{order.orderNumber}</span>
                  <span className="text-on-surface-variant">Table {order.tableNumber}</span>
                  <span className="text-on-surface font-medium">{formatCurrency(order.total)}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-on-surface-variant text-label-sm">
                    {formatRelativeTime(order.createdAt)}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                    order.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' : ''
                  }${order.status === 'preparing' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' : ''}
                    ${order.status === 'completed' ? 'bg-green-500/10 text-green-400 border-green-500/20' : ''}
                    ${order.status === 'confirmed' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : ''}
                  `}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </GlassCardContent>
      </GlassCard>
    </motion.div>
  )
}
