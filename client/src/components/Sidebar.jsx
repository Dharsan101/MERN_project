import { NavLink } from 'react-router-dom'
import {
  FaHome,
  FaTasks,
  FaUserFriends,
  FaCog,
  FaChartLine
} from 'react-icons/fa'

const navItems = [
  { label: 'Dashboard', icon: FaHome, path: '/dashboard' },
  { label: 'Tasks', icon: FaTasks, path: '/dashboard' },
  { label: 'Teams', icon: FaUserFriends, path: '/dashboard' },
  { label: 'Analytics', icon: FaChartLine, path: '/dashboard' },
  { label: 'Settings', icon: FaCog, path: '/dashboard' },
]

function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-80 shrink-0 bg-slate-950 border-r border-slate-800 min-h-screen px-6 py-8">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-violet-400">TaskFlow AI</h1>
        <p className="mt-2 text-slate-400 text-sm leading-6">Manage your team, projects, and workflows in one place.</p>
      </div>

      <nav className="space-y-2 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  isActive ? 'bg-violet-500/10 text-violet-300' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          )
        })}
      </nav>

      <div className="mt-10 rounded-3xl bg-slate-900 p-5 text-slate-300 shadow-lg shadow-slate-950/20">
        <p className="text-sm text-slate-400">Pro tip</p>
        <p className="mt-3 text-sm leading-6">Use tasks and priority labels to keep deadlines visible and reduce context switching.</p>
      </div>
    </aside>
  )
}

export default Sidebar
