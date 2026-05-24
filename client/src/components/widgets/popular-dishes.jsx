import { motion } from 'framer-motion'
import DishCard from '@/components/cards/dish-card'

export default function PopularDishesGrid({ dishes = [], title = 'Popular Dishes', onViewAll }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-headline text-headline-md text-on-surface font-bold tracking-tight">{title}</h3>
        {onViewAll && (
          <button
            onClick={onViewAll}
            className="text-primary font-bold text-label-sm uppercase tracking-widest hover:underline"
          >
            View Full Menu
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
        {dishes.map((dish, i) => (
          <DishCard key={dish._id || i} {...dish} />
        ))}
      </div>
    </div>
  )
}
