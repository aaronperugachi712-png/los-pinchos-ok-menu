import type { MenuCategory, MenuItem, PromoReel, ScheduleDay } from '../types/menu';

export const BUSINESS_INFO = {
  name: 'Los Pinchos Ok',
  officialBrandTitle: 'Los Tradicionales Pinchos OK de la Bolívar',
  logoImage: '/assets/aistudio/image_a0f8ac48.png',
  tagline: 'Sabor fresco a la parrilla que encanta a chicos y grandes',
  welcomeMessage:
    '¡Bienvenid@s a Los Pinchos Ok! Preparamos comida fresca a la parrilla, con carnes al carbón, choclo tierno, ensaladas del día y porciones ideales para compartir en familia.',
  address: 'Calle Bolívar 509 y José Joaquín de Olmedo (esquina)',
  city: 'Otavalo, Imbabura — Ecuador',
  whatsappNumber: '593995904515',
  whatsappDisplay: '+593 99 590 4515',
  paymentMethods: ['Efectivo', 'Transferencia bancaria'],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Calle+Bolivar+509+y+Olmedo+Otavalo+Ecuador',
  services: [
    { id: 'local' as const, label: 'En el local', detail: 'Mesas listas y atención al momento' },
    { id: 'llevar' as const, label: 'Para llevar', detail: 'Empaque térmico sin esperas' },
    {
      id: 'domicilio' as const,
      label: 'A domicilio',
      detail: 'Costo adicional según sector en Otavalo',
    },
  ],
};

export const SCHEDULE_DAYS: ScheduleDay[] = [
  { dayIndex: 1, dayName: 'Lunes', open: '12:00', close: '22:00' },
  { dayIndex: 2, dayName: 'Martes', open: '12:00', close: '22:00' },
  { dayIndex: 3, dayName: 'Miércoles', open: '12:00', close: '22:00' },
  { dayIndex: 4, dayName: 'Jueves', open: '12:00', close: '22:00' },
  { dayIndex: 5, dayName: 'Viernes', open: '12:30', close: '22:00' },
  { dayIndex: 6, dayName: 'Sábado', open: '12:00', close: '22:00' },
  { dayIndex: 0, dayName: 'Domingo', open: '16:00', close: '22:00' },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'pinchos',
    label: 'Pinchos y Combos',
    subtitle: 'Nuestra especialidad al carbón con papas, maduros y bebida',
  },
  {
    id: 'hamburguesas',
    label: 'Hamburguesas',
    subtitle: 'Carne asada a la parrilla en pan fresco con vegetales del día',
  },
  {
    id: 'pollo',
    label: 'Pollo',
    subtitle: 'Asado al carbón con guarniciones equilibradas y ensalada fresca',
  },
  {
    id: 'carnes',
    label: 'Carnes y Especiales',
    subtitle: 'Cortes jugosos, menestra tradicional, choclos y choripán',
  },
  {
    id: 'porciones',
    label: 'Porciones',
    subtitle: 'Disponibles en porción completa o 1/2 porción ($1.25)',
  },
  {
    id: 'bebidas',
    label: 'Bebidas',
    subtitle: 'Agua de manantial, Güitig y gaseosas bien frías',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // --- PINCHOS Y COMBOS ---
  {
    id: 'combo-1',
    name: 'Combo 1 + Bebida',
    category: 'pinchos',
    price: 5.0,
    tag: 'Más pedido',
    healthyNote: 'Proteína a la parrilla sin frituras pesadas',
    description:
      'Pincho mixto de carne y pollo asado al carbón, acompañado de papas doradas, maduros y tu gaseosa favorita.',
    image: '/assets/menu/combo-1.webp',
    optionGroup: {
      id: 'bebida',
      label: 'Elige tu bebida incluida',
      options: [
        { id: 'coca', label: 'Coca-Cola' },
        { id: 'sprite', label: 'Sprite' },
        { id: 'fiora', label: 'Inca / Pepsi' },
        { id: 'agua', label: 'Agua sin gas' },
      ],
    },
  },
  {
    id: 'combo-2',
    name: 'Combo 2 + Bebida',
    category: 'pinchos',
    price: 6.25,
    tag: 'Recomendado',
    healthyNote: 'Incluye choclo tierno y ensalada fresca',
    description:
      'Pincho de carne, pollo y embutidos a la parrilla servido con papas maduras, choclo cocinado, ensalada fresca y gaseosa.',
    image: '/assets/menu/combo-2.webp',
    optionGroup: {
      id: 'bebida',
      label: 'Elige tu bebida incluida',
      options: [
        { id: 'coca', label: 'Coca-Cola' },
        { id: 'sprite', label: 'Sprite' },
        { id: 'fiora', label: 'Inca / Pepsi' },
        { id: 'agua', label: 'Agua sin gas' },
      ],
    },
  },
  {
    id: 'combo-completo',
    name: 'Combo Completo',
    category: 'pinchos',
    price: 9.0,
    tag: 'Familiar',
    healthyNote: 'Plato balanceado con arroz, ensalada y doble proteína',
    description:
      'Pincho mixto de carne y pollo, embutidos con vegetales y 1/4 de pollo a la parrilla. Servido con arroz, papas, maduro frito y ensalada.',
    image: '/assets/menu/combo-completo.webp',
  },
  {
    id: 'parrillada-ok',
    name: 'Parrillada OK',
    category: 'pinchos',
    price: 9.0,
    tag: 'Especialidad de la casa',
    description:
      'Selección generosa de carnes jugosas a la parrilla (res, chuleta, pollo y embutido) con papas, maduro, ensalada fresca y aderezos especiales.',
    image: '/assets/menu/parrillada-ok.webp',
  },

  // --- HAMBURGUESAS ---
  {
    id: 'hamburguesa-simple',
    name: 'Hamburguesa Simple',
    category: 'hamburguesas',
    price: 1.75,
    healthyNote: 'Favorita de los niños',
    description:
      'Carne asada a la parrilla con lechuga fresca, tomate jugoso y cebolla en pan suave recién horneado.',
    image: '/assets/menu/hamburguesa-simple.webp',
  },
  {
    id: 'hamburguesa-especial',
    name: 'Hamburguesa Especial',
    category: 'hamburguesas',
    price: 3.0,
    tag: 'Sabor parrilla',
    description:
      'Carne jugosa asada a la parrilla, chorizo, queso cheddar derretido, lechuga, tomate, cebolla, pepinillo y salsas de la casa.',
    image: '/assets/menu/hamburguesa-especial.webp',
  },
  {
    id: 'hamburguesa-completa',
    name: 'Hamburguesa Completa',
    category: 'hamburguesas',
    price: 5.25,
    tag: 'Con papas fritas',
    description:
      'Carne asada, queso derretido, chorizo, vegetales frescos y pepinillo en pan crujiente, servida con canasta de papas fritas.',
    image: '/assets/menu/hamburguesa-completa.webp',
  },

  // --- POLLO ---
  {
    id: 'pollo-parrilla',
    name: 'Pollo a la Parrilla',
    category: 'pollo',
    price: 4.25,
    healthyNote: 'Asado al carbón sin aceite añadido',
    description:
      'Presa jugosa de pollo sazonada y sellada a la parrilla, acompañada de papas doradas, maduro y ensalada fresca del día.',
    image: '/assets/menu/pollo-parrilla.webp',
  },
  {
    id: 'seco-de-pollo',
    name: 'Seco de Pollo',
    category: 'pollo',
    price: 4.25,
    tag: 'Casero',
    healthyNote: 'Equilibrado con arroz, ensalada y presa asada',
    description:
      'Pollo sellado al calor de la parrilla con arroz blanco suave, papas doradas, maduros y ensalada fresca de la casa.',
    image: '/assets/menu/seco-de-pollo.webp',
  },

  // --- CARNES Y ESPECIALES ---
  {
    id: 'menestra',
    name: 'Menestra',
    category: 'carnes',
    price: 5.75,
    tag: 'Elige tu proteína',
    healthyNote: 'Granos ricos en fibra y proteína natural',
    description:
      'Tradicional menestra cremosa con arroz blanco, maduros dorados y una proteína a tu elección: lomo, pollo, pincho o chuleta.',
    image: '/assets/menu/menestra.webp',
    optionGroup: {
      id: 'proteina',
      label: 'Pídelo con un producto',
      options: [
        { id: 'lomo', label: 'Con Lomo asado' },
        { id: 'pollo', label: 'Con Pollo a la parrilla' },
        { id: 'pincho', label: 'Con Pincho' },
        { id: 'chuleta', label: 'Con Chuleta' },
      ],
    },
  },
  {
    id: 'cascarita',
    name: 'Cascarita',
    category: 'carnes',
    price: 6.0,
    description:
      'Corte jugoso de lomo a la parrilla acompañado de papas doradas, maduro asado y ensalada fresca balanceada.',
    image: '/src/assets/images/cascarita_plate_1797452374032.jpg',
  },
  {
    id: 'lomo-asado',
    name: 'Lomo Asado a la Parrilla',
    category: 'carnes',
    price: 8.0,
    tag: 'Corte premium',
    description:
      'Generoso corte de lomo fino tierno y jugoso sellado al carbón, servido con morcilla/embutido, papas, maduro y ensalada.',
    image: '/assets/menu/lomo-asado.webp',
  },
  {
    id: 'picada-mixta-ok',
    name: 'Picada Mixta OK',
    category: 'carnes',
    price: 6.0,
    tag: 'Para compartir',
    description:
      'Base crujiente de tortilla chips con trozos de pollo a la parrilla, chorizo, queso derretido y salsas especiales de la casa.',
    image: '/assets/menu/picada-mixta-ok.webp',
  },
  {
    id: 'festin-especial',
    name: 'Festín Especial',
    category: 'carnes',
    price: 5.5,
    description:
      'Selección variada de chorizos y embutidos artesanales dorados sobre las brasas, ideales para compartir en mesa.',
    image: '/assets/menu/festin-especial.webp',
  },
  {
    id: 'choripan',
    name: 'Choripán',
    category: 'carnes',
    price: 3.0,
    description:
      'Chorizo parrillero asado sobre brasas ardientes, servido en pan fresco crujiente con chimichurri y vegetales.',
    image: '/assets/menu/choripan.webp',
  },
  {
    id: 'choclo-asado',
    name: 'Choclo Asado con Queso',
    category: 'carnes',
    price: 2.0,
    healthyNote: 'Maíz tierno asado al natural',
    description:
      'Choclo tierno asado a la parrilla cubierto con generoso queso fresco rallado. Dulce, saludable y reconfortante.',
    image: '/assets/menu/choclo-asado.webp',
  },
  {
    id: 'choclo-cocinado',
    name: 'Choclo Cocinado con Queso',
    category: 'carnes',
    price: 1.5,
    healthyNote: 'Opción sana para chicos y grandes',
    description:
      'Choclo tierno cocinado al punto exacto acompañado de queso fresco. Nutritivo y perfecto para toda la familia.',
    image: '/assets/menu/choclo-cocinado.webp',
  },

  // --- PORCIONES ---
  {
    id: 'porcion-papas-fritas',
    name: 'Porción de Papas Fritas',
    category: 'porciones',
    price: 2.0,
    description: 'Crujientes papas doradas al momento. Disponible en porción completa o media porción.',
    image: '/assets/menu/porcion-papas-fritas.webp',
    optionGroup: {
      id: 'tamano',
      label: 'Tamaño de porción',
      options: [
        { id: 'completa', label: 'Porción completa ($2.00)', overridePrice: 2.0 },
        { id: 'media', label: '1/2 Porción ($1.25)', overridePrice: 1.25 },
      ],
    },
  },
  {
    id: 'porcion-arroz',
    name: 'Porción de Arroz',
    category: 'porciones',
    price: 1.75,
    description: 'Arroz blanco suelto y caliente del día. Elige porción completa o media porción.',
    image: '/assets/menu/porcion-arroz.webp',
    optionGroup: {
      id: 'tamano',
      label: 'Tamaño de porción',
      options: [
        { id: 'completa', label: 'Porción completa ($1.75)', overridePrice: 1.75 },
        { id: 'media', label: '1/2 Porción ($1.25)', overridePrice: 1.25 },
      ],
    },
  },
  {
    id: 'porcion-papas-cocinadas',
    name: 'Porción de Papas Cocinadas',
    category: 'porciones',
    price: 1.75,
    healthyNote: 'Cocinadas al vapor sin aceite',
    description: 'Papas enteras cocinadas suaves y naturales, ideales como acompañamiento sano.',
    image: '/assets/menu/porcion-papas-cocinadas.webp',
    optionGroup: {
      id: 'tamano',
      label: 'Tamaño de porción',
      options: [
        { id: 'completa', label: 'Porción completa ($1.75)', overridePrice: 1.75 },
        { id: 'media', label: '1/2 Porción ($1.25)', overridePrice: 1.25 },
      ],
    },
  },
  {
    id: 'porcion-maduros',
    name: 'Porción de Maduros',
    category: 'porciones',
    price: 1.75,
    description: 'Tajadas de plátano maduro doradas y dulces para acompañar cualquier plato.',
    image: '/assets/menu/porcion-maduros.webp',
    optionGroup: {
      id: 'tamano',
      label: 'Tamaño de porción',
      options: [
        { id: 'completa', label: 'Porción completa ($1.75)', overridePrice: 1.75 },
        { id: 'media', label: '1/2 Porción ($1.25)', overridePrice: 1.25 },
      ],
    },
  },
  {
    id: 'porcion-menestra',
    name: 'Porción de Menestra',
    category: 'porciones',
    price: 1.75,
    healthyNote: 'Fuente natural de hierro y fibra',
    description: 'Porción caliente de menestra casera de frejol o lenteja.',
    image: '/assets/menu/porcion-menestra.webp',
    optionGroup: {
      id: 'tamano',
      label: 'Tamaño de porción',
      options: [
        { id: 'completa', label: 'Porción completa ($1.75)', overridePrice: 1.75 },
        { id: 'media', label: '1/2 Porción ($1.25)', overridePrice: 1.25 },
      ],
    },
  },

  // --- BEBIDAS ---
  {
    id: 'coca-cola',
    name: 'Gaseosa Personal',
    category: 'bebidas',
    price: 0.6,
    description: 'Coca-Cola, Sprite, 7Up, Pepsi o Inca en presentación personal bien fría.',
    image: '/assets/menu/coca-cola.webp',
    optionGroup: {
      id: 'sabor',
      label: 'Elige tu sabor',
      options: [
        { id: 'coca', label: 'Coca-Cola' },
        { id: 'sprite', label: 'Sprite' },
        { id: 'sevenup', label: '7Up' },
        { id: 'pepsi', label: 'Pepsi' },
        { id: 'inca', label: 'Inca' },
      ],
    },
  },
  {
    id: 'agua',
    name: 'Agua de Manantial',
    category: 'bebidas',
    price: 0.75,
    healthyNote: 'Hidratación pura y natural',
    description: 'Botella personal de agua pura de manantial bien refrescante.',
    image: '/assets/menu/agua.webp',
  },
  {
    id: 'guitig',
    name: 'Güitig con Gas',
    category: 'bebidas',
    price: 1.0,
    description: 'Refrescante agua mineral naturalmente gasificada.',
    image: '/assets/menu/guitig.webp',
  },
  {
    id: 'colas-flacas',
    name: 'Colas Flacas / Familiar',
    category: 'bebidas',
    price: 2.0,
    description: 'Botella familiar para compartir con combos y parrilladas.',
    image: '/assets/menu/colas-flacas.webp',
  },
];

export const PROMO_REELS: PromoReel[] = [
  {
    id: 'reel-pinchos',
    title: 'Pinchos al Carbón en Vivo',
    kicker: 'Especialidad Otavalo',
    headline: 'Combo 1 & Combo 2 desde $5.00',
    subline: 'Carne, pollo, choclo tierno y ensalada fresca directo de las brasas',
    dishId: 'combo-2',
    accentLabel: 'Más vendido en local y domicilio',
    images: [
      '/assets/menu/combo-2.webp',
      '/assets/menu/combo-1.webp',
      '/assets/menu/combo-completo.webp',
    ],
  },
  {
    id: 'reel-parrillada',
    title: 'Parrillada OK para Compartir',
    kicker: 'Chicos y Grandes',
    headline: 'Parrillada OK y Lomo Asado',
    subline: 'Cortes jugosos a la parrilla con papas, maduros y vegetales frescos',
    dishId: 'parrillada-ok',
    accentLabel: 'Envío a domicilio según sector',
    images: [
      '/assets/menu/parrillada-ok.webp',
      '/assets/menu/lomo-asado.webp',
      '/src/assets/images/cascarita_plate_1797452374032.jpg',
    ],
  },
  {
    id: 'reel-burgers',
    title: 'Hamburguesas a la Parrilla',
    kicker: 'Desde $1.75',
    headline: 'Simple, Especial o Completa',
    subline: 'Pan crujiente, queso derretido y carne sellada al carbón',
    dishId: 'hamburguesa-completa',
    accentLabel: 'Favorita para llevar',
    images: [
      '/assets/menu/hamburguesa-completa.webp',
      '/assets/menu/hamburguesa-especial.webp',
      '/assets/menu/hamburguesa-simple.webp',
    ],
  },
  {
    id: 'reel-sano',
    title: 'Opciones Sanas y Caseras',
    kicker: 'Nutritivo y Natural',
    headline: 'Pollo, Menestra y Choclo con Queso',
    subline: 'Asados al carbón, granos caseros y maíz tierno para toda la familia',
    dishId: 'pollo-parrilla',
    accentLabel: 'Preparado al instante',
    images: [
      '/assets/menu/pollo-parrilla.webp',
      '/assets/menu/menestra.webp',
      '/assets/menu/choclo-asado.webp',
    ],
  },
];
