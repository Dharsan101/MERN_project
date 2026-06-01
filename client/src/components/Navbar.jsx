import { FaSearch, FaBell, FaSignOutAlt } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('taskflow_token')
    navigate('/')
  }

  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-lg shadow-slate-950/30">
      <div>
        <p className="text-sm text-slate-400">Good morning,</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Welcome back to TaskFlow AI</h1>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative rounded-2xl bg-slate-950 border border-slate-800 px-4 py-3 w-full sm:w-auto sm:min-w-[320px]">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            placeholder="Search tasks, projects, teams"
            className="w-full bg-transparent pl-11 pr-4 text-sm text-slate-200 outline-none"
          />
        </div>

        <button className="inline-flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950 px-5 py-3 text-sm font-semibold text-slate-100 hover:bg-violet-600/10 transition">
          <FaBell className="text-slate-300" />
          Notifications
        </button>

        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-2xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-400 transition"
        >
          <FaSignOutAlt />
          Sign Out
        </button>
      </div>
    </div>
  )
}

export default Navbar
