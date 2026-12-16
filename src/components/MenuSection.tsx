import { Plus, Search, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import type { FilterCategoryId, MenuItem } from '../types/menu';
import { filterMenuItems, formatPrice } from '../utils/orderUtils';
import { DishImage } from './DishImage';

interface MenuSectionProps {
  activeCategory: FilterCategoryId;
  searchQuery: string;
  onSelectCategory: (cat: FilterCategoryId) => void;
  onSearchChange: (q: string) => void;
  onOpenDish: (dish: MenuItem) => void;
  onQuickAdd: (dish: MenuItem) => void;
}

export function MenuSection({
  activeCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onOpenDish,
  onQuickAdd,
}: MenuSectionProps) {
  const filteredItems = filterMenuItems(MENU_ITEMS, activeCategory, searchQuery);

  const visibleSections =
    activeCategory === 'all'
      ? MENU_CATEGORIES.map((cat) => ({
          category: cat,
          items: filteredItems.filter((item) => item.category === cat.id),
        })).filter((group) => group.items.length > 0)
      : MENU_CATEGORIES.filter((cat) => cat.id === activeCategory).map((cat) => ({
          category: cat,
          items: filteredItems,
        }));

  return (
    <section id="menu" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E5DDD0]">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#C93B0E]">Precios actualizados</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1815] mt-1">
            Nuestro Menú por Secciones
          </h2>
        </div>

        <div className="relative w-full md:w-80">
          <label htmlFor="menu-search" className="sr-only">
            Buscar plato en el menú
          </label>
          <Search
            className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="menu-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar pincho, hamburguesa, pollo..."
            className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-[#E2D9CB] rounded-lg text-[#1C1815] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#EA4B17]/25 focus:border-[#EA4B17]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-[#1C1815] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Secciones del menú"
        className="mt-6 flex items-center gap-1.5 p-1.5 bg-[#EFE8DC] border border-[#E2D8C8] rounded-xl overflow-x-auto"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'all'}
          onClick={() => onSelectCategory('all')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeCategory === 'all'
              ? 'bg-[#161311] text-white shadow-sm'
              : 'text-[#524842] hover:text-[#1C1815]'
          }`}
        >
          Menú General
        </button>

        {MENU_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-[#161311] text-white shadow-sm'
                : 'text-[#524842] hover:text-[#1C1815]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Empty Search State */}
      {visibleSections.length === 0 || filteredItems.length === 0 ? (
        <div className="mt-12 bg-white border border-[#E5DDD0] rounded-xl p-10 text-center">
          <p className="font-display text-lg font-semibold text-[#1C1815]">
            No encontramos platos con "{searchQuery}"
          </p>
          <p className="text-sm text-[#5C524B] mt-1">
            Prueba buscando otra palabra o vuelve al Menú General.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onSelectCategory('all');
            }}
            className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-[#EA4B17] hover:bg-[#CC3B0D] rounded-lg transition-colors cursor-pointer"
          >
            Ver Menú General
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-14">
          {visibleSections.map(({ category, items }) => (
            <div key={category.id} id={`seccion-${category.id}`}>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-6">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1C1815]">
                  {category.label}
                </h3>
                <p className="text-sm text-[#5C524B]">{category.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="group bg-white border border-[#E5DDD0] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenDish(item)}
                      aria-label={`Ver detalle de ${item.name}`}
                      className="relative aspect-[4/3] w-full bg-[#F3ECE2] overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#EA4B17]"
                    >
                      <DishImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#6B5F57] mb-1.5">
                          <span>{category.label}</span>
                          {item.tag && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-[#C93B0E]">{item.tag}</span>
                            </>
                          )}
                          {!item.tag && item.healthyNote && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-emerald-700 font-medium">Opción sana</span>
                            </>
                          )}
                        </div>

                        <h4 className="font-display text-lg font-semibold text-[#1C1815] leading-snug">
                          {item.name}
                        </h4>
                        <p className="mt-1.5 text-sm text-[#5C524B] line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#F1E9DD] flex items-center justify-between gap-3">
                        <div>
                          {item.category === 'porciones' ? (
                            <div className="flex flex-col">
                              <span className="font-mono tabular-nums text-base font-bold text-[#1C1815]">
                                {formatPrice(item.price)}
                              </span>
                              <span className="text-xs text-[#5C524B] tabular-nums">
                                1/2 porción $1.25
                              </span>
                            </div>
                          ) : (
                            <span className="font-mono tabular-nums text-lg font-bold text-[#1C1815]">
                              {formatPrice(item.price)}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenDish(item)}
                            className="px-3 py-2 text-xs font-medium text-[#3B332E] hover:text-[#1C1815] bg-[#F4EFE7] hover:bg-[#EAE1D4] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Ver plato
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              item.optionGroup ? onOpenDish(item) : onQuickAdd(item)
                            }
                            aria-label={`Agregar ${item.name} al pedido`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#EA4B17] hover:bg-[#CC3B0D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{item.optionGroup ? 'Elegir' : 'Agregar'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
