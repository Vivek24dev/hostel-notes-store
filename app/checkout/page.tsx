'use client'
import { useState } from 'react'
import { useCart } from '@/lib/cart'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CheckCircle, Loader2 } from 'lucide-react'

type FormData = { name: string; hostel: string; room: string }

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const router = useRouter()
  const [form, setForm] = useState<FormData>({ name: '', hostel: '', room: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [orderId, setOrderId] = useState('')
  const [error, setError] = useState('')

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918496958277'

  const handleSubmit = async () => {
    if (!form.name || !form.hostel || !form.room) {
      setError('Please fill in all fields.')
      return
    }
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: form.name,
          hostel: form.hostel,
          room_number: form.room,
          items,
          total_price: total,
        }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Order failed')

      setOrderId(data.id)

      // Build WhatsApp message
      const itemsList = items.map(i => `• ${i.title} x${i.quantity} (₹${i.price * i.quantity})`).join('\n')
      const msg = encodeURIComponent(
        `🛒 *New Order*\n\nName: ${form.name}\nHostel: ${form.hostel}\nRoom: ${form.room}\n\nItems:\n${itemsList}\n\nTotal: ₹${total}\nOrder ID: ${data.id}`
      )

      clearCart()
      setSuccess(true)

      // Open WhatsApp
      setTimeout(() => {
        window.open(`https://wa.me/${whatsappNumber}?text=${msg}`, '_blank')
      }, 500)
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0 && !success) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <p className="text-white/30 text-sm mb-4">Your cart is empty.</p>
        <Link href="/store" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Store
        </Link>
      </div>
    )
  }

  if (success) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center animate-fade-up">
        <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-5">
          <CheckCircle className="w-8 h-8 text-green-400" />
        </div>
        <h1 className="font-display text-3xl font-bold text-white mb-2">Order Placed!</h1>
        <p className="text-white/40 text-sm mb-1">Order ID: <span className="text-amber-400 font-mono">{orderId}</span></p>
        <p className="text-white/40 text-sm mb-8">WhatsApp opened with your order details. Send the message to confirm.</p>
        <Link href="/store" className="btn-primary inline-flex items-center gap-2">
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link href="/cart" className="inline-flex items-center gap-1.5 text-white/40 hover:text-white text-sm mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Cart
      </Link>

      <h1 className="font-display text-3xl font-bold text-white mb-6">Checkout</h1>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Form */}
        <div className="space-y-4">
          <div className="card p-5">
            <h2 className="font-semibold text-white text-sm mb-4">Delivery Details</h2>

            <div className="space-y-4">
              <div>
                <label className="label">Your Name</label>
                <input
                  className="input-field"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                />
              </div>

              <div>
                <label className="label">Hostel</label>
                <select
                  className="input-field appearance-none"
                  value={form.hostel}
                  onChange={e => setForm(p => ({ ...p, hostel: e.target.value }))}
                >
                  <option value="">Select your hostel</option>
                  <option value="Hostel 1">Hostel 1</option>
                  <option value="Hostel 2">Hostel 2</option>
                  <option value="Hostel 3">Hostel 3</option>
                </select>
              </div>

              <div>
                <label className="label">Room Number</label>
                <input
                  className="input-field"
                  placeholder="e.g. 204"
                  value={form.room}
                  onChange={e => setForm(p => ({ ...p, room: e.target.value }))}
                />
              </div>
            </div>
          </div>

          {error && (
            <p className="text-red-400 text-xs px-1">{error}</p>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Placing Order...</>
            ) : (
              'Place Order'
            )}
          </button>
        </div>

        {/* Order Summary */}
        <div className="card p-5 h-fit">
          <h2 className="font-semibold text-white text-sm mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4">
            {items.map(item => (
              <div key={item.id} className="flex justify-between items-start gap-2">
                <div>
                  <p className="text-white/70 text-xs leading-snug">{item.title}</p>
                  <p className="text-white/30 text-xs">x{item.quantity}</p>
                </div>
                <span className="text-white text-xs font-medium flex-shrink-0">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-white/5 pt-3 flex justify-between">
            <span className="text-white/50 text-sm">Total</span>
            <span className="text-amber-400 font-bold text-lg">₹{total}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
