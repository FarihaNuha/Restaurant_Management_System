import PageHeader from '@/components/layout/page-header'
import { GlassCard, GlassCardTitle, GlassCardHeader, GlassCardContent } from '@/components/cards'
import { Button, Select, Input } from '@/components/ui'
import { Toggle } from '@/components/ui'

export default function SettingsPage() {
  return (
    <div className="space-y-gutter">
      <PageHeader title="Settings" description="Configure your restaurant settings" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
        <GlassCard padding="panel">
          <GlassCardHeader>
            <GlassCardTitle>General</GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent className="space-y-5">
            <div>
              <label className="block text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Restaurant Name</label>
              <Input defaultValue="Epicure Restaurant" />
            </div>
            <div>
              <label className="block text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Timezone</label>
              <Select defaultValue="america/new_york">
                <option value="america/new_york">America/New_York</option>
                <option value="america/chicago">America/Chicago</option>
                <option value="america/los_angeles">America/Los_Angeles</option>
              </Select>
            </div>
            <div>
              <label className="block text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Currency</label>
              <Select defaultValue="usd">
                <option value="usd">USD ($)</option>
                <option value="eur">EUR (€)</option>
                <option value="gbp">GBP (£)</option>
              </Select>
            </div>
          </GlassCardContent>
        </GlassCard>

        <GlassCard padding="panel">
          <GlassCardHeader>
            <GlassCardTitle>Preferences</GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-on-surface text-body-md">Email Notifications</span>
              <Toggle defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-on-surface text-body-md">Auto-reorder Low Stock</span>
              <Toggle defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-on-surface text-body-md">24-hour Clock</span>
              <Toggle />
            </div>
          </GlassCardContent>
        </GlassCard>

        <GlassCard padding="panel">
          <GlassCardHeader>
            <GlassCardTitle>Subscription</GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-on-surface-variant text-label-sm uppercase">Plan</p>
                <p className="text-on-surface text-body-md font-bold">Michelin Edition</p>
              </div>
              <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-[10px] font-bold uppercase border border-green-500/20">Active</span>
            </div>
          </GlassCardContent>
        </GlassCard>

        <GlassCard padding="panel">
          <GlassCardHeader>
            <GlassCardTitle>Danger Zone</GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent>
            <Button variant="danger" className="w-full">Deactivate Account</Button>
          </GlassCardContent>
        </GlassCard>
      </div>
    </div>
  )
}
