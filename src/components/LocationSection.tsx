import {
  Banknote,
  Clock,
  ExternalLink,
  Landmark,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Store,
  Truck,
} from 'lucide-react';
import { BUSINESS_INFO, SCHEDULE_DAYS } from '../data/menuData';
import { getStoreOpenStatus } from '../utils/orderUtils';

export function LocationSection() {
  const status = getStoreOpenStatus();
  const todayDayIndex = new Date().getDay();
  const whatsappDirectUrl = `https://api.whatsapp.com/send?phone=${BUSINESS_INFO.whatsappNumber}&text=${encodeURIComponent(
    'Hola Los Pinchos Ok, quisiera información sobre ubicación, envío o formas de pago.'
  )}`;

  return (
    <section id="ubicacion" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Local image, Address, Payment & Services */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#C93B0E]">
              Visítanos o pide a domicilio
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1815] mt-1">
              Local, Dirección y Formas de Pago
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5C524B] leading-relaxed">
              Te esperamos en el corazón de Otavalo con comida recién hecha a la parrilla para
              disfrutar en familia o recibirla en tu domicilio.
            </p>
          </div>

          <div className="bg-white border border-[#E5DDD0] rounded-xl p-6 space-y-5">
            {/* Store Emblem & Identity */}
            <div className="flex items-center gap-4 pb-5 border-b border-[#F1E9DD]">
              <div className="w-24 h-[72px] rounded-xl overflow-hidden bg-white p-1 border border-[#E5DDD0] shrink-0">
                <img
                  src={BUSINESS_INFO.logoImage}
                  alt={BUSINESS_INFO.officialBrandTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#C93B0E]">Imagen oficial del local</p>
                <h3 className="font-display text-lg font-bold text-[#1C1815] mt-0.5">
                  {BUSINESS_INFO.officialBrandTitle}
                </h3>
                <p className="text-xs text-[#6B5F57] mt-0.5">{BUSINESS_INFO.city}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#EA4B17] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#6B5F57]">Dirección del local</p>
                <p className="text-base font-semibold text-[#1C1815] mt-0.5">
                  {BUSINESS_INFO.address}
                </p>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C93B0E] hover:underline mt-1.5"
                >
                  <span>Abrir ubicación en Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="pt-5 border-t border-[#F1E9DD] flex items-start gap-3.5">
              <MessageCircle className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#6B5F57]">WhatsApp directo para pedidos</p>
                <p className="font-mono tabular-nums text-base font-semibold text-[#1C1815] mt-0.5">
                  {BUSINESS_INFO.whatsappDisplay}
                </p>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline mt-1.5"
                >
                  <span>Chatear por WhatsApp ahora</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="pt-5 border-t border-[#F1E9DD]">
              <p className="text-xs font-medium text-[#6B5F57] mb-2.5">Formas de pago aceptadas</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#FAF6F0] border border-[#E5DDD0]">
                  <Banknote className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#1C1815]">Efectivo</p>
                    <p className="text-xs text-[#6B5F57]">En local o contra entrega</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#FAF6F0] border border-[#E5DDD0]">
                  <Landmark className="w-4 h-4 text-[#EA4B17] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#1C1815]">Transferencia</p>
                    <p className="text-xs text-[#6B5F57]">Confirmación por WhatsApp</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white border border-[#E5DDD0] rounded-xl p-4">
              <Store className="w-5 h-5 text-[#EA4B17] mb-2" aria-hidden="true" />
              <h3 className="font-display text-sm font-semibold text-[#1C1815]">En el local</h3>
              <p className="text-xs text-[#5C524B] mt-1">Atención directa y platos recién salidos.</p>
            </div>
            <div className="bg-white border border-[#E5DDD0] rounded-xl p-4">
              <ShoppingBag className="w-5 h-5 text-[#EA4B17] mb-2" aria-hidden="true" />
              <h3 className="font-display text-sm font-semibold text-[#1C1815]">Para llevar</h3>
              <p className="text-xs text-[#5C524B] mt-1">Haz tu pedido y retíralo sin esperar.</p>
            </div>
            <div className="bg-white border border-[#E5DDD0] rounded-xl p-4">
              <Truck className="w-5 h-5 text-[#EA4B17] mb-2" aria-hidden="true" />
              <h3 className="font-display text-sm font-semibold text-[#1C1815]">A domicilio</h3>
              <p className="text-xs text-[#5C524B] mt-1">
                Costo de envío adicional según tu sector.
              </p>
            </div>
          </div>
        </div>

        {/* Schedule Table */}
        <div className="lg:col-span-6 bg-white border border-[#E5DDD0] rounded-xl p-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E5DDD0]">
            <div className="flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-[#EA4B17]" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-[#1C1815]">Horarios de Atención</h3>
            </div>
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-md ${
                status.isOpen
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-[#FAF6F0] text-[#5C524B] border border-[#E5DDD0]'
              }`}
            >
              {status.isOpen ? 'Abierto ahora' : 'Cerrado ahora'}
            </span>
          </div>

          <div className="divide-y divide-[#F1E9DD] mt-2">
            {SCHEDULE_DAYS.map((day) => {
              const isToday = day.dayIndex === todayDayIndex;
              return (
                <div
                  key={day.dayName}
                  className={`py-3 flex items-center justify-between text-sm ${
                    isToday ? 'font-semibold text-[#1C1815]' : 'text-[#5C524B]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{day.dayName}</span>
                    {isToday && (
                      <span className="text-xs font-semibold text-[#C93B0E]">(Hoy)</span>
                    )}
                  </span>
                  <span className="font-mono tabular-nums">
                    {day.open} - {day.close}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
