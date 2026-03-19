-- =============================================
-- HOSTEL NOTES STORE — Supabase SQL Setup
-- Run this in your Supabase SQL Editor
-- =============================================

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  price INTEGER NOT NULL,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  hostel TEXT NOT NULL,
  room_number TEXT NOT NULL,
  items JSONB NOT NULL,
  total_price INTEGER NOT NULL,
  status TEXT DEFAULT 'Pending' CHECK (status IN ('Pending', 'Delivered')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Public can read products
CREATE POLICY "Public read products" ON products
  FOR SELECT USING (true);

-- Public can insert products (API route handles auth)
CREATE POLICY "API insert products" ON products
  FOR INSERT WITH CHECK (true);

-- Public can update products (API route handles auth)
CREATE POLICY "API update products" ON products
  FOR UPDATE USING (true);

-- Public can delete products (API route handles auth)
CREATE POLICY "API delete products" ON products
  FOR DELETE USING (true);

-- Public can insert orders
CREATE POLICY "Public insert orders" ON orders
  FOR INSERT WITH CHECK (true);

-- Public can read orders (API route handles auth)
CREATE POLICY "API read orders" ON orders
  FOR SELECT USING (true);

-- Public can update orders (API route handles auth)
CREATE POLICY "API update orders" ON orders
  FOR UPDATE USING (true);

-- Public can delete orders (for pruning)
CREATE POLICY "API delete orders" ON orders
  FOR DELETE USING (true);

-- =============================================
-- Sample Products (optional — delete if needed)
-- =============================================
INSERT INTO products (title, price, description) VALUES
  ('Mathematics Unit 1 — Calculus', 50, 'Detailed notes covering limits, derivatives, and integrals'),
  ('Physics Unit 2 — Mechanics', 45, 'Newton''s laws, motion, and energy explained simply'),
  ('Chemistry — Organic Reactions', 55, 'Complete reaction charts and mechanism summaries'),
  ('Computer Networks Handbook', 60, 'OSI model, protocols, and networking concepts'),
  ('Data Structures & Algorithms', 70, 'Arrays, trees, graphs, sorting and searching'),
  ('Engineering Maths — Matrices', 40, 'Matrix operations, eigen values, and transformations'),
  ('Digital Electronics Notes', 50, 'Logic gates, flip flops, and circuit design'),
  ('Signals & Systems Summary', 45, 'Fourier transforms, Laplace, and Z-transforms');
