import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/menuData';
import {
  buildWhatsAppOrderText,
  buildWhatsAppUrl,
  computeCartSummary,
  filterMenuItems,
  formatPrice,
  getStoreOpenStatus,
  resolveUnitPrice,
} from './orderUtils';

test('updated photo prices are accurately reflected in MENU_ITEMS', () => {
  const priceById = Object.fromEntries(MENU_ITEMS.map((item) => [item.id, item.price]));
  assert.equal(priceById['combo-1'], 5.0);
  assert.equal(priceById['combo-2'], 6.25);
  assert.equal(priceById['combo-completo'], 9.0);
  assert.equal(priceById['parrillada-ok'], 9.0);
  assert.equal(priceById['hamburguesa-simple'], 1.75);
  assert.equal(priceById['hamburguesa-especial'], 3.0);
  assert.equal(priceById['hamburguesa-completa'], 5.25);
  assert.equal(priceById['pollo-parrilla'], 4.25);
  assert.equal(priceById['seco-de-pollo'], 4.25);
  assert.equal(priceById['menestra'], 5.75);
  assert.equal(priceById['cascarita'], 6.0);
  assert.equal(priceById['lomo-asado'], 8.0);
  assert.equal(priceById['picada-mixta-ok'], 6.0);
  assert.equal(priceById['festin-especial'], 5.5);
  assert.equal(priceById['choripan'], 3.0);
  assert.equal(priceById['choclo-asado'], 2.0);
  assert.equal(priceById['choclo-cocinado'], 1.5);
});

test('resolveUnitPrice handles 1/2 porción ($1.25) vs porción completa', () => {
  const papasFritas = MENU_ITEMS.find((i) => i.id === 'porcion-papas-fritas')!;
  assert.equal(resolveUnitPrice(papasFritas, 'completa'), 2.0);
  assert.equal(resolveUnitPrice(papasFritas, 'media'), 1.25);

  const arroz = MENU_ITEMS.find((i) => i.id === 'porcion-arroz')!;
  assert.equal(resolveUnitPrice(arroz, 'completa'), 1.75);
  assert.equal(resolveUnitPrice(arroz, 'media'), 1.25);
});

test('filterMenuItems filters by category and search query', () => {
  const burgers = filterMenuItems(MENU_ITEMS, 'hamburguesas', '');
  assert.equal(burgers.length, 3);

  const pollo = filterMenuItems(MENU_ITEMS, 'pollo', '');
  assert.equal(pollo.length, 2);

  const chocloSearch = filterMenuItems(MENU_ITEMS, 'all', 'choclo');
  assert.equal(chocloSearch.length, 3);
});

test('computeCartSummary and WhatsApp message formatting calculate accurate totals', () => {
  const cart = [
    {
      cartKey: 'combo-2-coca',
      dishId: 'combo-2',
      name: 'Combo 2 + Bebida',
      image: '/assets/menu/combo-2.webp',
      unitPrice: 6.25,
      quantity: 2,
      selectedOptionLabel: 'Coca-Cola',
    },
    {
      cartKey: 'porcion-papas-fritas-media',
      dishId: 'porcion-papas-fritas',
      name: 'Porción de Papas Fritas',
      image: '/assets/menu/porcion-papas-fritas.webp',
      unitPrice: 1.25,
      quantity: 1,
      selectedOptionLabel: '1/2 Porción ($1.25)',
    },
  ];

  const summary = computeCartSummary(cart);
  assert.equal(summary.totalItems, 3);
  assert.equal(summary.subtotal, 13.75);
  assert.equal(formatPrice(summary.subtotal), '$13.75');

  const msg = buildWhatsAppOrderText(cart, 'domicilio', {
    name: 'Carlos',
    phone: '0991234567',
    address: 'Bolívar y Sucre',
    notes: 'Sin cebolla',
    paymentMethod: 'transferencia',
  });

  assert.match(msg, /Los Pinchos Ok/);
  assert.match(msg, /Transferencia bancaria/);
  assert.match(msg, /costo de envío según sector/);
  assert.match(msg, /2x Combo 2 \+ Bebida \(Coca-Cola\) — \$12\.50/);
  assert.match(msg, /1x Porción de Papas Fritas \(1\/2 Porción \(\$1\.25\)\) — \$1\.25/);
  assert.match(msg, /\*Subtotal platos:\* \$13\.75/);

  const url = buildWhatsAppUrl(msg);
  assert.ok(url.startsWith('https://api.whatsapp.com/send?phone=593995904515&text='));
});

test('getStoreOpenStatus checks schedule accurately', () => {
  // Wednesday at 14:30 -> Open (12:00 - 22:00)
  const wedOpen = new Date('2026-12-16T14:30:00');
  assert.equal(getStoreOpenStatus(wedOpen).isOpen, true);

  // Sunday at 13:00 -> Closed (opens 16:00)
  const sunClosed = new Date('2026-12-20T13:00:00');
  assert.equal(getStoreOpenStatus(sunClosed).isOpen, false);
});
