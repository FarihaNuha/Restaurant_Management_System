import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInventory, useInventoryCategories } from '@/hooks'
import PageHeader from '@/components/layout/page-header'
import { GlassCard, StatCardsGrid, GlassCardContent, GlassCardTitle, GlassCardHeader } from '@/components/cards'
import { Badge, Button } from '@/components/ui'
import { ChipGroup } from '@/components/forms'
import { LedgerTable, PageLoader } from '@/components/data-display'
import { ProgressBar } from '@/components/ui'
import { FAB } from '@/components/feedback'

export default function InventoryPage() {
  const [category, setCategory] = useState('')
  const { data: categories } = useInventoryCategories()
  const { data, isLoading } = useInventory({ category: category || undefined, limit: 100 })

  if (isLoading) return <PageLoader />

  const items = data?.items || []

  const lowStock = items.filter(i => i.isLowStock)
  const stats = [
    { label: 'Total Items', value: items.length, icon: 'inventory_2' },
    { label: 'Categories', value: categories?.length || 0, icon: 'category' },
    { label: 'Low Stock', value: lowStock.length, icon: 'warning', color: lowStock.length > 0 ? 'warning' : 'success' },
    { label: 'Auto-Reorder', value: items.filter(i => i.quantity <= i.reorderPoint).length, icon: 'auto_awesome', color: 'primary' },
  ]

  const columns = [
    {
      key: 'name',
      label: 'Item',
      render: (row) => (
        <div>
          <p className="font-body font-bold text-on-surface">{row.name}</p>
          <p className="text-label-sm text-on-surface-variant opacity-60">{row.sku || row.category}</p>
        </div>
      ),
    },
    { key: 'category', label: 'Category' },
    {
      key: 'quantity',
      label: 'Stock Level',
      render: (row) => (
        <div className="flex items-center gap-4">
          <div className="min-w-[100px]">
            <ProgressBar
              value={row.quantity}
              max={row.maxQuantity || 100}
              color={row.isLowStock ? 'bg-yellow-400' : row.quantity > (row.maxQuantity || 100) * 0.5 ? 'bg-green-400' : 'bg-primary'}
              size="sm"
            />
          </div>
          <span className="font-bold text-on-surface">{row.quantity}</span>
          <span className="text-label-sm text-on-surface-variant">{row.unit}</span>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <Badge status={row.isLowStock ? 'low_stock' : 'optimal'} />
      ),
    },
    {
      key: 'actions',
      label: '',
      render: () => (
        <span className="material-symbols-outlined text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity text-sm">
          chevron_right
        </span>
      ),
    },
  ]

  return (
    <motion.div className="space-y-gutter" initial="hidden" animate="visible">
      <PageHeader
        title="Inventory Ledger"
        description="Track stock levels and manage supplies"
        action={
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" icon="filter_list" />
            <Button variant="ghost" size="sm" icon="refresh" />
            <Button variant="ghost" size="sm" icon="download" />
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        <GlassCard padding="medium">
          <GlassCardHeader>
            <p className="text-label-sm text-on-surface-variant uppercase tracking-widest">Global Capacity</p>
            <span className="material-symbols-outlined text-primary">inventory_2</span>
          </GlassCardHeader>
          <GlassCardContent>
            <p className="font-headline text-[32px] text-on-surface tracking-tighter">
              {items.reduce((sum, i) => sum + i.quantity, 0)}
            </p>
            <p className="text-label-sm text-on-surface-variant">Total units across all categories</p>
          </GlassCardContent>
        </GlassCard>

        <GlassCard padding="medium">
          <GlassCardHeader>
            <p className="text-label-sm text-on-surface-variant uppercase tracking-widest">Critical Alerts</p>
            <span className="material-symbols-outlined text-yellow-400">warning</span>
          </GlassCardHeader>
          <GlassCardContent>
            <p className="font-headline text-[32px] text-on-surface tracking-tighter">{lowStock.length}</p>
            <p className="text-label-sm text-on-surface-variant">Items below reorder point</p>
          </GlassCardContent>
        </GlassCard>

        <GlassCard padding="medium" className="lg:col-span-2">
          <GlassCardHeader>
            <p className="text-label-sm text-on-surface-variant uppercase tracking-widest">Shelf Life Distribution</p>
            <span className="material-symbols-outlined text-primary">query_stats</span>
          </GlassCardHeader>
          <GlassCardContent>
            <div className="flex items-center gap-6">
              <div className="flex-1 space-y-2">
                <div className="flex justify-between text-label-sm"><span>Perishable</span><span className="text-on-surface">{items.filter(i => i.expiryDate).length}</span></div>
                <ProgressBar value={items.filter(i => i.expiryDate).length} max={items.length || 1} color="bg-yellow-400" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between text-label-sm"><span>Non-Perishable</span><span className="text-on-surface">{items.filter(i => !i.expiryDate).length}</span></div>
                <ProgressBar value={items.filter(i => !i.expiryDate).length} max={items.length || 1} color="bg-green-400" />
              </div>
            </div>
          </GlassCardContent>
        </GlassCard>
      </div>

      <ChipGroup
        options={[{ value: '', label: 'All' }, ...(categories || []).map(c => ({ value: c, label: c }))]}
        value={category}
        onChange={setCategory}
      />

      <LedgerTable columns={columns} data={items} />

      <FAB icon="add" />
    </motion.div>
  )
}
