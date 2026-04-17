import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { totalItems } = useCart()
  const navigate = useNavigate()

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav bg-white/80 shadow-brand">
      <div className="flex justify-between items-center px-6 md:px-8 py-4 max-w-screen-2xl mx-auto">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary-container rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-on-primary text-sm icon-filled">local_cafe</span>
          </div>
          <span className="text-xl font-black text-primary uppercase tracking-widest hidden sm:block">
            Kopi Maju 57
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-on-surface-variant font-medium hover:text-primary transition-colors text-sm">
            Menu
          </Link>
          <a href="#" className="text-on-surface-variant font-medium hover:text-primary transition-colors text-sm">
            Reservations
          </a>
          <a href="#" className="text-on-surface-variant font-medium hover:text-primary transition-colors text-sm">
            Our Story
          </a>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Search (desktop) */}
          <div className="relative hidden lg:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
              search
            </span>
            <input
              type="text"
              placeholder="Search our flavors..."
              className="pl-9 pr-4 py-2 bg-surface-container-low border-none rounded-full text-sm text-on-surface placeholder-outline focus:outline-none focus:ring-2 focus:ring-primary-container/40 w-52"
            />
          </div>

          {/* Cart */}
          <button
            onClick={() => navigate('/checkout')}
            className="relative p-2 text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 w-5 h-5 bg-primary-container text-on-primary text-[10px] font-black rounded-full flex items-center justify-center">
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </button>

          {/* Avatar */}
          <div className="w-9 h-9 rounded-full bg-surface-container-high overflow-hidden flex items-center justify-center border-2 border-outline-variant/30">
            <span className="material-symbols-outlined text-on-surface-variant text-xl">person</span>
          </div>
        </div>
      </div>
    </nav>
  )
}
