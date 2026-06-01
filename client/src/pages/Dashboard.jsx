import { useEffect, useMemo, useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import TaskCard from '../components/TaskCard'
import { FaCircleNotch, FaClipboardList, FaRocket } from 'react-icons/fa'
import { createTask, fetchTasks } from '../api'

const initialTaskList = [
  {
    title: 'Design login experience',
    priority: 'High',
    status: 'todo',
    assignee: 'Mira'
  },
  {
    title: 'Build auth API',
    priority: 'Medium',
    status: 'in-progress',
    assignee: 'Noah'
  },
  {
    title: 'Launch marketing page',
    priority: 'Low',
    status: 'done',
    assignee: 'Aria'
  },
  {
    title: 'Review sprint backlog',
    priority: 'High',
    status: 'todo',
    assignee: 'Liam'
  },
]

const defaultTask = {
  title: '',
  priority: 'Medium',
  status: 'todo',
  assignee: '',
  description: '',
}

function Dashboard() {
  const [taskList, setTaskList] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [newTask, setNewTask] = useState(defaultTask)
  const [loadingTasks, setLoadingTasks] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const response = await fetchTasks()
        setTaskList(response.data || [])
      } catch (err) {
        console.error('Failed to load tasks', err)
        setErrorMessage('Unable to load tasks from server. Showing sample tasks instead.')
        setTaskList(initialTaskList)
      } finally {
        setLoadingTasks(false)
      }
    }

    loadTasks()
  }, [])

  const stats = useMemo(() => {
    const total = taskList.length
    const completed = taskList.filter((task) => task.status === 'done').length
    const inProgress = taskList.filter((task) => task.status === 'in-progress').length
    const todo = taskList.filter((task) => task.status === 'todo').length
    return { total, completed, inProgress, todo }
  }, [taskList])

  const handleTaskChange = (field, value) => {
    setNewTask((prev) => ({ ...prev, [field]: value }))
  }

  const handleCreateTask = async (event) => {
    event.preventDefault()

    if (!newTask.title.trim()) {
      setErrorMessage('Task title is required.')
      return
    }

    try {
      const response = await createTask(newTask)
      setTaskList((prev) => [response.data, ...prev])
      setNewTask(defaultTask)
      setShowModal(false)
      setErrorMessage('')
    } catch (err) {
      console.error('Create task failed', err)
      setErrorMessage('Unable to save task to the server.')
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="lg:flex">
        <Sidebar />
        <main className="flex-1 p-6 lg:p-8">
          <Navbar />

          <section className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-3">
                <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/30">
                  <div className="flex items-center gap-3 text-violet-400">
                    <FaClipboardList className="h-5 w-5" />
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Total tasks</p>
                  </div>
                  <p className="mt-5 text-4xl font-semibold text-white">{stats.total}</p>
                  <p className="mt-3 text-sm text-slate-400">Tasks currently in your workflow.</p>
                </article>

                <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/30">
                  <div className="flex items-center gap-3 text-emerald-400">
                    <FaCircleNotch className="h-5 w-5" />
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">In progress</p>
                  </div>
                  <p className="mt-5 text-4xl font-semibold text-white">{stats.inProgress}</p>
                  <p className="mt-3 text-sm text-slate-400">Tasks currently being worked on.</p>
                </article>

                <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/30">
                  <div className="flex items-center gap-3 text-green-400">
                    <FaRocket className="h-5 w-5" />
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Completed</p>
                  </div>
                  <p className="mt-5 text-4xl font-semibold text-white">{stats.completed}</p>
                  <p className="mt-3 text-sm text-slate-400">Tasks finished this sprint.</p>
                </article>
              </div>

              <div className="rounded-[40px] border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/30">
                <div className="flex items-center justify-between gap-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Quick overview</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">Team progress</h2>
                  </div>
                  <span className="rounded-full bg-violet-500/10 px-4 py-2 text-sm text-violet-300">Updated 4 minutes ago</span>
                </div>

                <div className="mt-8 grid gap-4 lg:grid-cols-3">
                  <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
                    <p className="text-sm text-slate-400">Backlog</p>
                    <p className="mt-4 text-3xl font-semibold text-white">{stats.todo}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
                    <p className="text-sm text-slate-400">Delivery pace</p>
                    <p className="mt-4 text-3xl font-semibold text-white">87%</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
                    <p className="text-sm text-slate-400">Active team</p>
                    <p className="mt-4 text-3xl font-semibold text-white">5 members</p>
                  </div>
                </div>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-[40px] border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/30">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Upcoming deadlines</p>
                <div className="mt-6 space-y-4">
                  <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                    <p className="text-sm text-slate-400">Design review</p>
                    <p className="mt-2 font-semibold text-white">Today at 3:00 PM</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                    <p className="text-sm text-slate-400">Sprint planning</p>
                    <p className="mt-2 font-semibold text-white">Friday at 11:00 AM</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[40px] border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/30">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Team activity</p>
                <div className="mt-6 space-y-4">
                  <div className="rounded-3xl bg-slate-950 p-4">
                    <p className="text-sm text-slate-400">Mira moved a task to In Progress</p>
                    <p className="mt-2 text-xs text-slate-500">2 minutes ago</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950 p-4">
                    <p className="text-sm text-slate-400">Noah completed API definitions</p>
                    <p className="mt-2 text-xs text-slate-500">1 hour ago</p>
                  </div>
                </div>
              </div>
            </aside>
          </section>

          <section className="mt-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Recent tasks</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Work board</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="inline-flex items-center justify-center rounded-3xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-violet-500/20 hover:bg-violet-400 transition"
              >
                Create a task
              </button>
            </div>

            {errorMessage && (
              <div className="mt-6 rounded-3xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
                {errorMessage}
              </div>
            )}

            <div className="mt-6">
              {loadingTasks ? (
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-10 text-center text-slate-400">Loading tasks…</div>
              ) : (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {taskList.map((task, index) => (
                    <TaskCard key={task._id || index} {...task} />
                  ))}
                </div>
              )}
            </div>
          </section>

          {showModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 px-4 py-6">
              <div className="w-full max-w-2xl rounded-[32px] border border-slate-800 bg-slate-900 p-8 shadow-2xl shadow-slate-950/40">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold text-white">Create new task</h2>
                    <p className="mt-2 text-sm text-slate-400">Add a task to your board instantly.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 transition"
                  >
                    Close
                  </button>
                </div>

                <form onSubmit={handleCreateTask} className="mt-8 space-y-5">
                  <div className="grid gap-4 lg:grid-cols-2">
                    <label className="block">
                      <span className="text-sm font-medium text-slate-300">Task title</span>
                      <input
                        value={newTask.title}
                        onChange={(event) => handleTaskChange('title', event.target.value)}
                        className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-400"
                        placeholder="E.g. Refine onboarding flow"
                      />
                    </label>

                    <label className="block">
                      <span className="text-sm font-medium text-slate-300">Assignee</span>
                      <input
                        value={newTask.assignee}
                        onChange={(event) => handleTaskChange('assignee', event.target.value)}
                        className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-400"
                        placeholder="E.g. Sara"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-3">
                    <label className="block">
                      <span className="text-sm font-medium text-slate-300">Priority</span>
                      <select
                        value={newTask.priority}
                        onChange={(event) => handleTaskChange('priority', event.target.value)}
                        className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-400"
                      >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                        <option>Urgent</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="text-sm font-medium text-slate-300">Status</span>
                      <select
                        value={newTask.status}
                        onChange={(event) => handleTaskChange('status', event.target.value)}
                        className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-400"
                      >
                        <option value="todo">To do</option>
                        <option value="in-progress">In progress</option>
                        <option value="done">Done</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="text-sm font-medium text-slate-300">Description</span>
                      <input
                        value={newTask.description}
                        onChange={(event) => handleTaskChange('description', event.target.value)}
                        className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-400"
                        placeholder="Optional task details"
                      />
                    </label>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="rounded-3xl border border-slate-700 bg-slate-950 px-6 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-900 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-3xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-violet-500/20 hover:bg-violet-400 transition"
                    >
                      Add task
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default Dashboard
