import { motion, AnimatePresence } from 'framer-motion'
import GlassPanel from '@/components/ui/glass-panel'
import { cn } from '@/lib/utils'

export default function SlideOver({
  open,
  onClose,
  children,
  title,
  side = 'right',
  width = 'w-96',
}) {
  const sideVariants = {
    right: { initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' } },
    left: { initial: { x: '-100%' }, animate: { x: 0 }, exit: { x: '-100%' } },
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50"
            onClick={onClose}
          />
          <motion.div
            initial={sideVariants[side].initial}
            animate={sideVariants[side].animate}
            exit={sideVariants[side].exit}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
            className={cn(
              'fixed top-0 bottom-0 z-50',
              side === 'right' ? 'right-0' : 'left-0',
              width
            )}
          >
            <GlassPanel opacity="solid" className="h-full rounded-none border-0 p-8 overflow-y-auto custom-scrollbar">
              {title && (
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-headline text-headline-md text-on-surface">{title}</h2>
                  <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface transition-colors">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
              )}
              {children}
            </GlassPanel>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
