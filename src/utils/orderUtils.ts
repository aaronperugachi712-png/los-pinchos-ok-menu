import { BUSINESS_INFO, SCHEDULE_DAYS } from '../data/menuData';
import type {
  CartItem,
  FilterCategoryId,
  MenuItem,
  OrderCustomerDetails,
  ServiceMode,
} from '../types/menu';

export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}

export function resolveUnitPrice(item: MenuItem, optionId?: string): number {
  if (!item.optionGroup || !optionId) {
    return item.price;
  }
  const found = item.optionGroup.options.find((opt) => opt.id === optionId);
  return found?.overridePrice ?? item.price;
}

export function filterMenuItems(
  items: MenuItem[],
  category: FilterCategoryId,
  query: string
): MenuItem[] {
  const normalizedQuery = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function computeCartSummary(items: CartItem[]): {
  totalItems: number;
  subtotal: number;
} {
  return items.reduce(
    (acc, item) => {
      acc.totalItems += item.quantity;
      acc.subtotal += item.unitPrice * item.quantity;
      return acc;
    },
    { totalItems: 0, subtotal: 0 }
  );
}

export function getStoreOpenStatus(now: Date = new Date()): {
  isOpen: boolean;
  todayLabel: string;
  hoursLabel: string;
} {
  const dayIdx = now.getDay();
  const schedule = SCHEDULE_DAYS.find((d) => d.dayIndex === dayIdx) ?? SCHEDULE_DAYS[0];
  const [openH, openM] = schedule.open.split(':').map(Number);
  const [closeH, closeM] = schedule.close.split(':').map(Number);
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;

  return {
    isOpen: currentMinutes >= openMinutes && currentMinutes <= closeMinutes,
    todayLabel: schedule.dayName,
    hoursLabel: `${schedule.open} - ${schedule.close}`,
  };
}

export function buildWhatsAppOrderText(
  cart: CartItem[],
  serviceMode: ServiceMode,
  customer: OrderCustomerDetails
): string {
  const { subtotal } = computeCartSummary(cart);
  const serviceLabel =
    serviceMode === 'local'
      ? 'En el local'
      : serviceMode === 'llevar'
        ? 'Para llevar'
        : 'A domicilio (costo de envío según sector)';

  const paymentLabel =
    customer.paymentMethod === 'transferencia'
      ? 'Transferencia bancaria'
      : customer.cashAmount?.trim()
        ? `Efectivo (paga con ${customer.cashAmount.trim()})`
        : 'Efectivo';

  const lines: string[] = [
    `Hola *${BUSINESS_INFO.name}*, deseo realizar el siguiente pedido:`,
    '',
    `*Modalidad:* ${serviceLabel}`,
    `*Forma de pago:* ${paymentLabel}`,
  ];

  if (customer.name.trim()) {
    lines.push(`*Cliente:* ${customer.name.trim()}`);
  }
  if (customer.phone.trim()) {
    lines.push(`*Teléfono:* ${customer.phone.trim()}`);
  }
  if (serviceMode === 'domicilio' && customer.address.trim()) {
    lines.push(`*Dirección de envío:* ${customer.address.trim()}`);
  }

  lines.push('', '*Detalle del pedido:*');
  for (const item of cart) {
    const variant = item.selectedOptionLabel ? ` (${item.selectedOptionLabel})` : '';
    const lineTotal = formatPrice(item.unitPrice * item.quantity);
    lines.push(`• ${item.quantity}x ${item.name}${variant} — ${lineTotal}`);
    if (item.notes?.trim()) {
      lines.push(`   Nota: ${item.notes.trim()}`);
    }
  }

  lines.push(
    '',
    serviceMode === 'domicilio'
      ? `*Subtotal platos:* ${formatPrice(subtotal)} (+ envío según sector)`
      : `*Total a pagar:* ${formatPrice(subtotal)}`
  );

  if (customer.notes.trim()) {
    lines.push(`*Observaciones:* ${customer.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://api.whatsapp.com/send?phone=${BUSINESS_INFO.whatsappNumber}&text=${encoded}`;
}
