"use client";

import { createContext, useContext, useState, useEffect, useRef, useCallback, ReactNode } from "react";
import { AppData, CartItem, Product, Vendor, Order, OrderStatus } from "@/lib/types";
import { loadData, saveData, genId, atLimit } from "@/lib/db";
import { PRODUCT_CATEGORIES } from "@/lib/types";

const APP_VERSION = "0.1.0";

interface AppContextType {
  data: AppData;
  updateData: (updater: (prev: AppData) => AppData, toastMsg?: string) => void;
  toast: string;
  // Shorthand helpers
  addProduct: (p: Omit<Product, "id" | "createdAt" | "updatedAt">) => string | null;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addVendor: (v: Omit<Vendor, "id" | "createdAt">) => string | null;
  updateVendor: (id: string, updates: Partial<Vendor>) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  updateCartItem: (productId: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: (order: Omit<Order, "id" | "createdAt" | "updatedAt">) => string;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  isAtLimit: (key: "vendors" | "products" | "markets" | "orders") => boolean;
  cartTotal: number;
  cartCount: number;
}

const AppContext = createContext<AppContextType | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData | null>(null);
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    loadData().then((d) => setData(d));
  }, []);

  const updateData = useCallback((updater: (prev: AppData) => AppData, toastMsg?: string) => {
    setData((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      saveData(next);
      if (toastMsg) {
        setToast(toastMsg);
        if (toastTimer.current) clearTimeout(toastTimer.current as unknown as number);
        toastTimer.current = setTimeout(() => setToast(""), 2500);
      }
      return next;
    });
  }, []);

  // ─── Product helpers ───
  const addProduct = useCallback((p: Omit<Product, "id" | "createdAt" | "updatedAt">): string | null => {
    const id = genId();
    const now = new Date().toISOString();
    const product: Product = { ...p, id, createdAt: now, updatedAt: now } as Product;
    setData((prev) => {
      if (!prev) return prev;
      if (prev.products.filter((x) => x.vendorId === p.vendorId).length >= 10) return prev; // beta limit
      const next = { ...prev, products: [...prev.products, product] };
      saveData(next);
      return next;
    });
    return id;
  }, []);

  const updateProduct = useCallback((id: string, updates: Partial<Product>) => {
    updateData((prev) => ({
      ...prev,
      products: prev.products.map((p) => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p),
    }));
  }, [updateData]);

  const deleteProduct = useCallback((id: string) => {
    updateData((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }), "Product deleted");
  }, [updateData]);

  // ─── Vendor helpers ───
  const addVendor = useCallback((v: Omit<Vendor, "id" | "createdAt">): string | null => {
    const id = genId();
    const vendor: Vendor = { ...v, id, createdAt: new Date().toISOString() } as Vendor;
    setData((prev) => {
      if (!prev) return prev;
      if (prev.vendors.length >= 1) return prev; // beta: 1 vendor
      const next = { ...prev, vendors: [...prev.vendors, vendor] };
      saveData(next);
      return next;
    });
    return id;
  }, []);

  const updateVendor = useCallback((id: string, updates: Partial<Vendor>) => {
    updateData((prev) => ({
      ...prev,
      vendors: prev.vendors.map((v) => v.id === id ? { ...v, ...updates } : v),
    }));
  }, [updateData]);

  // ─── Cart helpers ───
  const addToCart = useCallback((item: CartItem) => {
    updateData((prev) => {
      const existing = prev.cart.find((c) => c.productId === item.productId);
      if (existing) {
        return {
          ...prev,
          cart: prev.cart.map((c) =>
            c.productId === item.productId ? { ...c, quantity: c.quantity + item.quantity } : c
          ),
        };
      }
      return { ...prev, cart: [...prev.cart, item] };
    }, "Added to cart");
  }, [updateData]);

  const removeFromCart = useCallback((productId: string) => {
    updateData((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.productId !== productId),
    }), "Removed from cart");
  }, [updateData]);

  const updateCartItem = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    updateData((prev) => ({
      ...prev,
      cart: prev.cart.map((c) => c.productId === productId ? { ...c, quantity } : c),
    }));
  }, [updateData, removeFromCart]);

  const clearCart = useCallback(() => {
    updateData((prev) => ({ ...prev, cart: [] }), "Cart cleared");
  }, [updateData]);

  // ─── Order helpers ───
  const placeOrder = useCallback((order: Omit<Order, "id" | "createdAt" | "updatedAt">): string => {
    const id = genId();
    const now = new Date().toISOString();
    const full: Order = { ...order, id, createdAt: now, updatedAt: now } as Order;
    setData((prev) => {
      if (!prev) return prev;
      const next = { ...prev, orders: [...prev.orders, full], cart: [] };
      saveData(next);
      return next;
    });
    setToast("Order placed! 🎉");
    if (toastTimer.current) clearTimeout(toastTimer.current as unknown as number);
    toastTimer.current = setTimeout(() => setToast(""), 2500);
    return id;
  }, []);

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    updateData((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
      ),
    }));
  }, [updateData]);

  const isAtLimit = useCallback((key: "vendors" | "products" | "markets" | "orders"): boolean => {
    if (!data) return false;
    return atLimit(data, key);
  }, [data]);

  const cartTotal = data ? data.cart.reduce((sum, c) => sum + c.pricePerUnit * c.quantity, 0) : 0;
  const cartCount = data ? data.cart.reduce((sum, c) => sum + c.quantity, 0) : 0;

  if (!data) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "2rem", marginBottom: 8 }}>🌾</div>
          <div style={{ color: "#6b7280" }}>Loading Fresh Market…</div>
        </div>
      </div>
    );
  }

  return (
    <AppContext.Provider value={{
      data, updateData, toast,
      addProduct, updateProduct, deleteProduct,
      addVendor, updateVendor,
      addToCart, removeFromCart, updateCartItem, clearCart,
      placeOrder, updateOrderStatus,
      isAtLimit, cartTotal, cartCount,
    }}>
      {children}
    </AppContext.Provider>
  );
}