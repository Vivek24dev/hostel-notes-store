'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminSidebar from '@/components/AdminSidebar'
import { Order } from '@/lib/supabase'
import { RefreshCw, ChevronDown, Package, Clock } from 'lucide-react'

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)
  const router = useRouter()

  const getAdminKey = () => {
    if (typeof window !== 'undefined') return sessionStorage.getItem('admin_key') || ''
    return ''
  }

  const fetchOrders = async () => {
    const key = getAdminKey()
    if (!key) { router.push('/admin/login'); return }
    setLoading(true)
    try {
      const res = await fetch('/api/orders', { headers: { 'x-admin-key': key } })
      if (res.status === 401) { router.push('/admin/login'); return }
      const data = await res.json()
      setOrders(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchOrders() }, [])

  const updateStatus = async (id: string, status: string) => {
    setUpdating(id)
    await fetch(`/api/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'x-admin-key': getAdminKey() },
      body: JSON.stringify({ status }),
    })
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: status as any } : o))
    setUpdating(null)
  }

  const pendingCount = orders.filter(o => o.status === 'Pending').length

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 p-6 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Orders</h1>
            <p className="text-white/30 text-sm mt-0.5">
              {orders.length} total · <span className="text-amber-400">{pendingCount} pending</span>
            </p>
          </div>
          <button
            onClick={fetchOrders}
            disabled={loading}
            className="flex items-center gap-2 btn-outline text-xs py-2 px-3"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <RefreshCw className="w-5 h-5 text-white/20 animate-spin" />
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-10 h-10 text-white/10 mx-auto mb-3" />
            <p className="text-white/30 text-sm">No orders yet</p>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left px-4 py-3 text-white/30 text-xs font-medium uppercase tracking-wider">Order ID</th>
                    <th className="text-left px-4 py-3 text-white/30 text-xs font-medium uppercase tracking-wider">Customer</th>
                    <th className="text-left px-4 py-3 text-white/30 text-xs font-medium uppercase tracking-wider">Location</th>
                    <th className="text-left px-4 py-3 text-white/30 text-xs font-medium uppercase tracking-wider">Items</th>
                    <th className="text-left px-4 py-3 text-white/30 text-xs font-medium uppercase tracking-wider">Total</th>
                    <th className="text-left px-4 py-3 text-white/30 text-xs font-medium uppercase tracking-wider">Date</th>
                    <th className="text-left px-4 py-3 text-white/30 text-xs font-medium uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, i) => (
                    <tr key={order.id} className={`border-b border-white/5 hover:bg-white/2 transition-colors ${i % 2 === 0 ? '' : 'bg-white/[0.01]'}`}>
                      <td className="px-4 py-3">
                        <span className="font-mono text-xs text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                          #{order.id}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-white/80 font-medium">{order.customer_name}</td>
                      <td className="px-4 py-3">
                        <p className="text-white/60 text-xs">{order.hostel}</p>
                        <p className="text-white/30 text-xs">Room {order.room_number}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="max-w-[180px]">
                          {order.items.map((item, idx) => (
                            <p key={idx} className="text-white/50 text-xs truncate">
                              {item.title} x{item.quantity}
                            </p>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-white font-semibold">₹{order.total_price}</td>
                      <td className="px-4 py-3 text-white/40 text-xs whitespace-nowrap">
                        {new Date(order.created_at).toLocaleDateString('en-IN', {
                          day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                        })}
                      </td>
                      <td className="px-4 py-3">
                        <div className="relative">
                          <select
                            value={order.status}
                            onChange={e => updateStatus(order.id, e.target.value)}
                            disabled={updating === order.id}
                            className={`appearance-none text-xs font-medium px-2.5 py-1.5 pr-6 rounded-lg border transition-all cursor-pointer outline-none ${
                              order.status === 'Delivered'
                                ? 'bg-green-500/10 border-green-500/30 text-green-400'
                                : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                            }`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                          <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 pointer-events-none opacity-50" />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
