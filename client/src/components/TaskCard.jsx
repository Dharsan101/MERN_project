const statusStyles = {
  todo: 'bg-slate-800 text-slate-200',
  'in-progress': 'bg-amber-500/10 text-amber-300',
  done: 'bg-emerald-500/10 text-emerald-300',
}

const priorityStyles = {
  Low: 'bg-emerald-500/15 text-emerald-300',
  Medium: 'bg-sky-500/15 text-sky-300',
  High: 'bg-orange-500/15 text-orange-300',
  Urgent: 'bg-rose-500/15 text-rose-300',
}

function TaskCard({ title, priority, status, assignee }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <p className="mt-3 text-sm text-slate-400">{assignee ? `Assigned to ${assignee}` : 'Unassigned task'}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyles[priority] || 'bg-slate-700 text-slate-200'}`}>
          {priority}
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between text-sm text-slate-400">
        <span className={`rounded-full px-3 py-1 ${statusStyles[status] || statusStyles.todo}`}>{status}</span>
        <span>Due in 3 days</span>
      </div>
    </div>
  )
}

export default TaskCard
