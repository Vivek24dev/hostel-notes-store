'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/lib/cart'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQty, total } = useCart()

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-12 h-12 text-white/10 mx-auto mb-4" />
        <h1 className="font-display text-2xl font-bold text-white mb-2">Your cart is empty</h1>
        <p className="text-white/30 text-sm mb-6">Add some notes to get started</p>
        <Link href="/store" className="btn-primary inline-flex items-center gap-2">
          Browse Notes <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-white mb-6">Your Cart</h1>

      {/* Items */}
      <div className="space-y-3 mb-6">
        {items.map(item => (
          <div key={item.id} className="card p-4 flex items-center gap-4">
            {/* Image */}
            <div className="w-14 h-14 rounded-xl overflow-hidden bg-amber-500/10 flex-shrink-0 relative">
              {item.image_url ? (
                <Image src={item.image_url} alt={item.title} fill className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xl">📚</div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{item.title}</p>
              <p className="text-amber-400 text-sm font-semibold mt-0.5">₹{item.price}</p>
            </div>

            {/* Qty Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQty(item.id, item.quantity - 1)}
                className="w-7 h-7 rounded-lg border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
              >
                <Minus className="w-3 h-3 text-white/60" />
              </button>
              <span className="text-white text-sm w-5 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQty(item.id, item.quantity + 1)}
                className="w-7 h-7 rounded-lg border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
              >
                <Plus className="w-3 h-3 text-white/60" />
              </button>
            </div>

            {/* Remove */}
            <button
              onClick={() => removeItem(item.id)}
              className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors"
            >
              <Trash2 className="w-4 h-4 text-white/20 hover:text-red-400 transition-colors" />
            </button>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="card p-5">
        <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/5">
          <span className="text-white/50 text-sm">Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
          <span className="text-white font-semibold">₹{total}</span>
        </div>
        <div className="flex justify-between items-center mb-5">
          <span className="text-white/50 text-sm">Delivery</span>
          <span className="text-green-400 text-sm font-medium">Free</span>
        </div>
        <Link href="/checkout" className="btn-primary w-full flex items-center justify-center gap-2 py-3">
          Proceed to Checkout <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  )
}
