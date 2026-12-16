import { ShoppingBag } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menuData';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onGoHome: () => void;
}

export function Header({ cartCount, onOpenCart, onGoHome }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#161311]/95 backdrop-blur-sm border-b border-white/10 text-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-white hover:text-[#FFB020] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA4B17] rounded"
        >
          {BUSINESS_INFO.name}
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-300"
        >
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            className="hover:text-[#FFB020] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Inicio
          </a>
          <a
            href="#menu"
            className="hover:text-[#FFB020] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Menú
          </a>
          <a
            href="#videos"
            className="hover:text-[#FFB020] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Videos
          </a>
          <a
            href="#ubicacion"
            className="hover:text-[#FFB020] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Ubicación
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir mi pedido, ${cartCount} productos`}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#EA4B17] hover:bg-[#CC3B0D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161311] focus-visible:ring-[#EA4B17]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Mi Pedido</span>
            <span className="font-mono tabular-nums text-xs bg-black/25 px-1.5 py-0.5 rounded">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
