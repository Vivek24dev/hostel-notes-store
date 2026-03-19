'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingCart, BookOpen, Menu, X } from 'lucide-react'
import { useCart } from '@/lib/cart'
import { useState } from 'react'

export default function Navbar() {
  const { count } = useCart()
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  // Don't show nav in admin
  if (pathname.startsWith('/admin')) return null

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
            <BookOpen className="w-4 h-4 text-amber-400" />
          </div>
          <span className="font-display text-base font-semibold text-white">
            Notes<span className="text-amber-400">Store</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden sm:flex items-center gap-6">
          <Link href="/" className={`text-sm transition-colors ${pathname === '/' ? 'text-white' : 'text-white/50 hover:text-white'}`}>
            Home
          </Link>
          <Link href="/store" className={`text-sm transition-colors ${pathname === '/store' ? 'text-white' : 'text-white/50 hover:text-white'}`}>
            Store
          </Link>
        </div>

        {/* Cart + Mobile Menu */}
        <div className="flex items-center gap-2">
          <Link href="/cart" className="relative p-2 rounded-xl hover:bg-white/5 transition-colors">
            <ShoppingCart className="w-5 h-5 text-white/70" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-amber-500 text-slate-950 text-[10px] font-bold rounded-full flex items-center justify-center">
                {count > 9 ? '9+' : count}
              </span>
            )}
          </Link>

          <button
            className="sm:hidden p-2 rounded-xl hover:bg-white/5 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5 text-white/70" /> : <Menu className="w-5 h-5 text-white/70" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="sm:hidden border-t border-white/5 bg-slate-950/95 px-4 py-3 flex flex-col gap-1">
          <Link href="/" onClick={() => setMobileOpen(false)} className="py-2.5 text-sm text-white/70 hover:text-white transition-colors">Home</Link>
          <Link href="/store" onClick={() => setMobileOpen(false)} className="py-2.5 text-sm text-white/70 hover:text-white transition-colors">Store</Link>
        </div>
      )}
    </nav>
  )
}
