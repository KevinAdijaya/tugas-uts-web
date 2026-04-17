import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/menuData'

export default function MenuCard({ item, featured = false }) {
  const navigate = useNavigate()
  const { addItem } = useCart()

  const handleAddToCart = (e) => {
    e.stopPropagation()
    addItem(item, { quantity: 1 })
  }

  const handleClick = () => {
    navigate(`/item/${item.id}`)
  }

  if (featured) {
    // Horizontal card for promo section
    return (
      <div
        onClick={handleClick}
        className="card p-5 relative overflow-hidden group cursor-pointer hover:shadow-brand-lg transition-shadow duration-300"
      >
        {item.discount && (
          <span className="absolute top-4 right-4 bg-primary-container text-on-primary text-[10px] font-black uppercase px-3 py-1 rounded-full z-10">
            {item.discount}
          </span>
        )}
        <div className="flex gap-5">
          <div className="w-28 h-28 rounded-xl overflow-hidden flex-shrink-0">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div className="flex flex-col justify-between py-0.5 flex-1 min-w-0">
            <div>
              <h3 className="font-bold text-base leading-tight mb-1 text-on-surface truncate">{item.name}</h3>
              <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">{item.description}</p>
            </div>
            <div className="flex items-center justify-between mt-3">
              <div>
                <p className="text-base font-black text-primary">{formatPrice(item.price)}</p>
                {item.originalPrice && (
                  <p className="text-xs text-outline line-through">{formatPrice(item.originalPrice)}</p>
                )}
              </div>
              <button
                onClick={handleAddToCart}
                className="w-8 h-8 bg-primary-container text-on-primary rounded-full flex items-center justify-center hover:bg-primary active:scale-95 transition-all shadow-brand"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Vertical card for regular sections
  return (
    <div
      onClick={handleClick}
      className="card group cursor-pointer hover:shadow-brand-lg transition-shadow duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {item.badge && (
          <span className="absolute top-3 left-3 bg-surface-container-lowest/90 text-primary text-[10px] font-black uppercase px-2.5 py-1 rounded-full backdrop-blur-sm">
            {item.badge}
          </span>
        )}
        {/* Tags */}
        {item.tags && (
          <div className="absolute bottom-3 left-3 flex gap-1.5">
            {item.tags.map((tag) => (
              <span key={tag} className="chip-unselected text-[10px] bg-white/80 backdrop-blur-sm text-on-surface">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-bold text-base text-on-surface leading-snug">{item.name}</h3>
          {item.rating && (
            <div className="flex items-center gap-1 flex-shrink-0">
              <span className="material-symbols-outlined text-[13px] text-amber-500 icon-filled">star</span>
              <span className="text-xs font-bold text-on-surface-variant">{item.rating}</span>
            </div>
          )}
        </div>
        <p className="text-xs text-on-surface-variant line-clamp-2 mb-3 leading-relaxed">{item.description}</p>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-black text-primary">{formatPrice(item.price)}</p>
            {item.originalPrice && (
              <p className="text-xs text-outline line-through">{formatPrice(item.originalPrice)}</p>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 px-3 py-2 bg-primary-container text-on-primary text-xs font-bold rounded-xl hover:bg-primary active:scale-95 transition-all shadow-brand"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            Add
          </button>
        </div>
      </div>
    </div>
  )
}
