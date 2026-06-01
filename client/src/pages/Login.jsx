import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { loginUser } from '../api'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    if (localStorage.getItem('taskflow_token')) {
      navigate('/dashboard', { replace: true })
    }
  }, [navigate])

  const handleLogin = async (e) => {
    e.preventDefault()
    setFormError('')
    if (!email || !password) {
      setFormError('Enter email and password')
      toast.error('Enter email and password')
      return
    }

    setLoading(true)
    try {
      const response = await loginUser({ email, password })
      localStorage.setItem('taskflow_token', response.data.token)
      toast.success('Welcome back!')
      navigate('/dashboard')
    } catch (error) {
      const message = error?.response?.data?.error || 'Login failed'
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-10">
      <div className="w-full max-w-md rounded-[32px] border border-slate-800 bg-slate-900 p-10 shadow-2xl shadow-slate-950/60">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-violet-400">TaskFlow AI</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">Sign in to your workspace</h1>
          <p className="mt-3 text-slate-400">Securely access your projects and taskboard.</p>
        </div>

        <form className="space-y-5" onSubmit={handleLogin}>
          <label className="block text-sm font-medium text-slate-300">Email</label>
          <input
            value={email}
            onChange={(e) => {
              setFormError('')
              setEmail(e.target.value)
            }}
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-white outline-none ring-1 ring-transparent transition focus:ring-violet-500"
          />

          <label className="block text-sm font-medium text-slate-300">Password</label>
          <input
            value={password}
            onChange={(e) => {
              setFormError('')
              setPassword(e.target.value)
            }}
            type="password"
            placeholder="Enter password"
            className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-white outline-none ring-1 ring-transparent transition focus:ring-violet-500"
          />

          {formError && <p className="text-sm text-rose-400">{formError}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-3xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          New to TaskFlow AI?
          <Link to="/register" className="font-semibold text-violet-400 hover:text-violet-300 ml-1">
            Create account
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login
