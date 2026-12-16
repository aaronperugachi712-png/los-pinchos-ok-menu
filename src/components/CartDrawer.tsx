import { useEffect, useState } from 'react';
import {
  Banknote,
  Check,
  Copy,
  Landmark,
  MessageCircle,
  Minus,
  Plus,
  ReceiptText,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { CartItem, OrderCustomerDetails, PaymentMethod, ServiceMode } from '../types/menu';
import {
  buildWhatsAppOrderText,
  buildWhatsAppUrl,
  computeCartSummary,
  formatPrice,
} from '../utils/orderUtils';
import { DishImage } from './DishImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [serviceMode, setServiceMode] = useState<ServiceMode>('domicilio');
  const [customer, setCustomer] = useState<OrderCustomerDetails>({
    name: '',
    phone: '',
    address: '',
    notes: '',
    paymentMethod: 'efectivo',
    cashAmount: '',
  });
  const [formError, setFormError] = useState('');
  const [copied, setCopied] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { totalItems, subtotal } = computeCartSummary(items);
  const messageText = buildWhatsAppOrderText(items, serviceMode, customer);
  const whatsappHref = buildWhatsAppUrl(messageText);

  const validateBeforeSend = (): boolean => {
    if (!customer.name.trim()) {
      setFormError('Por favor ingresa tu nombre para identificar el pedido.');
      return false;
    }
    if (serviceMode === 'domicilio' && !customer.address.trim()) {
      setFormError('Por favor indica la dirección exacta y referencia para enviar tu pedido.');
      return false;
    }
    setFormError('');
    return true;
  };

  const handleCopySummary = async () => {
    if (!validateBeforeSend()) return;
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setFormError('No se pudo copiar automáticamente; usa el botón de WhatsApp.');
    }
  };

  const handlePaymentSelect = (method: PaymentMethod) => {
    setCustomer((c) => ({ ...c, paymentMethod: method }));
    setFormError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de pedido"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-stone-200">
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#EA4B17]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-stone-900">
              Tu Pedido ({totalItems})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="w-9 h-9 rounded-lg hover:bg-stone-100 flex items-center justify-center text-stone-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <ShoppingBag className="w-10 h-10 text-stone-300 mb-3" aria-hidden="true" />
            <p className="font-display text-lg font-semibold text-stone-900">
              Tu pedido está vacío
            </p>
            <p className="text-sm text-stone-500 mt-1 max-w-xs">
              Explora nuestras secciones de Pinchos, Hamburguesas, Pollo, Carnes o Porciones y
              agrega tus platos favoritos.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-[#EA4B17] hover:bg-[#CC3B0D] rounded-lg transition-colors cursor-pointer"
            >
              Volver al menú
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Items list */}
              <div className="divide-y divide-stone-100">
                {items.map((item) => (
                  <div key={item.cartKey} className="py-3.5 first:pt-0 flex items-start gap-3">
                    <DishImage
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover bg-stone-100 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-sm font-semibold text-stone-900 leading-snug">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartKey)}
                          aria-label={`Eliminar ${item.name}`}
                          className="text-stone-400 hover:text-red-600 p-1 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.selectedOptionLabel && (
                        <p className="text-xs text-stone-500 mt-0.5">{item.selectedOptionLabel}</p>
                      )}
                      {item.notes && (
                        <p className="text-xs text-stone-500 italic mt-0.5">Nota: {item.notes}</p>
                      )}

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-stone-200 rounded-md bg-stone-50">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, -1)}
                            aria-label={`Quitar uno de ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center text-stone-700 hover:text-stone-900 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center font-mono tabular-nums text-xs font-semibold text-stone-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, 1)}
                            aria-label={`Agregar uno más de ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center text-stone-700 hover:text-stone-900 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-mono tabular-nums text-sm font-semibold text-stone-900">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Service Mode */}
              <div className="pt-4 border-t border-stone-200">
                <p className="text-sm font-semibold text-stone-900 mb-2">Modalidad de entrega</p>
                <div className="grid grid-cols-3 gap-1.5 p-1 bg-stone-100 rounded-lg">
                  {(
                    [
                      { id: 'domicilio', label: 'A domicilio' },
                      { id: 'llevar', label: 'Para llevar' },
                      { id: 'local', label: 'En el local' },
                    ] as const
                  ).map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        setServiceMode(mode.id);
                        setFormError('');
                      }}
                      className={`py-2 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        serviceMode === mode.id
                          ? 'bg-white text-stone-900 shadow-sm font-semibold'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
                {serviceMode === 'domicilio' && (
                  <p className="text-xs text-stone-500 mt-2">
                    El envío a domicilio tiene un costo adicional según tu sector en Otavalo (se
                    confirma al instante por WhatsApp).
                  </p>
                )}
              </div>

              {/* Payment Method */}
              <div className="pt-4 border-t border-stone-200">
                <p className="text-sm font-semibold text-stone-900 mb-2">Forma de pago</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handlePaymentSelect('efectivo')}
                    aria-pressed={customer.paymentMethod === 'efectivo'}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                      customer.paymentMethod === 'efectivo'
                        ? 'border-[#EA4B17] bg-[#EA4B17]/5 text-stone-900'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <Banknote className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    <span>Efectivo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePaymentSelect('transferencia')}
                    aria-pressed={customer.paymentMethod === 'transferencia'}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                      customer.paymentMethod === 'transferencia'
                        ? 'border-[#EA4B17] bg-[#EA4B17]/5 text-stone-900'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <Landmark className="w-4 h-4 text-[#EA4B17]" aria-hidden="true" />
                    <span>Transferencia</span>
                  </button>
                </div>

                {customer.paymentMethod === 'efectivo' ? (
                  <div className="mt-3">
                    <label
                      htmlFor="order-cash"
                      className="block text-xs font-medium text-stone-700 mb-1"
                    >
                      ¿Con cuánto pagas? (opcional, para llevar vuelto)
                    </label>
                    <input
                      id="order-cash"
                      type="text"
                      value={customer.cashAmount ?? ''}
                      onChange={(e) =>
                        setCustomer((c) => ({ ...c, cashAmount: e.target.value }))
                      }
                      placeholder="Ej: Con $10, con $20 o monto exacto"
                      className="w-full px-3 py-2 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA4B17]/25 focus:border-[#EA4B17]"
                    />
                  </div>
                ) : (
                  <p className="mt-2.5 text-xs text-stone-600 bg-stone-50 border border-stone-200/80 rounded-lg px-3 py-2">
                    Al enviar tu pedido por WhatsApp te confirmamos el valor final con envío (si
                    aplica) y los datos de nuestra cuenta para transferir.
                  </p>
                )}
              </div>

              {/* Customer Details */}
              <div className="pt-4 border-t border-stone-200 space-y-3">
                <div>
                  <label htmlFor="order-name" className="block text-xs font-medium text-stone-700 mb-1">
                    Tu nombre *
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customer.name}
                    onChange={(e) => {
                      setCustomer((c) => ({ ...c, name: e.target.value }));
                      setFormError('');
                    }}
                    placeholder="Ej: María Fernanda"
                    className="w-full px-3 py-2 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA4B17]/25 focus:border-[#EA4B17]"
                  />
                </div>

                <div>
                  <label htmlFor="order-phone" className="block text-xs font-medium text-stone-700 mb-1">
                    Teléfono / Celular
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    value={customer.phone}
                    onChange={(e) => setCustomer((c) => ({ ...c, phone: e.target.value }))}
                    placeholder="Ej: 0991234567"
                    className="w-full px-3 py-2 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA4B17]/25 focus:border-[#EA4B17]"
                  />
                </div>

                {serviceMode === 'domicilio' && (
                  <div>
                    <label
                      htmlFor="order-address"
                      className="block text-xs font-medium text-stone-700 mb-1"
                    >
                      ¿A dónde se envía? (Dirección y referencia) *
                    </label>
                    <input
                      id="order-address"
                      type="text"
                      value={customer.address}
                      onChange={(e) => {
                        setCustomer((c) => ({ ...c, address: e.target.value }));
                        setFormError('');
                      }}
                      placeholder="Ej: Calle Sucre y Morales, casa esquinera..."
                      className="w-full px-3 py-2 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA4B17]/25 focus:border-[#EA4B17]"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="order-notes" className="block text-xs font-medium text-stone-700 mb-1">
                    Observaciones generales (opcional)
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={customer.notes}
                    onChange={(e) => setCustomer((c) => ({ ...c, notes: e.target.value }))}
                    placeholder="Ej: Sin ají, cubiertos extras..."
                    className="w-full px-3 py-2 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA4B17]/25 focus:border-[#EA4B17]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}
              </div>

              {/* Live WhatsApp Ticket Preview */}
              <div
                data-testid="whatsapp-ticket-preview"
                className="rounded-xl border border-stone-200 bg-stone-50 p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-stone-700 pb-2 border-b border-stone-200">
                  <span className="inline-flex items-center gap-1.5">
                    <ReceiptText className="w-3.5 h-3.5 text-[#EA4B17]" aria-hidden="true" />
                    <span>Resumen que se enviará a WhatsApp</span>
                  </span>
                  <span className="font-mono tabular-nums text-[#EA4B17]">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="text-xs text-stone-600 space-y-1">
                  <p>
                    <strong className="text-stone-800">Cliente:</strong>{' '}
                    {customer.name.trim() || 'Por completar'}
                  </p>
                  <p>
                    <strong className="text-stone-800">Entrega:</strong>{' '}
                    {serviceMode === 'domicilio'
                      ? customer.address.trim() || 'Dirección por completar (+ envío)'
                      : serviceMode === 'llevar'
                        ? 'Retira en el local'
                        : 'Consume en el local'}
                  </p>
                  <p>
                    <strong className="text-stone-800">Pago:</strong>{' '}
                    {customer.paymentMethod === 'transferencia'
                      ? 'Transferencia bancaria'
                      : customer.cashAmount?.trim()
                        ? `Efectivo (${customer.cashAmount.trim()})`
                        : 'Efectivo'}
                  </p>
                  <p className="pt-1 text-stone-700 font-medium">
                    {items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-stone-200 bg-stone-50 space-y-3">
              <div className="flex items-baseline justify-between text-base font-bold text-stone-900">
                <div>
                  <span>{serviceMode === 'domicilio' ? 'Subtotal platos' : 'Total a pagar'}</span>
                  {serviceMode === 'domicilio' && (
                    <p className="text-xs font-normal text-stone-500">
                      + costo de envío según sector
                    </p>
                  )}
                </div>
                <span className="font-mono tabular-nums text-lg text-[#EA4B17]">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (!validateBeforeSend()) {
                    e.preventDefault();
                    return;
                  }
                  setSentNotice(true);
                }}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enviar pedido por WhatsApp</span>
              </a>

              {sentNotice && (
                <p className="text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 text-center">
                  ¡Ticket generado! Si no se abrió WhatsApp automáticamente, puedes copiar el
                  resumen aquí abajo.
                </p>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="flex-1 py-2 px-3 text-xs font-medium text-stone-700 bg-white hover:bg-stone-100 border border-stone-200 rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Pedido copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiar resumen</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClearCart();
                    setSentNotice(false);
                  }}
                  className="py-2 px-3 text-xs font-medium text-stone-600 hover:text-red-700 bg-white hover:bg-red-50 border border-stone-200 rounded-lg transition-colors cursor-pointer"
                >
                  Vaciar pedido
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
