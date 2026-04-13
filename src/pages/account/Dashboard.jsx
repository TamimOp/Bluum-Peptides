import { Link, useNavigate } from 'react-router-dom'
import useAuthStore from '../../store/authStore'
import { formatPrice } from '../../lib/utils'

const mockOrders = [
  { id: '1001', date: '2024-05-15', status: 'Delivered', total: '105.00', items: 2 },
  { id: '1002', date: '2024-06-01', status: 'In Transit', total: '65.00', items: 1 },
  { id: '1003', date: '2024-06-10', status: 'Processing', total: '160.00', items: 1 },
]

const Dashboard = () => {
  const { customer, isAuthenticated, logout } = useAuthStore()
  const navigate = useNavigate()

  if (!isAuthenticated) {
    navigate('/account/login')
    return null
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-bluum-bg">
      <div className="max-w-[900px] mx-auto px-6 lg:px-10 py-10 lg:py-14">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-heading-1 text-bluum-text">My Account</h1>
            <p className="text-sm text-bluum-text-secondary mt-1">Welcome back, {customer?.firstName || 'Researcher'}</p>
          </div>
          <button onClick={handleLogout} className="text-sm text-bluum-text-secondary hover:text-bluum-text underline underline-offset-2 transition-colors">
            Log out
          </button>
        </div>

        {/* Profile */}
        <div className="bg-bluum-bg-alt rounded-bluum-lg p-6 mb-8">
          <h3 className="text-sm font-semibold text-bluum-text mb-3">Profile</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-bluum-text-muted text-xs">Name</span>
              <p className="text-bluum-text font-medium">{customer?.firstName} {customer?.lastName}</p>
            </div>
            <div>
              <span className="text-bluum-text-muted text-xs">Email</span>
              <p className="text-bluum-text font-medium">{customer?.email}</p>
            </div>
          </div>
        </div>

        {/* Orders */}
        <h3 className="text-sm font-semibold text-bluum-text mb-4">Order History</h3>
        <div className="space-y-3">
          {mockOrders.map(order => (
            <Link
              key={order.id}
              to={`/account/orders/${order.id}`}
              className="flex items-center justify-between p-5 rounded-bluum-lg bg-bluum-bg-alt/50 border border-bluum-border hover:border-bluum-text/20 transition-colors"
            >
              <div className="flex items-center gap-6">
                <div>
                  <p className="text-sm font-medium text-bluum-text">Order #BLM-{order.id}</p>
                  <p className="text-xs text-bluum-text-secondary mt-0.5">{new Date(order.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  order.status === 'Delivered' ? 'bg-green-50 text-green-700' :
                  order.status === 'In Transit' ? 'bg-blue-50 text-blue-700' :
                  'bg-amber-50 text-amber-700'
                }`}>
                  {order.status}
                </span>
                <span className="text-sm font-medium text-bluum-text">{formatPrice(order.total)}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-bluum-text-muted">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
