import { useState } from 'react'
import { motion } from 'framer-motion'
import { useMenuItems, useMenuCategories } from '@/hooks'
import PageHeader from '@/components/layout/page-header'
import { DishCard, GlassCard, GlassCardHeader, GlassCardContent, GlassCardTitle } from '@/components/cards'
import { Button } from '@/components/ui'
import { ChipGroup } from '@/components/forms'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { FAB } from '@/components/feedback'
import { formatCurrency } from '@/lib/utils'
import { useUiStore } from '@/store'

export default function MenuPage() {
  const [category, setCategory] = useState('')
  const { data: categories } = useMenuCategories()
  const { data, isLoading } = useMenuItems({ category: category || undefined, limit: 50 })

  if (isLoading) return <PageLoader />

  const chipOptions = [
    { value: '', label: 'All' },
    ...(categories || []).map(c => ({ value: c, label: c })),
  ]

  const items = data?.items || []

  return (
    <motion.div
      className="space-y-gutter"
      initial="hidden"
      animate="visible"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
    >
      <PageHeader
        title="Menu Manager"
        description="Manage your restaurant's menu items"
        action={<Button icon="add" variant="primary">Add Item</Button>}
      />

      <ChipGroup options={chipOptions} value={category} onChange={setCategory} />

      <div className="masonry-grid">
        {items.map((item) => (
          <div key={item._id} className="masonry-item">
            <DishCard
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
              badge={item.isFeatured ? 'Featured' : undefined}
              badgeVariant={item.isFeatured ? 'primary' : 'secondary'}
            />
          </div>
        ))}
      </div>

      <FAB icon="add" />
    </motion.div>
  )
}
