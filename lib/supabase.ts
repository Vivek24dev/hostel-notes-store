import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Product = {
  id: string
  title: string
  price: number
  image_url: string
  description: string
  created_at: string
}

export type Order = {
  id: string
  customer_name: string
  hostel: string
  room_number: string
  items: OrderItem[]
  total_price: number
  status: 'Pending' | 'Delivered'
  created_at: string
}

export type OrderItem = {
  id: string
  title: string
  price: number
  quantity: number
}

export type CartItem = {
  id: string
  title: string
  price: number
  image_url: string
  quantity: number
}
