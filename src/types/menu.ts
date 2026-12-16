export type MenuCategoryId =
  | 'pinchos'
  | 'hamburguesas'
  | 'pollo'
  | 'carnes'
  | 'porciones'
  | 'bebidas';

export type FilterCategoryId = 'all' | MenuCategoryId;

export interface DishOption {
  id: string;
  label: string;
  /** Absolute price override when selected (used for 1/2 Porción $1.25 vs Porción $2.00/$1.75) */
  overridePrice?: number;
}

export interface DishOptionGroup {
  id: string;
  label: string;
  options: DishOption[];
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  price: number;
  description: string;
  image: string;
  tag?: string;
  healthyNote?: string;
  optionGroup?: DishOptionGroup;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
}

export interface CartItem {
  cartKey: string;
  dishId: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  selectedOptionLabel?: string;
  notes?: string;
}

export type ServiceMode = 'local' | 'llevar' | 'domicilio';

export type PaymentMethod = 'efectivo' | 'transferencia';

export interface OrderCustomerDetails {
  name: string;
  phone: string;
  address: string;
  notes: string;
  paymentMethod: PaymentMethod;
  cashAmount?: string;
}

export interface ScheduleDay {
  dayIndex: number; // 0 = Domingo ... 6 = Sábado
  dayName: string;
  open: string; // HH:MM
  close: string; // HH:MM
}

export interface PromoReel {
  id: string;
  title: string;
  kicker: string;
  headline: string;
  subline: string;
  dishId: string;
  accentLabel: string;
  images: string[];
}
