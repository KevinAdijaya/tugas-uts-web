import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/menuData'

export default function CartFloatingBar() {
  const { totalItems, total } = useCart()
  const navigate = useNavigate()

  if (totalItems === 0) return null

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4">
      <button
        onClick={() => navigate('/checkout')}
        className="w-full flex items-center justify-between px-6 py-4 bg-primary-container text-on-primary rounded-2xl shadow-brand-lg hover:bg-primary active:scale-[0.98] transition-all duration-200"
      >
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 bg-on-primary/20 rounded-full flex items-center justify-center text-sm font-black">
            {totalItems}
          </span>
          <span className="font-bold">View Cart</span>
        </div>
        <span className="font-black text-lg">{formatPrice(total)}</span>
      </button>
    </div>
  )
}
