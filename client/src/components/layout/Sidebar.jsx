import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { useUiStore } from '@/store'
import { ROUTES } from '@/router/routes'

const navItems = [
  { to: ROUTES.DASHBOARD, icon: 'dashboard', label: 'Dashboard' },
  { to: ROUTES.MENU, icon: 'restaurant_menu', label: 'Menu Manager' },
  { to: ROUTES.ORDERS, icon: 'receipt_long', label: 'Orders' },
  { to: ROUTES.RESERVATIONS, icon: 'table_restaurant', label: 'Floor Plan' },
  { to: ROUTES.KITCHEN, icon: 'local_fire_department', label: 'Live Kitchen' },
  { to: ROUTES.INVENTORY, icon: 'inventory_2', label: 'Inventory' },
  { to: ROUTES.STAFF, icon: 'badge', label: 'Staff Registry' },
  { to: ROUTES.SETTINGS, icon: 'settings', label: 'Settings' },
]

export default function Sidebar() {
  const sidebarOpen = useUiStore((s) => s.sidebarOpen)

  return (
    <aside
      className={cn(
        'h-screen sticky left-0 top-0 border-r border-white/10 bg-surface-container-lowest/90 backdrop-blur-[40px] flex flex-col py-8 z-50 transition-all duration-300',
        sidebarOpen ? 'w-72' : 'w-20'
      )}
    >
      <div className={cn('px-8 mb-12', !sidebarOpen && 'px-4 text-center')}>
        <h1 className={cn(
          'font-headline text-headline-md text-primary font-black tracking-tighter transition-all',
          !sidebarOpen && 'text-sm'
        )}>
          {sidebarOpen ? 'Epicure' : 'E'}
        </h1>
        {sidebarOpen && (
          <p className="text-on-surface-variant font-label uppercase tracking-widest text-[10px] mt-1">
            Michelin Edition
          </p>
        )}
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 group',
                isActive
                  ? 'bg-primary/20 text-primary shadow-[inset_0_0_15px_rgba(255,183,125,0.2)]'
                  : 'text-on-surface-variant hover:bg-white/5 hover:text-primary hover:translate-x-1'
              )
            }
          >
            <span className="material-symbols-outlined text-xl">{item.icon}</span>
            {sidebarOpen && <span className="font-body text-body-md">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 mt-auto space-y-1">
        <NavLink
          to={ROUTES.LOGOUT}
          className="flex items-center gap-4 px-4 py-3 rounded-lg text-error/70 hover:text-error hover:bg-white/5 transition-all group"
        >
          <span className="material-symbols-outlined text-xl">logout</span>
          {sidebarOpen && <span className="font-body text-body-md">Sign Out</span>}
        </NavLink>
      </div>
    </aside>
  )
}
