import PageHeader from '@/components/shared/PageHeader'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function POSPage() {
  return (
    <div className="p-margin-safe space-y-gutter">
      <PageHeader
        title="Point of Sale"
        description="Process orders and manage billing"
      />

      <div className="grid grid-cols-12 gap-gutter h-[calc(100vh-200px)]">
        <div className="col-span-8 space-y-gutter overflow-y-auto pr-4 custom-scrollbar">
          <p className="text-on-surface-variant">Menu categories and items will appear here.</p>
        </div>

        <div className="col-span-4">
          <Card className="h-full flex flex-col">
            <div className="flex-1 space-y-3">
              <p className="text-on-surface-variant text-center py-8">No items selected</p>
            </div>
            <div className="pt-4 border-t border-white/5 space-y-3">
              <div className="flex justify-between text-body-md">
                <span className="text-on-surface-variant">Total</span>
                <span className="font-headline text-headline-md text-primary">$0.00</span>
              </div>
              <Button className="w-full" size="lg">
                Place Order
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
