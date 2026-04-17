import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/menuData'
import Button from '../components/Button'

const ORDER_NUMBER = `KM${Math.floor(Math.random() * 90000) + 10000}`
const EST_TIME = '15–20 minutes'

export default function PaymentSuccessPage() {
  const { items, total, clearCart } = useCart()
  const [snapshot] = useState({ items: [...items], total })
  const [animationClass, setAnimationClass] = useState('opacity-0 scale-75')

  useEffect(() => {
    // Trigger success animation
    const t = setTimeout(() => setAnimationClass('opacity-100 scale-100'), 100)
    // Clear cart after snapshot
    clearCart()
    return () => clearTimeout(t)
  }, []) // eslint-disable-line

  return (
    <div className="min-h-screen bg-gradient-to-br from-surface to-surface-container-low flex flex-col items-center justify-center px-6 py-16 page-enter">
      {/* Ambient glow */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-md w-full text-center space-y-8">
        {/* ── Success Icon ── */}
        <div className={`flex justify-center transition-all duration-700 ease-out ${animationClass}`}>
          <div className="relative">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl scale-150" />
            <div className="relative w-28 h-28 bg-surface-container-lowest rounded-full flex items-center justify-center shadow-brand-lg">
              <span className="material-symbols-outlined text-primary text-6xl icon-filled">check_circle</span>
            </div>
          </div>
        </div>

        {/* ── Text ── */}
        <div>
          <span className="text-primary font-bold uppercase tracking-widest text-xs block mb-2">
            Order Confirmed
          </span>
          <h1 className="text-4xl font-black text-on-surface tracking-tight mb-3">
            Payment Successful!
          </h1>
          <p className="text-on-surface-variant leading-relaxed">
            Your order has been received. Our kitchen is already crafting your experience.
          </p>
        </div>

        {/* ── Order Info Card ── */}
        <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-brand text-left space-y-4">
          <div className="flex justify-between items-center pb-4 border-b border-surface-container">
            <div>
              <p className="text-xs text-on-surface-variant font-medium uppercase tracking-wider">Order Number</p>
              <p className="text-lg font-black text-primary mt-0.5">#{ORDER_NUMBER}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-on-surface-variant font-medium uppercase tracking-wider">Estimated Time</p>
              <p className="text-base font-bold text-on-surface mt-0.5">{EST_TIME}</p>
            </div>
          </div>

          {/* Items summary */}
          {snapshot.items.length > 0 && (
            <div className="space-y-3">
              {snapshot.items.map((entry, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={entry.item.image}
                      alt={entry.item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-on-surface truncate">{entry.item.name}</p>
                    <p className="text-xs text-on-surface-variant">x{entry.quantity}</p>
                  </div>
                  <p className="text-sm font-bold text-on-surface flex-shrink-0">
                    {formatPrice(entry.item.price * entry.quantity)}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-between items-center pt-4 border-t border-surface-container">
            <span className="font-bold text-on-surface">Total Paid</span>
            <span className="text-xl font-black text-primary">{formatPrice(snapshot.total)}</span>
          </div>
        </div>

        {/* ── Status Steps ── */}
        <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-brand">
          <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-4 text-left">
            Order Status
          </p>
          <div className="space-y-3">
            {[
              { label: 'Order Received', done: true, icon: 'receipt_long' },
              { label: 'Being Prepared', done: true, icon: 'local_fire_department' },
              { label: 'Ready to Serve', done: false, icon: 'room_service' },
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${step.done ? 'bg-primary-container' : 'bg-surface-container-high'}`}>
                  <span className={`material-symbols-outlined text-[16px] ${step.done ? 'text-on-primary icon-filled' : 'text-on-surface-variant'}`}>
                    {step.done ? 'check' : step.icon}
                  </span>
                </div>
                <span className={`text-sm font-semibold ${step.done ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                  {step.label}
                </span>
                {step.done && (
                  <span className="ml-auto text-[10px] text-primary font-bold uppercase tracking-wide">Done</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Actions ── */}
        <div className="flex flex-col gap-3">
          <Link to="/">
            <Button variant="primary" size="lg" fullWidth icon="restaurant_menu">
              Order More
            </Button>
          </Link>
          <button className="text-sm text-on-surface-variant hover:text-primary transition-colors font-medium">
            View Order History
          </button>
        </div>

        {/* ── Brand note ── */}
        <p className="text-xs text-on-surface-variant/60 pb-4">
          Thank you for choosing <span className="font-bold text-primary">Kopi Maju 57</span> — crafted with heritage since '57
        </p>
      </div>
    </div>
  )
}
