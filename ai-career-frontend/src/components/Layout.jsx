import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Briefcase,
  User,
  LogOut,
  Menu,
  X,
  Sparkles,
  ChevronRight,
  BookOpen,
  BrainCircuit
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import clsx from 'clsx'

const NAV_ITEMS = [
  {
    to: '/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
  },
  {
    to: '/chat',
    icon: MessageSquare,
    label: 'Career Chat',
    badge: 'AI',
  },
  {
    to: '/resume',
    icon: FileText,
    label: 'Resume Analyzer',
  },
  {
    to: "/interview",
    icon: BrainCircuit,
    label: "Interview Prep",
    badge: "AI",
  },
  {
    to: '/jobs',
    icon: Briefcase,
    label: 'Job Matches',
  },
  {
    to: '/roadmap',
    icon: BookOpen,
    label: 'Learning Roadmap',
  },
  {
    to: '/cover-letter',
    icon: FileText,
    label: 'Cover Letter',
  },
  {
    to: '/profile',
    icon: User,
    label: 'Profile',
  },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  const initials =
      `${user?.firstName?.[0] ?? ''}${user?.lastName?.[0] ?? ''}`.toUpperCase() ||
      'U'

  return (
      <div className="flex h-screen bg-navy-900 overflow-hidden">
        {/* Mobile overlay */}
        {sidebarOpen && (
            <div
                className="fixed inset-0 bg-black/60 z-20 lg:hidden"
                onClick={() => setSidebarOpen(false)}
            />
        )}

        {/* Sidebar */}
        <aside
            className={clsx(
                'fixed lg:static inset-y-0 left-0 z-30 w-64 bg-navy-800 border-r border-navy-600',
                'flex flex-col transition-transform duration-300',
                sidebarOpen
                    ? 'translate-x-0'
                    : '-translate-x-full lg:translate-x-0'
            )}
        >
          {/* Logo */}
          <div className="flex items-center gap-3 px-5 py-5 border-b border-navy-600">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-ai-500 flex items-center justify-center shadow-md shadow-brand-500/30 flex-shrink-0">
              <Sparkles size={18} className="text-white" />
            </div>

            <div>
              <p className="text-white font-semibold text-sm leading-tight">
                AI Career
              </p>
              <p className="text-slate-500 text-xs">
                Assistant Platform
              </p>
            </div>

            <button
                className="ml-auto lg:hidden text-slate-400 hover:text-white"
                onClick={() => setSidebarOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest px-3 mb-3">
              Main Menu
            </p>

            {NAV_ITEMS.map(
                ({ to, icon: Icon, label, badge }) => (
                    <NavLink
                        key={to}
                        to={to}
                        onClick={() => setSidebarOpen(false)}
                        className={({ isActive }) =>
                            clsx(
                                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group',
                                isActive
                                    ? 'bg-brand-500/15 text-brand-400 border border-brand-500/25'
                                    : 'text-slate-400 hover:text-white hover:bg-navy-700'
                            )
                        }
                    >
                      {({ isActive }) => (
                          <>
                            <Icon
                                size={18}
                                className={
                                  isActive
                                      ? 'text-brand-400'
                                      : 'text-slate-500 group-hover:text-slate-300'
                                }
                            />

                            <span className="flex-1">
                      {label}
                    </span>

                            {badge && (
                                <span className="badge-blue text-[10px] px-1.5 py-0">
                        {badge}
                      </span>
                            )}

                            {isActive && (
                                <ChevronRight
                                    size={14}
                                    className="text-brand-400"
                                />
                            )}
                          </>
                      )}
                    </NavLink>
                )
            )}
          </nav>

          {/* User footer */}
          <div className="p-3 border-t border-navy-600">
            <button
                onClick={() => navigate('/profile')}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-navy-700 transition-colors text-left"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-ai-500 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                {initials}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {user?.firstName} {user?.lastName}
                </p>

                <p className="text-xs text-slate-500 truncate">
                  {user?.email}
                </p>
              </div>
            </button>

            <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-3 py-2.5 mt-1 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all text-sm"
            >
              <LogOut size={16} />
              Sign out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Mobile topbar */}
          <header className="lg:hidden flex items-center gap-3 px-4 py-3 border-b border-navy-600 bg-navy-800">
            <button
                onClick={() => setSidebarOpen(true)}
                className="text-slate-400 hover:text-white p-1"
            >
              <Menu size={22} />
            </button>

            <div className="flex items-center gap-2">
              <Sparkles
                  size={16}
                  className="text-brand-400"
              />

              <span className="text-white font-semibold text-sm">
              AI Career Assistant
            </span>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto">
            <Outlet />
          </main>
        </div>
      </div>
  )
}