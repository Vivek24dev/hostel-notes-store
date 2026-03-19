# 📚 Hostel Notes Store

A modern, mobile-first study notes selling website for college hostels. Built with **Next.js 14**, **Tailwind CSS**, and **Supabase**.

---

## ✨ Features

- 🛍️ **Store** — Product cards with Add to Cart
- 🛒 **Cart** — Persistent via localStorage
- 📦 **Checkout** — Name, Hostel, Room number form
- 💬 **WhatsApp** — Auto-opens wa.me with order details on Place Order
- 🗄️ **Supabase DB** — Orders + Products stored in the cloud
- 🔐 **Admin Panel** — Password-protected dashboard at `/admin`
- 📋 **Order Management** — View last 100 orders, mark Pending/Delivered
- 🧾 **Product Management** — Add, Edit, Delete notes with image URL

---

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a free project
2. Open the **SQL Editor** and run the full contents of `supabase-setup.sql`
3. Go to **Project Settings → API** and copy:
   - **Project URL**
   - **anon / public key**

### 3. Configure Environment Variables

Copy the example env file:
```bash
cp .env.local.example .env.local
```

Fill in `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
ADMIN_PASSWORD=choose-a-strong-password
NEXT_PUBLIC_WHATSAPP_NUMBER=918496958277
```

> ⚠️ WhatsApp number must include country code (91 for India), no + sign.

### 4. Run Locally

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 📁 Folder Structure

```
hostel-notes-store/
├── app/
│   ├── page.tsx                 # Home page
│   ├── layout.tsx               # Root layout + fonts
│   ├── globals.css              # Tailwind + custom styles
│   ├── store/
│   │   └── page.tsx             # Notes store
│   ├── cart/
│   │   └── page.tsx             # Cart page
│   ├── checkout/
│   │   └── page.tsx             # Checkout + order placement
│   ├── admin/
│   │   ├── layout.tsx           # Admin layout
│   │   ├── page.tsx             # Redirect to /admin/login
│   │   ├── login/page.tsx       # Admin login
│   │   ├── orders/page.tsx      # Orders dashboard
│   │   └── products/page.tsx    # Product management
│   └── api/
│       ├── admin/route.ts       # Admin login API
│       ├── orders/
│       │   ├── route.ts         # GET/POST orders
│       │   └── [id]/route.ts    # PATCH order status
│       └── products/
│           ├── route.ts         # GET/POST products
│           └── [id]/route.ts    # PUT/DELETE product
├── components/
│   ├── Navbar.tsx               # Sticky navbar with cart icon
│   ├── ProductCard.tsx          # Product card component
│   └── AdminSidebar.tsx         # Admin sidebar nav
├── lib/
│   ├── supabase.ts              # Supabase client + types
│   └── cart.tsx                 # Cart context (localStorage)
├── supabase-setup.sql           # Supabase DB schema + sample data
└── .env.local.example           # Environment variable template
```

---

## 🌐 Deployment (Vercel — Free)

1. Push code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Add all environment variables from `.env.local` in Vercel's **Environment Variables** settings
4. Click **Deploy** — done! 🎉

Your site will be live at `https://your-project.vercel.app`

---

## 🔐 Admin Panel

Visit `/admin` → redirects to `/admin/login`

Login with the password you set in `ADMIN_PASSWORD`.

**Admin can:**
- View all orders in a table (last 100)
- Mark orders as Pending or Delivered
- Add, edit, delete products
- Upload product images via URL

---

## 📱 WhatsApp Flow

When a customer clicks **Place Order**:
1. Order is saved to Supabase
2. A `wa.me` link opens WhatsApp with the order details pre-filled
3. Customer sends the message to confirm

This is **completely free** and requires no API setup.

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 14 (App Router), React 18 |
| Styling | Tailwind CSS, Google Fonts |
| Database | Supabase (PostgreSQL) |
| Cart | localStorage via React Context |
| Deployment | Vercel (recommended) |
| WhatsApp | wa.me link |
