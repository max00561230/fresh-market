// ─── Import types ──────────────────────────────────────────────────
import { AppData, Product, Vendor, Market, CartItem, Order, VendorLocation } from "./types";
import { BETA_LIMITS, BetaLimitKey } from "./types";

const DB_NAME = "fresh-market-app";
const DB_VERSION = 1;
const STORE_NAME = "app";

// ─── Blank / Default Data ──────────────────────────────────────
export const blankData: AppData = {
  vendors: [],
  products: [],
  markets: [],
  orders: [],
  cart: [],
  currentRole: "shopper",
  currentVendorId: "",
  isSetupComplete: false,
};

// ─── Demo Data (first launch) ──────────────────────────────────
export const demoData: AppData = {
  vendors: [
    {
      id: "v1",
      farmName: "Green Valley Farm",
      ownerName: "Sarah Johnson",
      email: "sarah@greenvalley.com",
      phone: "(555) 123-4567",
      description: "Family-owned organic farm growing seasonal produce, free-range eggs, and raw honey since 2012.",
      vendorType: "farm",
      address: "123 Valley Road",
      city: "Halifax",
      state: "NC",
      zip: "27839",
      county: "Halifax",
      website: "https://greenvalley.example",
      logoUrl: "",
      coverUrl: "",
      markets: ["m1"],
      locations: [],
      categories: ["produce", "eggs", "honey"],
      certifiedOrganic: true,
      acceptingOrders: true,
      orderLeadHours: 12,
      createdAt: new Date().toISOString(),
    },
    {
      id: "v2",
      farmName: "Roaming Roots Produce Truck",
      ownerName: "Marcus Williams",
      email: "marcus@roamingroots.com",
      phone: "(555) 987-6543",
      description: "Fresh fruits and veggies straight from the truck! We move between markets every day — catch us wherever we park.",
      vendorType: "mobile",
      address: "",  // mobile — no fixed address
      city: "",
      state: "NC",
      zip: "",
      county: "",
      website: "",
      logoUrl: "",
      coverUrl: "",
      markets: ["m1", "m2"],
      locations: [
        { dayOfWeek: 2, address: "200 Main St", city: "Weldon", state: "NC", zip: "27890", openTime: "07:00", closeTime: "11:00", notes: "Town Hall parking lot", marketId: undefined },
        { dayOfWeek: 4, address: "50 Market Ave", city: "Halifax", state: "NC", zip: "27839", openTime: "08:00", closeTime: "12:00", notes: "By the river", marketId: "m1" },
        { dayOfWeek: 6, address: "254 US-301", city: "Halifax", state: "NC", zip: "27839", openTime: "08:00", closeTime: "13:00", notes: "", marketId: "m1" },
      ] as VendorLocation[],
      categories: ["produce", "fruit"],
      certifiedOrganic: false,
      acceptingOrders: true,
      orderLeadHours: 6,
      createdAt: new Date().toISOString(),
    },
  ],
  products: [
    {
      id: "p1",
      vendorId: "v1",
      name: "Heirloom Tomatoes",
      description: "Grown organically, freshly picked. Perfect for salads and sandwiches.",
      category: "produce",
      pricePerUnit: 4.0,
      unit: "lb",
      currency: "USD",
      inStock: true,
      quantityAvailable: null,
      imageUrl: "",
      seasonal: true,
      seasonStart: "June",
      seasonEnd: "September",
      tags: ["organic", "heirloom", "seasonal"],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "p2",
      vendorId: "v1",
      name: "Free-Range Eggs",
      description: "Pasture-raised chicken eggs. Rich golden yolks.",
      category: "eggs",
      pricePerUnit: 6.0,
      unit: "dozen",
      currency: "USD",
      inStock: true,
      quantityAvailable: 20,
      imageUrl: "",
      seasonal: false,
      seasonStart: "",
      seasonEnd: "",
      tags: ["free-range", "pasture-raised"],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "p3",
      vendorId: "v1",
      name: "Raw Wildflower Honey",
      description: "Unfiltered raw honey from our own hives. 16 oz jar.",
      category: "honey",
      pricePerUnit: 12.0,
      unit: "each",
      currency: "USD",
      inStock: true,
      quantityAvailable: 15,
      imageUrl: "",
      seasonal: false,
      seasonStart: "",
      seasonEnd: "",
      tags: ["raw", "local", "unfiltered"],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "p4",
      vendorId: "v1",
      name: "Sweet Corn",
      description: "Fresh-picked sweet corn, perfect for grilling or boiling.",
      category: "produce",
      pricePerUnit: 0.75,
      unit: "each",
      currency: "USD",
      inStock: true,
      quantityAvailable: 50,
      imageUrl: "",
      seasonal: true,
      seasonStart: "July",
      seasonEnd: "September",
      tags: ["sweet corn", "fresh"],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "p5",
      vendorId: "v1",
      name: "Butternut Squash",
      description: "Organic butternut squash, great for roasting or soup.",
      category: "produce",
      pricePerUnit: 3.5,
      unit: "each",
      currency: "USD",
      inStock: true,
      quantityAvailable: null,
      imageUrl: "",
      seasonal: true,
      seasonStart: "September",
      seasonEnd: "November",
      tags: ["organic", "winter squash"],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "p6",
      vendorId: "v2",
      name: "Fresh Strawberries",
      description: "Hand-picked strawberries, sweet and juicy. Available by the pint.",
      category: "fruit",
      pricePerUnit: 5.0,
      unit: "pint",
      currency: "USD",
      inStock: true,
      quantityAvailable: 30,
      imageUrl: "",
      seasonal: true,
      seasonStart: "April",
      seasonEnd: "June",
      tags: ["local", "hand-picked", "no-spray"],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "p7",
      vendorId: "v2",
      name: "Watermelon",
      description: "Seedless watermelon, perfect for summer. Sold whole.",
      category: "fruit",
      pricePerUnit: 8.0,
      unit: "each",
      currency: "USD",
      inStock: true,
      quantityAvailable: 15,
      imageUrl: "",
      seasonal: true,
      seasonStart: "June",
      seasonEnd: "August",
      tags: ["seedless", "summer"],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "p8",
      vendorId: "v2",
      name: "Mixed Greens Bag",
      description: "Fresh salad mix — lettuce, spinach, arugula. Washed and ready to eat.",
      category: "produce",
      pricePerUnit: 4.5,
      unit: "bag",
      currency: "USD",
      inStock: true,
      quantityAvailable: null,
      imageUrl: "",
      seasonal: false,
      seasonStart: "",
      seasonEnd: "",
      tags: ["salad mix", "fresh", "washed"],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  markets: [
    {
      id: "m1",
      name: "Halifax Farmers Market",
      address: "254 US-301",
      city: "Halifax",
      state: "NC",
      zip: "27839",
      description: "Saturday morning market with local produce, crafts, and live music.",
      dayOfWeek: 6,
      openTime: "08:00",
      closeTime: "13:00",
      seasonStart: "April",
      seasonEnd: "November",
      latitude: 36.4603,
      longitude: -77.5836,
      logoUrl: "",
      website: "",
      contactEmail: "info@halifaxmarket.example",
      contactPhone: "(555) 000-0001",
      vendors: ["v1", "v2"],
      createdAt: new Date().toISOString(),
    },
    {
      id: "m2",
      name: "Weldon Wednesday Market",
      address: "200 Main St",
      city: "Weldon",
      state: "NC",
      zip: "27890",
      description: "Mid-week market every Wednesday. Fresh produce, baked goods, and artisan crafts.",
      dayOfWeek: 3,
      openTime: "07:00",
      closeTime: "12:00",
      seasonStart: "May",
      seasonEnd: "October",
      latitude: 36.4542,
      longitude: -77.5967,
      logoUrl: "",
      website: "",
      contactEmail: "info@weldonmarket.example",
      contactPhone: "(555) 000-0002",
      vendors: ["v2"],
      createdAt: new Date().toISOString(),
    },
  ],
  orders: [],
  cart: [],
  currentRole: "shopper",
  currentVendorId: "",
  isSetupComplete: false,
};

// ─── IndexedDB Helpers ──────────────────────────────────────────
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadData(): Promise<AppData> {
  const db = await openDB();
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.get("data");
    req.onsuccess = () => {
      if (req.result) {
        resolve({ ...blankData, ...req.result });
      } else {
        // First launch — load demo data
        resolve(demoData);
      }
    };
    req.onerror = () => resolve(demoData);
  });
}

export async function saveData(data: AppData): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.put(data, "data");
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function isFirstLaunch(): Promise<boolean> {
  const db = await openDB();
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.get("data");
    req.onsuccess = () => resolve(!req.result);
    req.onerror = () => resolve(true);
  });
}

// ─── Limit Checks ───────────────────────────────────────────────
export function atLimit(data: AppData, key: BetaLimitKey): boolean {
  if (data.isSetupComplete === undefined) return false; // safety
  const limit = BETA_LIMITS[key];
  if (limit === undefined || limit === Infinity) return false;
  const current = data[key] as unknown[];
  return current.length >= limit;
}

// ─── ID Generator ───────────────────────────────────────────────
export function genId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// ─── License Key Validation ─────────────────────────────────────
export function validateLicenseKey(key: string): boolean {
  const re = /^JRT-([A-Z0-9]{8})-([A-Z0-9]{8})-([A-Z0-9]{8})$/;
  const m = key.match(re);
  if (!m) return false;
  const sum = m[1].split("").reduce((a, c) => a + c.charCodeAt(0), 0)
    + m[2].split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const hex = (sum % 256).toString(16).toUpperCase().padStart(2, "0");
  return m[3].startsWith(hex);
}