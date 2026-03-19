'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminSidebar from '@/components/AdminSidebar'
import { Product } from '@/lib/supabase'
import { Plus, Pencil, Trash2, X, Loader2, Package } from 'lucide-react'
import Image from 'next/image'

type FormState = { title: string; price: string; description: string; image_url: string }
const empty: FormState = { title: '', price: '', description: '', image_url: '' }

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>(empty)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [error, setError] = useState('')
  const router = useRouter()

  const getKey = () => typeof window !== 'undefined' ? sessionStorage.getItem('admin_key') || '' : ''

  const fetchProducts = async () => {
    const key = getKey()
    if (!key) { router.push('/admin/login'); return }
    setLoading(true)
    try {
      const res = await fetch('/api/products')
      setProducts(await res.json())
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchProducts() }, [])

  const openAdd = () => { setEditId(null); setForm(empty); setError(''); setShowModal(true) }
  const openEdit = (p: Product) => {
    setEditId(p.id)
    setForm({ title: p.title, price: String(p.price), description: p.description || '', image_url: p.image_url || '' })
    setError('')
    setShowModal(true)
  }

  const handleSave = async () => {
    if (!form.title || !form.price) { setError('Title and price are required.'); return }
    setSaving(true); setError('')
    try {
      const key = getKey()
      const url = editId ? `/api/products/${editId}` : '/api/products'
      const method = editId ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', 'x-admin-key': key },
        body: JSON.stringify({ ...form, price: Number(form.price) }),
      })
      if (!res.ok) { const d = await res.json(); throw new Error(d.error) }
      await fetchProducts()
      setShowModal(false)
    } catch (e: any) {
      setError(e.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product?')) return
    setDeleting(id)
    await fetch(`/api/products/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-key': getKey() },
    })
    setProducts(prev => prev.filter(p => p.id !== id))
    setDeleting(null)
  }

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 p-6 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Products</h1>
            <p className="text-white/30 text-sm mt-0.5">{products.length} notes listed</p>
          </div>
          <button onClick={openAdd} className="btn-primary flex items-center gap-2 text-xs py-2 px-4">
            <Plus className="w-3.5 h-3.5" /> Add Note
          </button>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-5 h-5 text-white/20 animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-10 h-10 text-white/10 mx-auto mb-3" />
            <p className="text-white/30 text-sm mb-4">No products yet</p>
            <button onClick={openAdd} className="btn-primary flex items-center gap-2 mx-auto text-sm">
              <Plus className="w-4 h-4" /> Add First Product
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map(p => (
              <div key={p.id} className="card group flex flex-col">
                <div className="relative h-36 bg-amber-500/5 overflow-hidden">
                  {p.image_url ? (
                    <Image src={p.image_url} alt={p.title} fill className="object-cover opacity-70" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-3xl">📚</div>
                  )}
                  <div className="absolute top-2 right-2 bg-amber-500 text-slate-950 text-xs font-bold px-2 py-0.5 rounded">
                    ₹{p.price}
                  </div>
                </div>
                <div className="p-3 flex-1 flex flex-col">
                  <p className="text-white text-xs font-semibold line-clamp-2 mb-auto">{p.title}</p>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => openEdit(p)}
                      className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg border border-white/10 text-white/40 hover:text-white hover:border-white/30 transition-all text-xs"
                    >
                      <Pencil className="w-3 h-3" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      disabled={deleting === p.id}
                      className="flex items-center justify-center px-2.5 py-1.5 rounded-lg border border-red-500/20 text-red-400/50 hover:text-red-400 hover:border-red-500/40 transition-all"
                    >
                      {deleting === p.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <Trash2 className="w-3 h-3" />}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md card p-6 animate-fade-up">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-lg font-bold text-white">
                {editId ? 'Edit Product' : 'Add New Note'}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-white/5 transition-colors">
                <X className="w-4 h-4 text-white/40" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="label">Title *</label>
                <input className="input-field" placeholder="e.g. Physics Unit 1 Notes" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
              </div>
              <div>
                <label className="label">Price (₹) *</label>
                <input className="input-field" type="number" placeholder="e.g. 50" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea className="input-field resize-none h-20" placeholder="Short description of the notes..." value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
              </div>
              <div>
                <label className="label">Image URL</label>
                <input className="input-field" placeholder="https://..." value={form.image_url} onChange={e => setForm(p => ({ ...p, image_url: e.target.value }))} />
              </div>

              {error && <p className="text-red-400 text-xs">{error}</p>}

              <div className="flex gap-3 pt-1">
                <button onClick={() => setShowModal(false)} className="btn-outline flex-1 py-2.5 text-center text-xs">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="btn-primary flex-1 py-2.5 flex items-center justify-center gap-2 text-xs disabled:opacity-50">
                  {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                  {saving ? 'Saving...' : editId ? 'Save Changes' : 'Add Product'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
