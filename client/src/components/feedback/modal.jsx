import { motion, AnimatePresence } from 'framer-motion'
import GlassPanel from '@/components/ui/glass-panel'
import { cn } from '@/lib/utils'

export default function Modal({
  open,
  onClose,
  children,
  title,
  size = 'md',
  variant = 'default',
}) {
  const widths = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    full: 'max-w-4xl',
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={cn('relative w-full', widths[size] || widths.md)}
          >
            {variant === 'receipt' ? (
              <GlassPanel opacity="solid" className="rounded-3xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)] border border-white/10">
                {title && (
                  <div className="bg-primary text-on-primary p-8 text-center">
                    <h2 className="font-headline text-headline-md">{title}</h2>
                  </div>
                )}
                <div className="p-8 bg-surface-container-low">
                  {children}
                </div>
              </GlassPanel>
            ) : (
              <GlassPanel className="rounded-2xl shadow-2xl shadow-black border border-white/10 p-8">
                {title && (
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-headline text-headline-md text-on-surface">{title}</h2>
                    <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface transition-colors">
                      <span className="material-symbols-outlined">close</span>
                    </button>
                  </div>
                )}
                {children}
              </GlassPanel>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
