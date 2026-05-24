import { useInventory, useInventoryCategories } from '@/hooks'
import PageHeader from '@/components/shared/PageHeader'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { useState } from 'react'

export default function InventoryPage() {
  const [category, setCategory] = useState('')
  const { data: categories } = useInventoryCategories()
  const { data, isLoading } = useInventory({
    category: category || undefined,
    limit: 50,
  })

  if (isLoading) return <PageLoader />

  return (
    <div className="space-y-gutter">
      <PageHeader
        title="Inventory"
        description="Track stock levels and manage supplies"
      />

      <div className="flex gap-2 mb-6 overflow-x-auto">
        <button
          onClick={() => setCategory('')}
          className={`px-4 py-2 rounded-full text-label-sm font-medium transition-colors whitespace-nowrap ${
            !category ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
          }`}
        >
          All
        </button>
        {(categories || []).map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-label-sm font-medium transition-colors whitespace-nowrap ${
              category === cat ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {data?.items?.map((item) => (
          <Card key={item._id}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-headline text-[18px] text-on-surface">{item.name}</h3>
                <p className="text-on-surface-variant text-label-sm uppercase mt-1">{item.category}</p>
              </div>
              {item.isLowStock && (
                <Badge variant="danger">Low Stock</Badge>
              )}
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div>
                <p className="text-on-surface font-bold text-lg">{item.quantity}</p>
                <p className="text-on-surface-variant text-label-sm">{item.unit}</p>
              </div>
              <div className="text-right">
                <p className="text-on-surface-variant text-label-sm">Reorder at</p>
                <p className="text-on-surface font-medium">{item.reorderPoint}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
