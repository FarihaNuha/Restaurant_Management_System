import { cn } from '@/lib/utils'

export default function Pagination({ page, totalPages, total, onPageChange }) {
  if (totalPages <= 1) return null

  return (
    <div className="bg-surface-container-lowest/50 border-t border-white/5 flex justify-between items-center text-label-sm text-on-surface-variant py-4 px-8">
      <span>{total} total records</span>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange?.(page - 1)}
          disabled={page <= 1}
          className={cn(
            'p-2 rounded-lg bg-surface-container-high border border-white/10 transition-colors',
            'hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed'
          )}
        >
          <span className="material-symbols-outlined text-sm">chevron_left</span>
        </button>
        <span className="px-3">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => onPageChange?.(page + 1)}
          disabled={page >= totalPages}
          className={cn(
            'p-2 rounded-lg bg-surface-container-high border border-white/10 transition-colors',
            'hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed'
          )}
        >
          <span className="material-symbols-outlined text-sm">chevron_right</span>
        </button>
      </div>
    </div>
  )
}
