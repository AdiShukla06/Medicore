import { useAppSelector } from '@/hooks/useAppDispatch'

interface TopBarProps {
  title: string
  badge?: string
  subtitle?: string
}

export function TopBar({ title, badge, subtitle }: TopBarProps) {
  const user = useAppSelector((s) => s.auth.user)

  const initials = user?.displayName
    ? user.displayName.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : user?.email?.[0]?.toUpperCase() ?? 'A'

  const displayName = user?.displayName ?? user?.email?.split('@')[0] ?? 'Admin'

  return (
    <header className="fixed top-0 right-0 h-[72px] w-[calc(100%-260px)] z-40 bg-white/80 backdrop-blur-md border-b border-outline-variant/20 flex justify-between items-center px-10">
      {/* Page Title */}
      <div>
        <h2 className="font-h1-editorial text-[28px] text-on-surface flex items-center gap-3 leading-tight">
          {title}
          {badge && (
            <span className="bg-brand-dark text-white px-4 py-1 rounded-full font-pill-callout text-[13px] tracking-wide inline-flex items-center translate-y-0.5">
              {badge}
            </span>
          )}
        </h2>
        {subtitle && <p className="font-body-main text-[13px] text-on-surface-variant mt-0.5">{subtitle}</p>}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden lg:block">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
            search
          </span>
          <input
            type="text"
            placeholder="Search patients, reports..."
            className="w-64 pl-11 pr-4 py-2.5 bg-surface-container-low/60 border-none rounded-full font-body-main text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container/30 transition-all placeholder:text-on-surface-variant/60"
          />
        </div>

        {/* Notification bell */}
        <button className="relative w-10 h-10 flex items-center justify-center text-on-surface-variant hover:bg-surface-variant/50 rounded-full transition-colors">
          <span className="material-symbols-outlined text-[22px]">notifications</span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full ring-2 ring-white" />
        </button>

        {/* Avatar */}
        <div className="flex items-center gap-3 pl-4 border-l border-outline-variant/30 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {initials}
          </div>
          <span className="hidden xl:block font-pill-callout text-pill-callout text-on-surface">{displayName}</span>
        </div>
      </div>
    </header>
  )
}
