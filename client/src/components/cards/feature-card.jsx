import GlassPanel from '@/components/ui/glass-panel'
import { cn } from '@/lib/utils'

export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="group">
      <GlassPanel
        opacity="light"
        className="p-panel-padding rounded-[32px] hover:bg-white/5 transition-all duration-500"
      >
        <div className="w-16 h-16 bg-surface-container-high rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:scale-110 transition-transform">
          <span className="material-symbols-outlined text-primary text-4xl">
            {icon}
          </span>
        </div>
        <h3 className="font-headline text-headline-md text-on-surface mb-4">{title}</h3>
        <p className="font-body text-body-md text-on-surface-variant mb-8">{description}</p>
        <div className="h-1 w-0 bg-primary group-hover:w-full transition-all duration-500 rounded-full" />
      </GlassPanel>
    </div>
  )
}
