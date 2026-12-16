import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { DishModal } from './components/DishModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroWelcome } from './components/HeroWelcome';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { VideoShowcase } from './components/VideoShowcase';
import type { CartItem, FilterCategoryId, MenuItem } from './types/menu';
import { computeCartSummary } from './utils/orderUtils';

const CART_STORAGE_KEY = 'lospinchosok_cart_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<FilterCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  // Support ?autostart=1 to scroll directly to the menu
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      document.getElementById('menu')?.scrollIntoView({ behavior: 'auto' });
    }
  }, []);

  const showToast = (msg: string) => {
    setToastText(msg);
    window.setTimeout(() => {
      setToastText((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const addToCart = (params: {
    dish: MenuItem;
    quantity: number;
    optionId?: string;
    optionLabel?: string;
    unitPrice: number;
    notes: string;
  }) => {
    const cartKey = `${params.dish.id}__${params.optionId ?? 'default'}__${params.notes}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + params.quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          dishId: params.dish.id,
          name: params.dish.name,
          image: params.dish.image,
          unitPrice: params.unitPrice,
          quantity: params.quantity,
          selectedOptionLabel: params.optionLabel,
          notes: params.notes || undefined,
        },
      ];
    });
    showToast(`Agregado: ${params.dish.name}`);
  };

  const handleQuickAdd = (dish: MenuItem) => {
    addToCart({
      dish,
      quantity: 1,
      unitPrice: dish.price,
      notes: '',
    });
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleSelectCategoryAndScroll = (cat: FilterCategoryId) => {
    setActiveCategory(cat);
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGoHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { totalItems } = computeCartSummary(cart);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#1C1815]">
      <Header
        cartCount={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
        onGoHome={handleGoHome}
      />

      <main className="flex-1">
        <HeroWelcome
          onSelectCategory={handleSelectCategoryAndScroll}
          onEnterMenu={() => handleSelectCategoryAndScroll('all')}
        />

        <MenuSection
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onSelectCategory={setActiveCategory}
          onSearchChange={setSearchQuery}
          onOpenDish={setSelectedDish}
          onQuickAdd={handleQuickAdd}
        />

        <VideoShowcase onOpenDish={setSelectedDish} />

        <LocationSection />
      </main>

      <Footer onGoHome={handleGoHome} />

      <DishModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onConfirmAdd={addToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 bg-[#161311] text-[#FAF6F0] border border-[#382F29] px-4 py-2.5 rounded-lg shadow-lg text-sm font-medium flex items-center gap-3"
        >
          <span>{toastText}</span>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="text-xs font-semibold text-[#FFB020] hover:underline cursor-pointer"
          >
            Ver pedido
          </button>
        </div>
      )}
    </div>
  );
}
