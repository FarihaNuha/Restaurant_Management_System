import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export default function FAB({ icon = 'add', onClick, position = 'bottom-10 right-10', className }) {
  return (
    <motion.button
      onClick={onClick}
      className={cn(
        'fixed z-50 w-16 h-16 bg-primary text-on-primary-container rounded-full',
        'shadow-[0_10px_40px_rgba(255,183,125,0.4)] hover:shadow-[0_20px_60px_rgba(255,183,125,0.6)]',
        'flex items-center justify-center transition-all duration-300',
        'hover:scale-110 active:scale-95',
        position,
        className
      )}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="material-symbols-outlined text-3xl transition-transform group-hover:rotate-90">
        {icon}
      </span>
    </motion.button>
  )
}
