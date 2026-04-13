import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useAuthStore from '../../store/authStore'

const Register = () => {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' })
  const { login } = useAuthStore()
  const navigate = useNavigate()

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    login(
      { id: 'mock-new', email: form.email, firstName: form.firstName, lastName: form.lastName },
      `mock-token-${Date.now()}`
    )
    navigate('/account')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-bluum-bg-alt py-20">
      <div className="max-w-[400px] w-full mx-4">
        <div className="text-center mb-8">
          <h1 className="text-heading-2 text-bluum-text mb-2">Create Account</h1>
          <p className="text-sm text-bluum-text-secondary">Join Bluum Peptides</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-bluum-xl p-8 shadow-sm">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-bluum-text mb-1.5">First Name</label>
                <input name="firstName" value={form.firstName} onChange={handleChange} required className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm focus:outline-none focus:ring-2 focus:ring-bluum-text/15" />
              </div>
              <div>
                <label className="block text-sm font-medium text-bluum-text mb-1.5">Last Name</label>
                <input name="lastName" value={form.lastName} onChange={handleChange} required className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm focus:outline-none focus:ring-2 focus:ring-bluum-text/15" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-bluum-text mb-1.5">Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} required className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm focus:outline-none focus:ring-2 focus:ring-bluum-text/15" />
            </div>
            <div>
              <label className="block text-sm font-medium text-bluum-text mb-1.5">Password</label>
              <input name="password" type="password" value={form.password} onChange={handleChange} required minLength={6} className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm focus:outline-none focus:ring-2 focus:ring-bluum-text/15" />
            </div>
          </div>
          <button type="submit" className="w-full mt-6 py-3.5 rounded-bluum bg-bluum-text text-white font-medium text-[15px] hover:bg-bluum-accent-hover transition-colors">
            Create Account
          </button>
          <p className="text-center text-sm text-bluum-text-secondary mt-4">
            Already have an account? <Link to="/account/login" className="text-bluum-text font-medium underline underline-offset-2">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Register
