import { cn } from '@/lib/utils'

export default function ProgressRing({ size = 48, progress = 0, strokeWidth = 3, color = '#ffb77d', bgColor = 'rgba(255,183,125,0.1)', label, className }) {
  const r = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * r
  const offset = circumference - (Math.min(progress, 100) / 100) * circumference

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)} style={{ width: size, height: size }}>
      <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={bgColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={progress >= 90 ? 'drop-shadow-[0_0_5px_#ffb77d]' : ''}
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>
      {label !== undefined && (
        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-on-surface">
          {label}
        </span>
      )}
    </div>
  )
}
