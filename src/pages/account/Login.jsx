import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useAuthStore from '../../store/authStore'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    // Mock login
    login(
      { id: 'mock-1', email, firstName: 'Research', lastName: 'User' },
      `mock-token-${Date.now()}`
    )
    navigate('/account')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-bluum-bg-alt py-20">
      <div className="max-w-[400px] w-full mx-4">
        <div className="text-center mb-8">
          <h1 className="text-heading-2 text-bluum-text mb-2">Login</h1>
          <p className="text-sm text-bluum-text-secondary">Welcome back to Bluum Peptides</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-bluum-xl p-8 shadow-sm">
          {error && (
            <div className="mb-4 p-3 rounded-bluum bg-red-50 text-xs text-red-700">{error}</div>
          )}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-bluum-text mb-1.5">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm focus:outline-none focus:ring-2 focus:ring-bluum-text/15" />
            </div>
            <div>
              <label className="block text-sm font-medium text-bluum-text mb-1.5">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm focus:outline-none focus:ring-2 focus:ring-bluum-text/15" />
            </div>
          </div>
          <button type="submit" className="w-full mt-6 py-3.5 rounded-bluum bg-bluum-text text-white font-medium text-[15px] hover:bg-bluum-accent-hover transition-colors">
            Sign In
          </button>
          <p className="text-center text-sm text-bluum-text-secondary mt-4">
            Don't have an account? <Link to="/account/register" className="text-bluum-text font-medium underline underline-offset-2">Create one</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login
