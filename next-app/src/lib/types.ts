// Fresh Market — Core Data Types
// A marketplace connecting shoppers with local fresh market vendors

// ─── Vendor ───────────────────────────────────────────────────
export interface VendorLocation {
  dayOfWeek: number;      // 0=Sunday, 6=Saturday
  marketId?: string;       // if at a registered market
  address: string;        // specific address or cross streets
  city: string;
  state: string;
  zip: string;
  openTime: string;       // e.g., "08:00"
  closeTime: string;      // e.g., "13:00"
  notes: string;          // e.g., "North parking lot near entrance"
}

export interface Vendor {
  id: string;
  farmName: string;
  ownerName: string;
  email: string;
  phone: string;
  description: string;
  vendorType: "farm" | "mobile" | "both";  // farm=fixed location, mobile=moves around, both=has farm + truck
  address: string;        // home base / farm address
  city: string;
  state: string;
  zip: string;
  county: string;
  website: string;
  logoUrl: string;       // vendor logo or farm photo
  coverUrl: string;      // banner/cover image
  markets: string[];     // market IDs this vendor sells at
  locations: VendorLocation[]; // scheduled locations (for mobile vendors)
  categories: string[];  // e.g., ["produce", "eggs", "honey"]
  certifiedOrganic: boolean;
  acceptingOrders: boolean;
  orderLeadHours: number; // minimum hours before pickup
  createdAt: string;
}

// ─── Product ──────────────────────────────────────────────────
export interface Product {
  id: string;
  vendorId: string;
  name: string;
  description: string;
  category: string;       // produce, dairy, meat, baked, eggs, honey, flowers, crafts, other
  pricePerUnit: number;
  unit: string;           // each, lb, bunch, dozen, quart, pint, bag, box
  currency: string;       // USD
  inStock: boolean;
  quantityAvailable: number | null; // null = unlimited
  imageUrl: string;
  seasonal: boolean;
  seasonStart: string;    // month, e.g., "May"
  seasonEnd: string;
  tags: string[];         // e.g., ["organic", "gluten-free", "local"]
  createdAt: string;
  updatedAt: string;
}

// ─── Market ────────────────────────────────────────────────────
export interface Market {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  description: string;
  dayOfWeek: number;      // 0=Sunday, 6=Saturday
  openTime: string;       // e.g., "08:00"
  closeTime: string;      // e.g., "13:00"
  seasonStart: string;    // e.g., "April"
  seasonEnd: string;      // e.g., "November"
  latitude: number;
  longitude: number;
  logoUrl: string;
  website: string;
  contactEmail: string;
  contactPhone: string;
  vendors: string[];      // vendor IDs
  createdAt: string;
}

// ─── Cart & Order ──────────────────────────────────────────────
export interface CartItem {
  productId: string;
  vendorId: string;
  productName: string;
  quantity: number;
  pricePerUnit: number;
  unit: string;
  notes: string;           // special instructions
}

export interface Order {
  id: string;
  shopperId: string;       // for now, device ID or guest
  vendorId: string;
  items: OrderItem[];
  status: OrderStatus;
  total: number;
  pickupMarketId: string;
  pickupDate: string;      // ISO date
  pickupTimeSlot: string;  // e.g., "9:00 AM - 10:00 AM"
  specialInstructions: string;
  paymentMethod: "at_pickup" | "stripe";
  stripeSessionId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  pricePerUnit: number;
  unit: string;
  subtotal: number;
}

export type OrderStatus =
  | "pending"       // placed, awaiting vendor confirmation
  | "confirmed"     // vendor accepted
  | "preparing"     // vendor is getting it ready
  | "ready"         // ready for pickup
  | "completed"     // picked up
  | "cancelled";

// ─── App Data (top-level) ─────────────────────────────────────
export interface AppData {
  vendors: Vendor[];
  products: Product[];
  markets: Market[];
  orders: Order[];
  cart: CartItem[];
  // Current user context (vendor mode or shopper mode)
  currentRole: "shopper" | "vendor";
  currentVendorId: string;   // which vendor profile is active (vendor mode)
  isSetupComplete: boolean;
}

// ─── Product Categories ────────────────────────────────────────
export const PRODUCT_CATEGORIES: { value: string; label: string; icon: string }[] = [
  { value: "produce", label: "Produce", icon: "🥬" },
  { value: "fruit", label: "Fruit", icon: "🍎" },
  { value: "dairy", label: "Dairy & Cheese", icon: "🧀" },
  { value: "meat", label: "Meat & Poultry", icon: "🥩" },
  { value: "eggs", label: "Eggs", icon: "🥚" },
  { value: "baked", label: "Baked Goods", icon: "🍞" },
  { value: "honey", label: "Honey & Preserves", icon: "🍯" },
  { value: "flowers", label: "Flowers & Plants", icon: "🌻" },
  { value: "herbs", label: "Herbs & Spices", icon: "🌿" },
  { value: "crafts", label: "Handmade Crafts", icon: "🧶" },
  { value: "beverages", label: "Beverages", icon: "🫗" },
  { value: "other", label: "Other", icon: "📦" },
];

// ─── Days of Week ─────────────────────────────────────────────
export const DAYS_OF_WEEK = [
  "Sunday", "Monday", "Tuesday", "Wednesday",
  "Thursday", "Friday", "Saturday"
];

// ─── Free Tier Limits ──────────────────────────────────────────
export const BETA_LIMITS = {
  vendors: 1,          // 1 vendor profile on free tier
  products: 10,        // 10 products per vendor
  markets: 3,          // 3 markets listed
  orders: 5,           // 5 orders in history
} as const;

export type BetaLimitKey = keyof typeof BETA_LIMITS;