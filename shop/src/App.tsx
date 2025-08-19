import { useMemo, useState } from 'react'
import './App.css'
import { motion, AnimatePresence } from 'framer-motion'
import { FiShoppingCart, FiSearch, FiX, FiSliders, FiHeart } from 'react-icons/fi'
import clsx from 'clsx'

type Product = {
  id: string
  name: string
  price: number
  image: string
  category: string
  rating: number
  colors: string[]
}

const PRODUCTS: Product[] = Array.from({ length: 36 }).map((_, idx) => {
  const id = `p-${idx + 1}`
  const categories = ['Sneakers', 'Apparel', 'Accessories', 'Tech']
  const category = categories[idx % categories.length]
  const baseHue = (idx * 27) % 360
  return {
    id,
    name: `${category} ${idx + 1}`,
    price: Math.round(29 + (idx * 7.5) % 171),
    image: `https://picsum.photos/seed/shop-${idx}/640/640`,
    category,
    rating: (idx % 5) + 1,
    colors: [
      `hsl(${baseHue} 85% 60%)`,
      `hsl(${(baseHue + 40) % 360} 85% 60%)`,
      `hsl(${(baseHue + 80) % 360} 85% 60%)`,
    ],
  }
})

type CartItem = { product: Product; qty: number }

function useFilters() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>('All')
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(999)

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) =>
      (category === 'All' || p.category === category) &&
      p.price >= minPrice && p.price <= maxPrice &&
      p.name.toLowerCase().includes(query.toLowerCase())
    )
  }, [query, category, minPrice, maxPrice])

  return { query, setQuery, category, setCategory, minPrice, setMinPrice, maxPrice, setMaxPrice, filtered }
}

function Rating({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={clsx('text-sm', i < value ? 'text-yellow-400' : 'text-white/20')}>★</span>
      ))}
    </div>
  )
}

function ProductCard({ product, onQuickView, onAddToCart }: { product: Product; onQuickView: (p: Product) => void; onAddToCart: (p: Product) => void }) {
  return (
    <motion.div
      layout
      whileHover={{ y: -6, rotateX: 2 }}
      className="group relative overflow-hidden rounded-2xl glass"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-transparent to-fuchsia-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      <img src={product.image} alt={product.name} className="h-56 w-full object-cover" />
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-lg leading-tight">{product.name}</h3>
            <p className="text-sm text-white/60">{product.category}</p>
          </div>
          <button className="btn-ghost rounded-full p-2" aria-label="Wishlist">
            <FiHeart className="text-white/70 group-hover:text-rose-400 transition-colors" />
          </button>
        </div>
        <div className="flex items-center justify-between">
          <Rating value={product.rating} />
          <span className="font-extrabold text-xl">${product.price}</span>
        </div>
        <div className="flex items-center gap-2">
          {product.colors.map((c, i) => (
            <span key={i} style={{ background: c }} className="h-4 w-4 rounded-full ring-2 ring-white/20" />
          ))}
        </div>
        <div className="flex gap-2 pt-2">
          <button className="btn-primary flex-1" onClick={() => onAddToCart(product)}>
            <FiShoppingCart className="mr-2" /> Add to cart
          </button>
          <button className="btn-ghost flex-1" onClick={() => onQuickView(product)}>
            Quick view
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function Header({ onOpenCart }: { onOpenCart: () => void }) {
  return (
    <div className="sticky top-0 z-40 backdrop-blur bg-[rgb(var(--bg)/0.6)] border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-brand-600 to-fuchsia-500 grid place-items-center shadow-glow">🛍️</div>
        <div className="font-extrabold text-2xl tracking-tight">Aurora</div>
        <div className="ml-auto flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 rounded-xl glass px-3 py-2">
            <FiSearch className="text-white/50" />
            <input className="bg-transparent outline-none text-sm placeholder:text-white/40" placeholder="Search products" />
          </div>
          <button className="btn-primary" onClick={onOpenCart}>
            <FiShoppingCart className="mr-2" /> Cart
          </button>
        </div>
      </div>
    </div>
  )
}

function Filters({ state }: { state: ReturnType<typeof useFilters> }) {
  const { query, setQuery, category, setCategory, minPrice, setMinPrice, maxPrice, setMaxPrice } = state
  const categories = ['All', 'Sneakers', 'Apparel', 'Accessories', 'Tech']
  return (
    <div className="glass rounded-2xl p-4 md:p-5">
      <div className="flex items-center gap-2 text-white/70 mb-3"><FiSliders /> Filters</div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="col-span-2 flex items-center gap-2 rounded-xl px-3 py-2 bg-white/5 border border-white/10">
          <FiSearch className="text-white/50" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} className="bg-transparent outline-none text-sm w-full" placeholder="Search 'Sneakers'" />
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-xl bg-white/5 border-white/10 text-sm">
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <div className="flex gap-2">
          <input type="number" min={0} value={minPrice} onChange={(e) => setMinPrice(Number(e.target.value))} placeholder="Min" className="w-full rounded-xl bg-white/5 border-white/10 text-sm" />
          <input type="number" min={0} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} placeholder="Max" className="w-full rounded-xl bg-white/5 border-white/10 text-sm" />
        </div>
      </div>
    </div>
  )
}

function CartDrawer({ items, open, onClose, onRemove }: { items: CartItem[]; open: boolean; onClose: () => void; onRemove: (id: string) => void }) {
  const total = items.reduce((sum, it) => sum + it.qty * it.product.price, 0)
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div className="fixed right-0 top-0 h-full w-full sm:w-[420px] glass p-5" initial={{ x: 500 }} animate={{ x: 0 }} exit={{ x: 500 }} transition={{ type: 'spring', bounce: 0 }}>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Your Cart</h3>
              <button className="btn-ghost rounded-full p-2" onClick={onClose}><FiX /></button>
            </div>
            <div className="mt-4 space-y-3 overflow-y-auto max-h-[70vh] pr-2">
              {items.length === 0 && <p className="text-white/60">Your cart is empty.</p>}
              {items.map(({ product, qty }) => (
                <div key={product.id} className="flex gap-3 items-center">
                  <img src={product.image} className="h-16 w-16 rounded-lg object-cover" />
                  <div className="flex-1">
                    <div className="font-semibold">{product.name}</div>
                    <div className="text-sm text-white/60">{qty} × ${product.price}</div>
                  </div>
                  <button className="btn-ghost" onClick={() => onRemove(product.id)}>Remove</button>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-white/10 pt-4 flex items-center justify-between">
              <div className="text-white/70">Total</div>
              <div className="text-2xl font-extrabold">${total.toFixed(2)}</div>
            </div>
            <button className="btn-primary w-full mt-4">Checkout</button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function QuickViewModal({ product, open, onClose, onAddToCart }: { product?: Product; open: boolean; onClose: () => void; onAddToCart: (p: Product) => void }) {
  return (
    <AnimatePresence>
      {open && product && (
        <>
          <motion.div className="fixed inset-0 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div className="fixed inset-0 grid place-items-center p-4" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}>
            <div className="glass max-w-3xl w-full rounded-2xl overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0">
                <img src={product.image} className="h-80 w-full object-cover" />
                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-extrabold">{product.name}</h3>
                  <Rating value={product.rating} />
                  <p className="text-white/70">Premium quality product with vibrant colors and a modern aesthetic. Limited stock available.</p>
                  <div className="flex items-center gap-2">
                    {product.colors.map((c, i) => (
                      <span key={i} style={{ background: c }} className="h-6 w-6 rounded-full ring-2 ring-white/20" />
                    ))}
                  </div>
                  <div className="text-3xl font-extrabold">${product.price}</div>
                  <div className="flex gap-3 pt-2">
                    <button className="btn-ghost flex-1" onClick={onClose}>Close</button>
                    <button className="btn-primary flex-1" onClick={() => onAddToCart(product)}>Add to cart</button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  const filters = useFilters()
  const [cartOpen, setCartOpen] = useState(false)
  const [items, setItems] = useState<CartItem[]>([])
  const [quickView, setQuickView] = useState<Product | undefined>()

  const addToCart = (p: Product) => {
    setItems((prev) => {
      const existing = prev.find((it) => it.product.id === p.id)
      if (existing) {
        return prev.map((it) => it.product.id === p.id ? { ...it, qty: it.qty + 1 } : it)
      }
      return [...prev, { product: p, qty: 1 }]
    })
    setCartOpen(true)
  }

  const removeFromCart = (id: string) => setItems((prev) => prev.filter((it) => it.product.id !== id))

  return (
    <div className="relative min-h-screen bg-aurora">
      <Header onOpenCart={() => setCartOpen(true)} />

      <main className="mx-auto max-w-7xl px-4 py-8 space-y-6">
        <div className="text-center">
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Discover your next favorite
            <span className="block bg-gradient-to-r from-brand-400 via-fuchsia-400 to-emerald-400 bg-clip-text text-transparent">piece of gear</span>
          </motion.h1>
          <p className="text-white/70 mt-3 max-w-2xl mx-auto">Beautifully crafted products with delightful interactions and immersive visuals.</p>
        </div>

        <Filters state={filters} />

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filters.filtered.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={setQuickView} onAddToCart={addToCart} />
          ))}
        </motion.div>
      </main>

      <CartDrawer items={items} open={cartOpen} onClose={() => setCartOpen(false)} onRemove={removeFromCart} />
      <QuickViewModal product={quickView} open={!!quickView} onClose={() => setQuickView(undefined)} onAddToCart={addToCart} />

      <footer className="mx-auto max-w-7xl px-4 py-10 text-center text-white/50">© {new Date().getFullYear()} Aurora. All rights reserved.</footer>
    </div>
  )
}

