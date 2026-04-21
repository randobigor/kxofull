import { NavLink } from 'react-router-dom'
import { UserRound } from 'lucide-react'
import { cn } from '@/lib/utils'

const TABS = [
  { to: '/schedule', label: 'Расписание' },
  { to: '/reports', label: 'Отчеты' },
  { to: '/clients', label: 'Клиенты' },
  { to: '/employees', label: 'Сотрудники' },
  { to: '/references', label: 'Справочники' },
  { to: '/kho', label: 'КХО' },
]

export default function Header() {
  return (
    <header className="h-16 w-full bg-white border-b border-border flex items-center justify-between px-6">
      <NavLink to="/" className="shrink-0" aria-label="7.62">
        <img src="/logo.png" alt="7.62" className="h-11 w-auto" />
      </NavLink>

      <nav className="flex items-end h-full">
        <ul className="flex gap-2 px-1 h-full items-stretch">
          {TABS.map((tab) => (
            <li key={tab.to} className="flex">
              <NavLink
                to={tab.to}
                className={({ isActive }) =>
                  cn(
                    'flex items-center justify-center px-3 text-base text-muted-foreground transition-colors hover:text-foreground',
                    isActive && 'text-primary border-b-2 border-primary',
                  )
                }
              >
                {tab.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <NavLink
          to="/me"
          aria-label="Мой профиль"
          className="ml-4 h-10 w-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-muted/70 transition-colors"
        >
          <UserRound className="size-5" />
        </NavLink>
      </nav>
    </header>
  )
}
