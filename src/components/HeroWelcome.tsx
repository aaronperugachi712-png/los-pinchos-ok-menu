import { ArrowRight, Banknote, MapPin, MessageCircle, Truck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menuData';
import type { FilterCategoryId } from '../types/menu';
import { getStoreOpenStatus } from '../utils/orderUtils';
import { DishImage } from './DishImage';

interface HeroWelcomeProps {
  onSelectCategory: (cat: FilterCategoryId) => void;
  onEnterMenu: () => void;
}

export function HeroWelcome({ onSelectCategory, onEnterMenu }: HeroWelcomeProps) {
  const status = getStoreOpenStatus();
  const quickWhatsappUrl = `https://api.whatsapp.com/send?phone=${BUSINESS_INFO.whatsappNumber}&text=${encodeURIComponent(
    'Hola Los Pinchos Ok, vengo desde la página web y deseo hacer una consulta o pedido.'
  )}`;

  return (
    <section
      id="inicio"
      className="bg-[#161311] text-[#FAF6F0] border-b border-[#2E2722]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-24 h-[72px] sm:w-28 sm:h-20 rounded-xl overflow-hidden bg-white p-1 border border-white/15 shrink-0 shadow-md">
                <img
                  src={BUSINESS_INFO.logoImage}
                  alt={BUSINESS_INFO.officialBrandTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#FFB020]">
                  {BUSINESS_INFO.officialBrandTitle}
                </p>
                <p className="text-xs text-stone-300 mt-0.5 tabular-nums">
                  {status.isOpen ? 'Abierto ahora' : 'Cerrado'} · Hoy {status.hoursLabel} · Otavalo
                </p>
              </div>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1] [text-wrap:balance]">
              Comida fresca a la parrilla que encanta a chicos y grandes
            </h1>
            <p className="mt-4 text-base text-stone-300 leading-relaxed max-w-xl">
              {BUSINESS_INFO.welcomeMessage}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onEnterMenu}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#EA4B17] hover:bg-[#CC3B0D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161311] focus-visible:ring-[#EA4B17]"
              >
                <span>Entrar al Menú Actualizado</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={quickWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF6F0] bg-[#241E1A] hover:bg-[#312924] border border-[#3E342D] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>Pedir por WhatsApp</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-stone-400">
              <span>Accesos directos:</span>
              <button
                type="button"
                onClick={() => onSelectCategory('pinchos')}
                className="font-medium text-stone-200 hover:text-[#FFB020] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                Pinchos y Combos
              </button>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <button
                type="button"
                onClick={() => onSelectCategory('hamburguesas')}
                className="font-medium text-stone-200 hover:text-[#FFB020] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                Hamburguesas
              </button>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <button
                type="button"
                onClick={() => onSelectCategory('pollo')}
                className="font-medium text-stone-200 hover:text-[#FFB020] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                Pollo a la Parrilla
              </button>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <button
                type="button"
                onClick={() => onSelectCategory('porciones')}
                className="font-medium text-stone-200 hover:text-[#FFB020] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                Porciones
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3 min-h-[320px] lg:min-h-[420px]">
            <div className="col-span-2 sm:col-span-1 relative rounded-xl overflow-hidden bg-[#241E1A] border border-white/10">
              <DishImage
                src="/assets/menu/combo-completo.webp"
                alt="Combo Completo a la parrilla"
                className="w-full h-full object-cover min-h-[220px]"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
                <p className="text-xs text-[#FFB020] font-medium">Plato familiar</p>
                <div className="flex items-baseline justify-between gap-2 mt-0.5">
                  <span className="font-display font-semibold text-base">Combo Completo</span>
                  <span className="font-mono tabular-nums text-sm font-semibold">$9.00</span>
                </div>
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 grid grid-rows-2 gap-3">
              <div className="relative rounded-xl overflow-hidden bg-[#241E1A] border border-white/10">
                <DishImage
                  src="/assets/menu/combo-2.webp"
                  alt="Combo 2 más bebida"
                  className="w-full h-full object-cover min-h-[150px]"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display font-semibold text-sm">Combo 2 + Bebida</span>
                    <span className="font-mono tabular-nums text-sm font-semibold text-[#FFB020]">
                      $6.25
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative rounded-xl overflow-hidden bg-[#241E1A] border border-white/10">
                <DishImage
                  src="/assets/menu/hamburguesa-completa.webp"
                  alt="Hamburguesa completa con papas"
                  className="w-full h-full object-cover min-h-[150px]"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display font-semibold text-sm">Hamburguesa Completa</span>
                    <span className="font-mono tabular-nums text-sm font-semibold text-[#FFB020]">
                      $5.25
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column info strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-white/10">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#EA4B17] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-stone-400">Dirección en Otavalo</p>
              <p className="text-sm font-semibold text-white mt-0.5">{BUSINESS_INFO.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-stone-400">WhatsApp Pedidos</p>
              <a
                href={quickWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-white hover:text-[#FFB020] tabular-nums mt-0.5 inline-block"
              >
                {BUSINESS_INFO.whatsappDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Banknote className="w-5 h-5 text-[#FFB020] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-stone-400">Formas de pago aceptadas</p>
              <p className="text-sm font-semibold text-white mt-0.5">
                Efectivo · Transferencia bancaria
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-[#EA4B17] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-stone-400">Modalidades de entrega</p>
              <p className="text-sm font-semibold text-white mt-0.5">
                En el local · Para llevar · Domicilio (según sector)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
