import { cn } from '@/lib/utils'

export default function Timeline({ events = [] }) {
  return (
    <div className="relative space-y-5 pl-6 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-white/5">
      {events.map((event, i) => (
        <div key={i} className="relative">
          <span
            className={cn(
              'absolute -left-[21px] top-1.5 w-4 h-4 rounded-full border-4 border-surface',
              event.color === 'primary' && 'bg-primary shadow-[0_0_8px_rgba(255,183,125,0.5)]',
              event.color === 'amber' && 'bg-secondary-container shadow-[0_0_8px_#ffbf00]',
              event.color === 'green' && 'bg-green-400',
              event.color === 'red' && 'bg-error',
              event.color === 'gray' && 'bg-surface-variant',
              !event.color && 'bg-primary shadow-[0_0_8px_rgba(255,183,125,0.5)]',
              event.pulse && 'pulse-orange'
            )}
          />
          <div className="glass-panel rounded-lg p-4 border border-white/5">
            <div className="flex items-center justify-between mb-1">
              <p className="text-on-surface font-medium text-body-md">{event.title}</p>
              <span className="text-label-sm text-on-surface-variant">{event.time}</span>
            </div>
            {event.description && (
              <p className="text-on-surface-variant text-label-sm">{event.description}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
