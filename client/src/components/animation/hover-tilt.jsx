import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function HoverTilt({ children, className, maxTilt = 10, perspective = 1000 }) {
  const ref = useRef(null)
  const [rotate, setRotate] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    setRotate({
      x: (y - centerY) / 20,
      y: (centerX - x) / 20,
    })
  }

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 })
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: rotate.x,
        rotateY: rotate.y,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      style={{ perspective, transformStyle: 'preserve-3d' }}
    >
      {children}
    </motion.div>
  )
}
