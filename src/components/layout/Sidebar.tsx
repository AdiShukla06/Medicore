import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '@/features/auth/useAuth'

interface NavItem {
  to: string
  icon: string
  label: string
}

const navItems: NavItem[] = [
  { to: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { to: '/analytics', icon: 'analytics', label: 'Analytics' },
  { to: '/patients', icon: 'group', label: 'Patients' },
  { to: '/reports', icon: 'description', label: 'Reports' },
  { to: '/settings', icon: 'settings', label: 'Settings' },
]

export function Sidebar() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <nav className="fixed left-0 top-0 h-screen w-[260px] z-50 bg-[#FAF9F6] border-r border-outline-variant/30 flex flex-col py-6">
      {/* Logo */}
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary-container text-white flex items-center justify-center shadow-sm flex-shrink-0">
          <span
            className="material-symbols-outlined text-xl"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            medical_services
          </span>
        </div>
        <div>
          <h1 className="text-[18px] font-bold tracking-tight text-on-surface font-h3-bold leading-tight">MediCore</h1>
          <p className="text-on-surface-variant font-label-caps text-label-caps mt-0.5 uppercase tracking-wider">Enterprise Health</p>
        </div>
      </div>

      {/* Nav Links */}
      <div className="flex-1 overflow-y-auto px-4 space-y-1">
        {navItems.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive
                ? 'flex items-center gap-3 px-4 py-3 bg-primary-container/10 text-primary-container rounded-xl font-pill-callout text-pill-callout transition-all'
                : 'flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/40 rounded-xl font-body-main text-body-main transition-all'
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className="material-symbols-outlined text-[22px]"
                  style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {icon}
                </span>
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>

      {/* Bottom section */}
      <div className="mt-auto px-4 space-y-1">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/40 rounded-xl font-body-main text-body-main transition-all">
          <span className="material-symbols-outlined text-[22px]">help</span>
          <span>Help &amp; Support</span>
        </button>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-error/70 hover:text-error hover:bg-error/5 rounded-xl font-body-main text-body-main transition-all"
        >
          <span className="material-symbols-outlined text-[22px]">logout</span>
          <span>Sign Out</span>
        </button>
      </div>
    </nav>
  )
}
