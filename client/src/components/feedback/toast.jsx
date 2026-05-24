import { motion, AnimatePresence } from 'framer-motion'
import GlassPanel from '@/components/ui/glass-panel'
import { cn } from '@/lib/utils'

export default function Toast({ message, type = 'info', visible, onDismiss }) {
  const icons = {
    success: 'check_circle',
    error: 'error',
    warning: 'warning',
    info: 'info',
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[100]"
        >
          <GlassPanel
            opacity="solid"
            border="primary"
            className={cn(
              'px-8 py-4 rounded-full shadow-2xl flex items-center gap-3',
              type === 'success' && 'border-green-400/40',
              type === 'error' && 'border-red-400/40',
              type === 'warning' && 'border-yellow-400/40',
            )}
          >
            <span className={cn(
              'material-symbols-outlined text-lg',
              type === 'success' && 'text-green-400',
              type === 'error' && 'text-red-400',
              type === 'warning' && 'text-yellow-400',
              type === 'info' && 'text-primary',
            )}>
              {icons[type]}
            </span>
            <span className="text-on-surface text-body-md font-medium">{message}</span>
          </GlassPanel>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
