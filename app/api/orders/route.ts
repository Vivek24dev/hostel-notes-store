import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { v4 as uuidv4 } from 'uuid'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { customer_name, hostel, room_number, items, total_price } = body

    if (!customer_name || !hostel || !room_number || !items?.length) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const id = uuidv4().split('-')[0].toUpperCase()

    const { data, error } = await supabase
      .from('orders')
      .insert([{
        id,
        customer_name,
        hostel,
        room_number,
        items,
        total_price,
        status: 'Pending',
      }])
      .select()
      .single()

    if (error) throw error

    // Prune old orders — keep only latest 100
    const { data: allOrders } = await supabase
      .from('orders')
      .select('id, created_at')
      .order('created_at', { ascending: false })

    if (allOrders && allOrders.length > 100) {
      const toDelete = allOrders.slice(100).map(o => o.id)
      await supabase.from('orders').delete().in('id', toDelete)
    }

    return NextResponse.json(data, { status: 201 })
  } catch (err: any) {
    console.error('Order error:', err)
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  // Admin auth check
  const adminKey = req.headers.get('x-admin-key')
  if (adminKey !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(100)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
