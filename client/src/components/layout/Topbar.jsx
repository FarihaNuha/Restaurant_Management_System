import { useUiStore, useAuthStore } from '@/store'
import { cn } from '@/lib/utils'

export default function Topbar() {
  const toggleSidebar = useUiStore((s) => s.toggleSidebar)
  const user = useAuthStore((s) => s.user)

  return (
    <header className="bg-surface/80 backdrop-blur-[24px] border-b border-white/10 shadow-2xl shadow-black/50 sticky top-0 z-40 flex justify-between items-center px-margin-safe h-20 w-full">
      <div className="flex items-center gap-8 flex-1">
        <button
          onClick={toggleSidebar}
          className="p-2 text-on-surface-variant hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>

        <div className="relative w-full max-w-md group hidden md:block">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
            search
          </span>
          <input
            className={cn(
              'w-full bg-surface-container-low border-none rounded-full py-2.5 pl-12 pr-4',
              'focus:ring-2 focus:ring-primary/50 text-body-md transition-all',
              'neumorphic-inset'
            )}
            placeholder="Search analytics, orders, or staff..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-on-surface-variant hover:text-primary transition-colors relative">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full border-2 border-surface" />
        </button>

        <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined">apps</span>
        </button>

        <div className="h-10 w-[1px] bg-white/10 mx-1" />

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="font-bold text-on-surface leading-none text-sm">{user?.name || 'User'}</p>
            <p className="text-[10px] uppercase tracking-tighter text-primary font-bold">
              {user?.role || 'Staff'}
            </p>
          </div>
          <div className="h-10 w-10 rounded-full border-2 border-primary overflow-hidden bg-surface-container-high flex items-center justify-center">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <span className="material-symbols-outlined text-primary">person</span>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
