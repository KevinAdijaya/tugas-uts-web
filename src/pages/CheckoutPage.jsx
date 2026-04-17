import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/menuData'
import QuantityControl from '../components/QuantityControl'
import Button from '../components/Button'

const PAYMENT_METHODS = [
  { id: 'cash', label: 'Cash', icon: 'payments' },
  { id: 'qris', label: 'QRIS', icon: 'qr_code_scanner' },
  { id: 'transfer', label: 'Bank Transfer', icon: 'account_balance' },
]

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items, subtotal, tax, total, orderType, setOrderType, updateQuantity, removeItem } = useCart()
  const [paymentMethod, setPaymentMethod] = useState('qris')
  const [tableNumber, setTableNumber] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePlaceOrder = () => {
    if (items.length === 0) return
    setIsProcessing(true)
    setTimeout(() => {
      navigate('/payment-success')
    }, 1500)
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-5 px-6">
        <div className="w-24 h-24 rounded-full bg-surface-container-low flex items-center justify-center">
          <span className="material-symbols-outlined text-5xl text-outline">shopping_cart</span>
        </div>
        <h2 className="text-2xl font-bold text-on-surface">Your cart is empty</h2>
        <p className="text-on-surface-variant text-center max-w-xs">
          Add some items from our menu and come back here to checkout.
        </p>
        <Link to="/">
          <Button variant="primary" size="lg" icon="restaurant_menu">
            Browse Menu
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-surface pb-20 page-enter">
      <div className="max-w-screen-lg mx-auto px-5 md:px-8 pt-24 lg:pt-28">
        {/* Header */}
        <div className="mb-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 mb-5 text-on-surface-variant hover:text-primary transition-colors text-sm"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span className="font-medium">Back to Menu</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-on-surface mb-1">Checkout</h1>
          <p className="text-on-surface-variant">Review your selection before we prepare your culinary experience.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ── Left Column ── */}
          <div className="lg:col-span-7 space-y-6">

            {/* Order Type */}
            <section className="p-6 rounded-2xl bg-surface-container-low">
              <h2 className="text-base font-bold mb-4 flex items-center gap-2 text-on-surface">
                <span className="material-symbols-outlined text-primary text-[20px]">restaurant</span>
                Order Type
              </h2>
              <div className="flex gap-3">
                {[
                  { id: 'dine-in', label: 'Makan di Tempat', sub: 'Dine-in experience', icon: 'local_dining' },
                  { id: 'takeaway', label: 'Takeaway', sub: 'Carefully packaged', icon: 'takeout_dining' },
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setOrderType(type.id)}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all active:scale-[0.98] ${
                      orderType === type.id
                        ? 'border-primary bg-primary-container/5'
                        : 'border-transparent bg-surface-container-lowest hover:border-outline-variant/40'
                    }`}
                  >
                    <span className={`material-symbols-outlined text-2xl block mb-1.5 ${orderType === type.id ? 'text-primary' : 'text-on-surface-variant'}`}>
                      {type.icon}
                    </span>
                    <span className="font-bold text-sm block">{type.label}</span>
                    <span className="text-xs text-on-surface-variant">{type.sub}</span>
                  </button>
                ))}
              </div>
              {orderType === 'dine-in' && (
                <div className="mt-4">
                  <label className="text-sm font-semibold text-on-surface-variant block mb-2">
                    Table Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., A5"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="w-full bg-surface-container-lowest rounded-xl px-4 py-3 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container/40"
                  />
                </div>
              )}
            </section>

            {/* Order Items */}
            <section className="p-6 rounded-2xl bg-surface-container-low">
              <h2 className="text-base font-bold mb-4 flex items-center gap-2 text-on-surface">
                <span className="material-symbols-outlined text-primary text-[20px]">receipt_long</span>
                Order Items
                <span className="ml-auto text-xs font-normal text-on-surface-variant">
                  {items.length} item{items.length !== 1 ? 's' : ''}
                </span>
              </h2>
              <div className="space-y-4">
                {items.map((entry, idx) => (
                  <div key={idx} className="flex gap-4 items-start py-4 border-b border-surface-container last:border-0">
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={entry.item.image}
                        alt={entry.item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-sm text-on-surface">{entry.item.name}</h3>
                        <button
                          onClick={() => removeItem(idx)}
                          className="text-outline hover:text-error transition-colors flex-shrink-0"
                        >
                          <span className="material-symbols-outlined text-[18px]">close</span>
                        </button>
                      </div>
                      {/* Options tags */}
                      <div className="flex gap-1.5 mt-1 flex-wrap">
                        {entry.temperature && (
                          <span className="chip-unselected text-[10px]">{entry.temperature}</span>
                        )}
                        {entry.sugar && (
                          <span className="chip-unselected text-[10px]">{entry.sugar}</span>
                        )}
                        {entry.notes && (
                          <span className="chip-unselected text-[10px]">📝 {entry.notes.slice(0, 20)}</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <QuantityControl
                          quantity={entry.quantity}
                          onIncrease={() => updateQuantity(idx, entry.quantity + 1)}
                          onDecrease={() => updateQuantity(idx, entry.quantity - 1)}
                          size="sm"
                        />
                        <p className="font-black text-primary text-sm">
                          {formatPrice(entry.item.price * entry.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Payment Method */}
            <section className="p-6 rounded-2xl bg-surface-container-low">
              <h2 className="text-base font-bold mb-4 flex items-center gap-2 text-on-surface">
                <span className="material-symbols-outlined text-primary text-[20px]">credit_card</span>
                Payment Method
              </h2>
              <div className="space-y-2.5">
                {PAYMENT_METHODS.map((pm) => (
                  <button
                    key={pm.id}
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                      paymentMethod === pm.id
                        ? 'border-primary bg-primary-container/5'
                        : 'border-transparent bg-surface-container-lowest hover:border-outline-variant/40'
                    }`}
                  >
                    <span className={`material-symbols-outlined text-xl ${paymentMethod === pm.id ? 'text-primary' : 'text-on-surface-variant'}`}>
                      {pm.icon}
                    </span>
                    <span className="font-bold text-sm">{pm.label}</span>
                    {paymentMethod === pm.id && (
                      <span className="material-symbols-outlined text-primary ml-auto icon-filled text-[18px]">
                        check_circle
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* ── Right Column: Summary ── */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="p-6 rounded-2xl bg-surface-container-lowest shadow-brand">
              <h2 className="text-base font-bold mb-5 text-on-surface">Order Summary</h2>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span className="font-semibold text-on-surface">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Tax (10%)</span>
                  <span className="font-semibold text-on-surface">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Service Fee</span>
                  <span className="font-semibold text-on-surface">Free</span>
                </div>
              </div>

              <div className="border-t border-surface-container-high pt-4 mb-6">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-on-surface">Total</span>
                  <span className="text-2xl font-black text-primary">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Promo code */}
              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  placeholder="Promo code"
                  className="flex-1 bg-surface-container-low rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-container/40"
                />
                <button className="px-4 py-2.5 bg-surface-container-high text-on-surface-variant font-bold rounded-xl text-sm hover:bg-surface-container-highest transition-colors">
                  Apply
                </button>
              </div>

              <Button
                variant="primary"
                size="lg"
                fullWidth
                icon={isProcessing ? undefined : 'check_circle'}
                onClick={handlePlaceOrder}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  'Place Order'
                )}
              </Button>

              <p className="text-xs text-on-surface-variant text-center mt-3">
                By placing your order you agree to our terms and conditions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
