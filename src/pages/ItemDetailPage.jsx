import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { menuItems, formatPrice } from '../data/menuData'
import QuantityControl from '../components/QuantityControl'
import Button from '../components/Button'

const SUGAR_OPTIONS = ['No Sugar', 'Less Sweet', 'Normal', 'Extra Sweet']
const TEMP_OPTIONS = ['Panas', 'Dingin']
const SIZE_OPTIONS = [
  { label: 'Regular', price: 0 },
  { label: 'Large', price: 5000 },
]

export default function ItemDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()

  const item = menuItems.find((i) => i.id === Number(id))

  const [quantity, setQuantity] = useState(1)
  const [sugar, setSugar] = useState('Normal')
  const [temperature, setTemperature] = useState('Dingin')
  const [size, setSize] = useState('Regular')
  const [notes, setNotes] = useState('')
  const [added, setAdded] = useState(false)

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <span className="material-symbols-outlined text-5xl text-outline">error</span>
        <p className="text-on-surface-variant">Item not found.</p>
        <Link to="/" className="btn-primary px-6 py-3 rounded-xl font-bold text-on-primary bg-primary-container">
          Back to Menu
        </Link>
      </div>
    )
  }

  const sizeExtra = SIZE_OPTIONS.find((s) => s.label === size)?.price ?? 0
  const unitPrice = item.price + sizeExtra
  const totalPrice = unitPrice * quantity

  const handleAddToCart = () => {
    addItem(item, { quantity, sugar, temperature, notes })
    setAdded(true)
    setTimeout(() => {
      navigate('/checkout')
    }, 600)
  }

  const relatedItems = menuItems
    .filter((i) => i.category === item.category && i.id !== item.id)
    .slice(0, 3)

  return (
    <div className="min-h-screen bg-surface pb-32 page-enter">
      <div className="max-w-screen-xl mx-auto px-5 md:px-8 pt-24 lg:pt-28">
        {/* Breadcrumb */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 mb-8 text-on-surface-variant hover:text-primary transition-colors group text-sm"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span className="font-medium">Back to Menu</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* ── Image Column ── */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="relative group">
              {/* Asymmetric shadow layer */}
              <div className="absolute -top-4 -left-4 w-full h-full bg-surface-container-low rounded-3xl -z-10 transition-transform group-hover:translate-x-1.5 group-hover:translate-y-1.5" />
              <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-brand aspect-square md:aspect-[4/5]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Related items thumbnails */}
            {relatedItems.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-3">
                  You might also like
                </p>
                <div className="flex gap-3">
                  {relatedItems.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => navigate(`/item/${r.id}`)}
                      className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity"
                    >
                      <img src={r.image} alt={r.name} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Details Column ── */}
          <div className="lg:col-span-5 space-y-8">
            {/* Header */}
            <header>
              {item.badge && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container-high rounded-full mb-3">
                  <span className="material-symbols-outlined text-[14px] text-primary icon-filled">star</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                    {item.badge}
                  </span>
                </div>
              )}
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-on-surface mb-3">
                {item.name}
              </h1>
              <div className="flex items-baseline gap-3 mb-4">
                <p className="text-3xl font-black text-primary">{formatPrice(unitPrice)}</p>
                {item.originalPrice && (
                  <p className="text-on-surface-variant line-through text-lg">
                    {formatPrice(item.originalPrice)}
                  </p>
                )}
              </div>
              {item.rating && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`material-symbols-outlined text-[16px] ${
                          i < Math.floor(item.rating) ? 'text-amber-400 icon-filled' : 'text-outline'
                        }`}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="text-sm font-bold text-on-surface">{item.rating}</span>
                  <span className="text-sm text-on-surface-variant">({item.reviews} reviews)</span>
                </div>
              )}
              <p className="text-on-surface-variant leading-relaxed text-sm">{item.description}</p>
            </header>

            {/* ── Customization (only for customizable items) ── */}
            {item.customizable && (
              <div className="space-y-6">
                {/* Temperature */}
                <section>
                  <h3 className="font-bold text-sm uppercase tracking-wider text-on-surface-variant mb-3">
                    Temperature
                  </h3>
                  <div className="flex gap-2.5">
                    {TEMP_OPTIONS.map((t) => (
                      <button
                        key={t}
                        onClick={() => setTemperature(t)}
                        className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
                          temperature === t
                            ? 'bg-primary-container text-on-primary shadow-brand'
                            : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                        }`}
                      >
                        {t === 'Panas' ? '☕ Hot' : '🧊 Iced'}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Size */}
                <section>
                  <h3 className="font-bold text-sm uppercase tracking-wider text-on-surface-variant mb-3">
                    Size
                  </h3>
                  <div className="flex gap-2.5">
                    {SIZE_OPTIONS.map((s) => (
                      <button
                        key={s.label}
                        onClick={() => setSize(s.label)}
                        className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
                          size === s.label
                            ? 'bg-primary-container text-on-primary shadow-brand'
                            : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                        }`}
                      >
                        {s.label}
                        {s.price > 0 && (
                          <span className="block text-[10px] font-medium mt-0.5 opacity-80">
                            +{formatPrice(s.price)}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Sugar Level */}
                <section>
                  <h3 className="font-bold text-sm uppercase tracking-wider text-on-surface-variant mb-3">
                    Sugar Level
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {SUGAR_OPTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSugar(s)}
                        className={`py-2.5 rounded-xl font-bold text-sm transition-all ${
                          sugar === s
                            ? 'bg-primary-container text-on-primary shadow-brand'
                            : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Notes */}
                <section>
                  <h3 className="font-bold text-sm uppercase tracking-wider text-on-surface-variant mb-3">
                    Special Notes
                  </h3>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special requests? (e.g., less ice, no straw...)"
                    rows={3}
                    className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-sm text-on-surface placeholder-outline resize-none focus:outline-none focus:ring-2 focus:ring-primary-container/40"
                  />
                </section>
              </div>
            )}

            {/* ── Quantity & Add to Cart ── */}
            <div className="pt-2 border-t border-surface-container-high">
              <div className="flex items-center justify-between mb-5">
                <span className="font-bold text-on-surface">Quantity</span>
                <QuantityControl
                  quantity={quantity}
                  onIncrease={() => setQuantity((q) => q + 1)}
                  onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                />
              </div>

              <div className="flex items-center justify-between mb-5 py-3 px-4 bg-surface-container-low rounded-xl">
                <span className="text-sm text-on-surface-variant font-medium">Total Price</span>
                <span className="text-xl font-black text-primary">{formatPrice(totalPrice)}</span>
              </div>

              <Button
                variant="primary"
                size="lg"
                fullWidth
                icon={added ? 'check' : 'add_shopping_cart'}
                onClick={handleAddToCart}
                disabled={added}
                className={added ? 'bg-tertiary' : ''}
              >
                {added ? 'Added to Cart!' : 'Add to Cart'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
