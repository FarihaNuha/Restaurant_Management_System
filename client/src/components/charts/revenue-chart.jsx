import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export default function RevenueChart({ data = [], height = 256 }) {
  const max = Math.max(...data.map(d => d.value), 1)
  const gradientId = 'revenueGrad'

  if (!data.length) {
    return (
      <div className="flex items-center justify-center" style={{ height }}>
        <span className="text-on-surface-variant text-body-md">No data available</span>
      </div>
    )
  }

  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * 100
    const y = ((max - d.value) / max) * 100
    return `${x}% ${y}%`
  }).join(', ')

  return (
    <div className="relative w-full" style={{ height }}>
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 1000 200"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#ffb77d" stopOpacity="1" />
            <stop offset="100%" stopColor="#ff8c00" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Gradient fill area */}
        <path
          d={`M0 200 ${points.split(', ').map((p, i) => {
            const [x, y] = p.replace('%', '').split(' ')
            return `L ${x * 10} ${y * 2}`
          }).join(' ')} L 1000 200 Z`}
          fill={`url(#${gradientId})`}
          opacity={0.3}
        />

        {/* Line */}
        <path
          d={`M0 200 ${points.split(', ').map((p, i) => {
            const [x, y] = p.replace('%', '').split(' ')
            return `L ${x * 10} ${y * 2}`
          }).join(' ')}`}
          fill="none"
          stroke="#ffb77d"
          strokeWidth="3"
          className="glow-line"
        />

        {/* Latest data point pulse */}
        {data.length > 0 && (
          <circle cx="1000" cy={((max - data[data.length - 1].value) / max) * 200} r="5" fill="#ffb77d" className="pulse-orange" />
        )}
      </svg>

      {/* Time labels */}
      <div className="absolute bottom-0 inset-x-0 flex justify-between px-2 text-[10px] text-on-surface-variant font-label opacity-50 pt-4 border-t border-white/5">
        {data.map((d, i) => (
          <span key={i}>{d.label || ''}</span>
        ))}
      </div>
    </div>
  )
}
