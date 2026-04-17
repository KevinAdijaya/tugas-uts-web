import { useState, useMemo } from 'react'
import Sidebar from '../components/Sidebar'
import MenuCard from '../components/MenuCard'
import CartFloatingBar from '../components/CartFloatingBar'
import { menuItems, categories } from '../data/menuData'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80'

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('promo')
  const [searchQuery, setSearchQuery] = useState('')

  const promoItems = useMemo(
    () => menuItems.filter((i) => i.category === 'promo'),
    []
  )

  const filteredItems = useMemo(() => {
    const base =
      activeCategory === 'promo'
        ? menuItems.filter((i) => i.category === 'promo')
        : menuItems.filter((i) => i.category === activeCategory)
    if (!searchQuery.trim()) return base
    const q = searchQuery.toLowerCase()
    return base.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q)
    )
  }, [activeCategory, searchQuery])

  const nonPromoCategories = categories.filter((c) => c.id !== 'promo')

  return (
    <div className="min-h-screen bg-surface">
      <Sidebar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      <main className="xl:ml-60 pt-20 pb-32 min-h-screen">
        <div className="max-w-6xl mx-auto px-5 md:px-8">

          {/* ── Hero ── */}
          <section className="mb-16 relative py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="page-enter">
                <span className="text-primary font-bold tracking-widest uppercase text-xs mb-3 block">
                  Crafting Excellence Since '57
                </span>
                <h1 className="text-5xl lg:text-6xl font-black tracking-tight text-on-surface mb-5 leading-none">
                  The Art of{' '}
                  <span className="text-primary">Indonesian</span> Brew.
                </h1>
                <p className="text-base text-on-surface-variant max-w-md mb-7 leading-relaxed">
                  Experience the heritage of Kopi Maju 57, where every bean tells a story of tradition and contemporary craftsmanship.
                </p>
                <div className="flex gap-3 flex-wrap">
                  <button
                    onClick={() => setActiveCategory('minuman')}
                    className="btn-primary"
                  >
                    Explore Menu
                  </button>
                  <button className="btn-secondary">Our Story</button>
                </div>
              </div>
              <div className="relative hidden md:block">
                <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary-container/10 rounded-full blur-3xl -z-10" />
                <div className="absolute -top-6 -right-6 w-64 h-64 bg-secondary-container/10 rounded-full blur-3xl -z-10" />
                <div className="w-full aspect-[4/5] rounded-3xl overflow-hidden bg-surface-container-low relative z-10">
                  <img
                    src={HERO_IMAGE}
                    alt="Signature Coffee"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ── Mobile category chips ── */}
          <div className="flex xl:hidden gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={activeCategory === cat.id ? 'chip-selected whitespace-nowrap' : 'chip-unselected whitespace-nowrap'}
              >
                <span className="material-symbols-outlined text-[14px]">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* ── Mobile search ── */}
          <div className="relative mb-8 lg:hidden">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
              search
            </span>
            <input
              type="text"
              placeholder="Search our flavors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary-container/40"
            />
          </div>

          {/* ── Promo section (always visible at top) ── */}
          {activeCategory === 'promo' && (
            <section className="mb-14">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-on-surface tracking-tight">Lagi Promo</h2>
                  <p className="text-on-surface-variant text-sm">Limited time offers for our favourites</p>
                </div>
                <button className="text-primary font-bold flex items-center gap-1 text-sm hover:gap-2 transition-all">
                  See all
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredItems.map((item) => (
                  <MenuCard key={item.id} item={item} featured />
                ))}
              </div>
            </section>
          )}

          {/* ── Non-promo category sections ── */}
          {activeCategory !== 'promo' && (
            <section className="mb-14">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-on-surface tracking-tight capitalize">
                    {categories.find((c) => c.id === activeCategory)?.label}
                  </h2>
                  <p className="text-on-surface-variant text-sm">
                    {filteredItems.length} items available
                  </p>
                </div>
              </div>
              {filteredItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredItems.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <div className="py-20 text-center">
                  <span className="material-symbols-outlined text-5xl text-outline mb-3 block">search_off</span>
                  <p className="text-on-surface-variant">No items found for "{searchQuery}"</p>
                </div>
              )}
            </section>
          )}

          {/* ── "You might also like" teaser when in non-promo ── */}
          {activeCategory !== 'promo' && promoItems.length > 0 && (
            <section>
              <div className="flex items-end justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-on-surface tracking-tight">
                    Today's Specials
                  </h2>
                  <p className="text-on-surface-variant text-sm">Don't miss these limited offers</p>
                </div>
                <button
                  onClick={() => setActiveCategory('promo')}
                  className="text-primary font-bold flex items-center gap-1 text-sm hover:gap-2 transition-all"
                >
                  View all
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {promoItems.slice(0, 3).map((item) => (
                  <MenuCard key={item.id} item={item} featured />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <CartFloatingBar />
    </div>
  )
}
