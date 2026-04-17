import { categories } from '../data/menuData'

export default function Sidebar({ activeCategory, onCategoryChange }) {
  return (
    <aside className="h-screen w-60 fixed left-0 top-0 pt-24 bg-surface-container-low z-40 hidden xl:flex flex-col">
      <div className="px-6 mb-6">
        <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-primary">The Menu</h2>
        <p className="text-xs text-on-surface-variant mt-0.5">Curated Selection</p>
      </div>

      <nav className="flex flex-col gap-1 px-3 flex-1">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id
          return (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-r-full text-left transition-all duration-200 hover:translate-x-1 ${
                isActive
                  ? 'bg-surface-container-lowest text-primary shadow-brand font-semibold'
                  : 'text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[20px] ${isActive ? 'icon-filled' : ''}`}
              >
                {cat.icon}
              </span>
              <span className="text-sm uppercase tracking-wider">{cat.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="p-4 pb-8">
        <button className="w-full py-3.5 bg-primary-container text-on-primary font-bold rounded-xl shadow-brand active:scale-[0.98] transition-all text-sm">
          Book a Table
        </button>
      </div>
    </aside>
  )
}
