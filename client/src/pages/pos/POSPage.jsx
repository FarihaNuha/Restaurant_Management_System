import PageHeader from '@/components/layout/page-header'
import { GlassCard, GlassCardHeader, GlassCardContent, GlassCardTitle } from '@/components/cards'
import { Button, Input } from '@/components/ui'
import { SearchInput } from '@/components/forms'

export default function POSPage() {
  return (
    <div className="p-margin-safe space-y-gutter h-screen flex flex-col">
      <PageHeader
        title="Point of Sale"
        description="Process orders and manage billing"
      />

      <div className="grid grid-cols-12 gap-gutter flex-1 min-h-0">
        <div className="col-span-7 xl:col-span-8 space-y-gutter overflow-y-auto pr-2 custom-scrollbar">
          <SearchInput variant="pill" placeholder="Search menu items..." />

          <div className="flex gap-2 overflow-x-auto pb-2">
            {['All', 'Appetizers', 'Mains', 'Desserts', 'Beverages'].map((cat) => (
              <button
                key={cat}
                className={`px-6 py-2.5 rounded-full text-label-sm font-bold whitespace-nowrap transition-all ${
                  cat === 'All' ? 'bg-primary text-on-primary shadow-lg shadow-primary/20' : 'glass-panel border border-white/10 text-on-surface-variant hover:border-primary/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <GlassCard key={i} padding="small" hover>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-surface-container-high rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-primary text-2xl">restaurant_menu</span>
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">Item Name</p>
                    <p className="text-primary text-label-sm font-bold">$24.00</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        <div className="col-span-5 xl:col-span-4">
          <GlassCard padding="medium" className="h-full flex flex-col">
            <GlassCardHeader>
              <GlassCardTitle>Current Order</GlassCardTitle>
              <span className="text-label-sm text-on-surface-variant">Table 12</span>
            </GlassCardHeader>

            <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar">
              <div className="text-center text-on-surface-variant py-8">
                <span className="material-symbols-outlined text-4xl block mb-2">shopping_cart</span>
                No items selected
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant">Subtotal</span>
                <span className="text-on-surface">$0.00</span>
              </div>
              <div className="flex justify-between text-lg">
                <span className="text-on-surface font-bold">Total</span>
                <span className="text-primary font-headline text-headline-md">$0.00</span>
              </div>
              <Button variant="neumorphic" size="xl" className="w-full pulse-active" icon="arrow_forward">
                Place Order
              </Button>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
