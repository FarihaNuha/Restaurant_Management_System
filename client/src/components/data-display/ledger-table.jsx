import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GlassPanel from '@/components/ui/glass-panel'
import { cn } from '@/lib/utils'

export default function LedgerTable({
  columns,
  data,
  onRowClick,
  sortable = true,
  variant = 'default',
}) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })

  const handleSort = (key) => {
    if (!sortable) return
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }))
  }

  const sorted = [...(data || [])].sort((a, b) => {
    if (!sortConfig.key) return 0
    const aVal = a[sortConfig.key]
    const bVal = b[sortConfig.key]
    if (aVal == null) return 1
    if (bVal == null) return -1
    if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1
    if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1
    return 0
  })

  return (
    <GlassPanel className="overflow-hidden rounded-xl" opacity="medium">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-lowest/50 border-b border-white/5">
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => col.sortable !== false && handleSort(col.key)}
                  className={cn(
                    'px-8 py-5 text-label-sm text-on-surface-variant uppercase tracking-widest font-medium',
                    col.sortable !== false && sortable && 'cursor-pointer hover:text-primary transition-colors select-none'
                  )}
                >
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    {sortConfig.key === col.key && (
                      <span className="material-symbols-outlined text-sm">
                        {sortConfig.direction === 'asc' ? 'arrow_upward' : 'arrow_downward'}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-tertiary-container/10">
            <AnimatePresence>
              {sorted.map((row, i) => (
                <motion.tr
                  key={row._id || i}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => onRowClick?.(row)}
                  className={cn(
                    'transition-all duration-300 group',
                    onRowClick && 'cursor-pointer hover:bg-white/5',
                    'ledger-row hover:translate-y-[-1px]'
                  )}
                >
                  {columns.map((col) => (
                    <td key={col.key} className="px-8 py-4 text-body-md">
                      {col.render ? col.render(row) : (
                        <span className="text-on-surface">{row[col.key]}</span>
                      )}
                    </td>
                  ))}
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </GlassPanel>
  )
}

export function TableActions({ className, children }) {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      {children}
    </div>
  )
}
