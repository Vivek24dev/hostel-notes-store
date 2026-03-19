'use client'
import Image from 'next/image'
import { ShoppingCart, Plus, Check } from 'lucide-react'
import { Product } from '@/lib/supabase'
import { useCart } from '@/lib/cart'
import { useState } from 'react'

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, items } = useCart()
  const [added, setAdded] = useState(false)
  const inCart = items.some(i => i.id === product.id)

  const handleAdd = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      image_url: product.image_url,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="card group hover:border-white/10 hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-40 bg-gradient-to-br from-amber-500/10 to-slate-900 overflow-hidden">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.title}
            fill
            className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl">📚</span>
          </div>
        )}
        {/* Price badge */}
        <div className="absolute top-3 right-3 bg-amber-500 text-slate-950 text-xs font-bold px-2.5 py-1 rounded-lg">
          ₹{product.price}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-white text-sm mb-1 line-clamp-2 leading-snug">
          {product.title}
        </h3>
        {product.description && (
          <p className="text-white/30 text-xs mb-3 line-clamp-2 flex-1">{product.description}</p>
        )}

        <button
          onClick={handleAdd}
          className={`mt-auto w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 active:scale-95 ${
            added || inCart
              ? 'bg-green-500/10 border border-green-500/30 text-green-400'
              : 'bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500 hover:text-slate-950'
          }`}
        >
          {added ? (
            <><Check className="w-3.5 h-3.5" /> Added!</>
          ) : inCart ? (
            <><ShoppingCart className="w-3.5 h-3.5" /> In Cart</>
          ) : (
            <><Plus className="w-3.5 h-3.5" /> Add to Cart</>
          )}
        </button>
      </div>
    </div>
  )
}
