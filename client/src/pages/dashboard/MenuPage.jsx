import { useMenuItems, useMenuCategories, useDeleteMenuItem } from '@/hooks'
import { useUiStore } from '@/store'
import PageHeader from '@/components/shared/PageHeader'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { formatCurrency } from '@/lib/utils'
import { useState } from 'react'

export default function MenuPage() {
  const [category, setCategory] = useState('')
  const { data: categories } = useMenuCategories()
  const { data, isLoading } = useMenuItems({ category: category || undefined })
  const deleteItem = useDeleteMenuItem()
  const showToast = useUiStore((s) => s.showToast)

  if (isLoading) return <PageLoader />

  return (
    <div className="space-y-gutter">
      <PageHeader
        title="Menu Manager"
        description="Manage your restaurant's menu items"
        action={<Button>Add Item</Button>}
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
          <Card key={item._id} className="overflow-hidden">
            {item.image && (
              <div className="relative h-40 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>
            )}
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="font-headline text-[18px] font-bold text-on-surface">{item.name}</h3>
                <span className="font-label text-label-sm text-primary">{formatCurrency(item.price)}</span>
              </div>
              {item.description && (
                <p className="text-on-surface-variant text-body-md line-clamp-2">{item.description}</p>
              )}
              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <span className="text-on-surface-variant text-label-sm uppercase">{item.category}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => deleteItem.mutate(item._id)}
                    className="text-error/70 hover:text-error text-label-sm transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
