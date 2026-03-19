import { supabase } from '@/lib/supabase'
import ProductCard from '@/components/ProductCard'
import { BookOpen } from 'lucide-react'

export const revalidate = 60

export default async function StorePage() {
  const { data: products, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-amber-400 text-xs font-medium uppercase tracking-wider mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          All Study Materials
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Notes Store
        </h1>
        <p className="text-white/40 text-sm mt-1">
          {products?.length || 0} products available · Delivered to your hostel room
        </p>
      </div>

      {/* Grid */}
      {error ? (
        <div className="text-center py-16">
          <p className="text-white/30 text-sm">Could not load products. Check your Supabase config.</p>
        </div>
      ) : !products || products.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">📭</div>
          <p className="text-white/40 text-sm">No notes added yet. Check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
