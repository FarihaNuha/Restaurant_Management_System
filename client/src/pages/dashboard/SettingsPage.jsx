import PageHeader from '@/components/shared/PageHeader'
import { Card } from '@/components/ui/card'

export default function SettingsPage() {
  return (
    <div className="space-y-gutter">
      <PageHeader
        title="Settings"
        description="Configure your restaurant settings"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
        <Card>
          <h3 className="font-headline text-headline-md text-on-surface mb-6">General</h3>
          <div className="space-y-4">
            <div>
              <label className="text-label-sm text-on-surface-variant uppercase tracking-widest">Restaurant Name</label>
              <p className="text-on-surface text-body-md mt-1">Epicure Restaurant</p>
            </div>
            <div>
              <label className="text-label-sm text-on-surface-variant uppercase tracking-widest">Timezone</label>
              <p className="text-on-surface text-body-md mt-1">America/New_York</p>
            </div>
            <div>
              <label className="text-label-sm text-on-surface-variant uppercase tracking-widest">Currency</label>
              <p className="text-on-surface text-body-md mt-1">USD ($)</p>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="font-headline text-headline-md text-on-surface mb-6">Subscription</h3>
          <div className="space-y-4">
            <div>
              <label className="text-label-sm text-on-surface-variant uppercase tracking-widest">Plan</label>
              <p className="text-on-surface text-body-md mt-1">Michelin Edition</p>
            </div>
            <div>
              <label className="text-label-sm text-on-surface-variant uppercase tracking-widest">Status</label>
              <p className="text-green-400 text-body-md mt-1">Active</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
