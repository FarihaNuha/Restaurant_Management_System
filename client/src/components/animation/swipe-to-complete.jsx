import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export default function SwipeToComplete({ onComplete, children, threshold = 180 }) {
  const [dragX, setDragX] = useState(0)
  const [completed, setCompleted] = useState(false)
  const ref = useRef(null)

  const handleDrag = (_, info) => {
    const x = Math.max(0, info.offsetX)
    setDragX(x)
  }

  const handleDragEnd = (_, info) => {
    if (info.offsetX > threshold) {
      setCompleted(true)
      onComplete?.()
    } else {
      setDragX(0)
    }
  }

  if (completed) return null

  return (
    <div ref={ref} className="relative overflow-hidden rounded-lg">
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/5 flex items-center"
        style={{ width: `${dragX}px` }}
      />
      <motion.div
        drag="x"
        dragConstraints={ref}
        dragElastic={0.1}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        animate={{ x: dragX }}
        className={cn(
          'relative cursor-grab active:cursor-grabbing',
          'bg-gradient-to-r from-primary/10 via-primary/5 to-transparent',
          'p-4 text-center font-label text-label-sm font-bold uppercase tracking-[0.2em]',
          'transition-colors duration-300'
        )}
      >
        <span className="flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
            double_arrow
          </span>
          Swipe to Complete
        </span>
      </motion.div>
      {children}
    </div>
  )
}
