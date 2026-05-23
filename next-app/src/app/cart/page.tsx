"use client";

import { useApp } from "@/lib/context";
import { CartItem } from "@/lib/types";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { data, updateData, removeFromCart: removeItem } = useApp();
  const router = useRouter();
  const [pickupMarket, setPickupMarket] = useState(data.markets[0]?.id || "");
  const [pickupDate, setPickupDate] = useState("");
  [,,];
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const cart = data.cart;
  const cartTotal = cart.reduce((sum, item) => sum + item.pricePerUnit * item.quantity, 0);

  // Group cart items by vendor
  const itemsByVendor = cart.reduce((acc, item) => {
    if (!acc[item.vendorId]) acc[item.vendorId] = [];
    acc[item.vendorId].push(item);
    return acc;
  }, {} as Record<string, CartItem[]>);

  const updateQuantity = (productId: string, newQty: number) => {
    if (newQty <= 0) {
      removeItem(productId);
    } else {
      updateData((prev) => ({
        ...prev,
        cart: prev.cart.map((item) =>
          item.productId === productId ? { ...item, quantity: newQty } : item
        ),
      }));
    }
  };

  const placeOrder = () => {
    if (cart.length === 0 || !pickupMarket || !pickupDate) return;

    const vendorIds = [...new Set(cart.map((item) => item.vendorId))];

    // Create one order per vendor
    const newOrders = vendorIds.map((vendorId) => {
      const vendorItems = cart.filter((item) => item.vendorId === vendorId);
      return {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        shopperId: "guest",
        vendorId,
        items: vendorItems.map((item) => ({
          productId: item.productId,
          productName: item.productName,
          quantity: item.quantity,
          pricePerUnit: item.pricePerUnit,
          unit: item.unit,
          subtotal: item.pricePerUnit * item.quantity,
        })),
        status: "pending" as const,
        total: vendorItems.reduce((sum, item) => sum + item.pricePerUnit * item.quantity, 0),
        pickupMarketId: pickupMarket,
        pickupDate,
        pickupTimeSlot: "",
        specialInstructions,
        paymentMethod: "at_pickup" as const,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    });

    updateData((prev) => ({
      ...prev,
      orders: [...prev.orders, ...newOrders],
      cart: [],
    }));
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="empty-state">
        <div className="emoji">🎉</div>
        <h2>Order Placed!</h2>
        <p>Your order has been sent to the vendor(s). You&apos;ll pick up at the market on your selected date.</p>
        <p className="text-sm text-[var(--text-muted)] mt-2">Pay at pickup — cash or card, whichever the vendor accepts.</p>
        <div className="flex gap-3 mt-4">
          <button className="btn btn-primary" onClick={() => router.push("/orders")}>
            View Orders
          </button>
          <button className="btn btn-secondary" onClick={() => router.push("/marketplace")}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="empty-state">
        <div className="emoji">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Browse the marketplace to find fresh local products.</p>
        <button className="btn btn-primary mt-4" onClick={() => router.push("/marketplace")}>
          Browse Marketplace
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="section-header">
        <span className="emoji">🛒</span>
        <h2>Cart</h2>
        <span className="text-sm text-[var(--text-muted)] ml-auto">{cart.length} item{cart.length !== 1 ? "s" : ""}</span>
      </div>

      {/* Cart items grouped by vendor */}
      {Object.entries(itemsByVendor).map(([vendorId, items]) => {
        const vendor = data.vendors.find((v) => v.id === vendorId);
        const vendorTotal = items.reduce((sum, item) => sum + item.pricePerUnit * item.quantity, 0);
        return (
          <div key={vendorId} className="card mb-4">
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                style={{ background: "var(--brand)" }}
              >
                {vendor?.farmName?.[0] || "?"}
              </div>
              <div>
                <div className="font-semibold text-sm">{vendor?.farmName || "Unknown Vendor"}</div>
                {vendor && (vendor.vendorType === "mobile" || vendor.vendorType === "both") && (
                  <div className="text-xs text-amber-600 font-medium">🚚 Mobile vendor</div>
                )}
              </div>
            </div>

            {items.map((item) => (
              <div
                key={item.productId}
                className="flex items-center justify-between py-2 border-b border-[var(--border)] last:border-b-0"
              >
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{item.productName}</div>
                  <div className="text-xs text-[var(--text-muted)]">
                    ${item.pricePerUnit.toFixed(2)} / {item.unit}
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-3">
                  <div className="flex items-center bg-gray-100 rounded-lg">
                    <button
                      className="w-8 h-8 flex items-center justify-center text-lg font-bold text-[var(--text)] hover:bg-gray-200 rounded-l-lg"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                    <button
                      className="w-8 h-8 flex items-center justify-center text-lg font-bold text-[var(--text)] hover:bg-gray-200 rounded-r-lg"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <div className="text-right w-16">
                    <div className="font-semibold text-sm">${(item.pricePerUnit * item.quantity).toFixed(2)}</div>
                  </div>
                  <button
                    className="text-red-400 hover:text-red-600 text-sm ml-1"
                    onClick={() => removeItem(item.productId)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}

            <div className="flex justify-between mt-2 pt-2 border-t border-[var(--border)]">
              <span className="text-sm text-[var(--text-muted)]">Vendor subtotal</span>
              <span className="font-bold text-sm">${vendorTotal.toFixed(2)}</span>
            </div>
          </div>
        );
      })}

      {/* Pickup details */}
      <div className="card mb-4">
        <h3 style={{ marginBottom: 12 }}>🏪 Pickup Details</h3>

        <div className="flex flex-col gap-3">
          <div>
            <label className="text-sm font-medium text-[var(--text)] mb-1 block">Market</label>
            <select
              className="input"
              value={pickupMarket}
              onChange={(e) => setPickupMarket(e.target.value)}
            >
              <option value="">Select a market</option>
              {data.markets.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} — {m.city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-[var(--text)] mb-1 block">Pickup Date</label>
            <input
              type="date"
              className="input"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-[var(--text)] mb-1 block">Special Instructions (optional)</label>
            <textarea
              className="input"
              rows={2}
              placeholder="Any special requests or notes…"
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Order summary */}
      <div className="card" style={{ background: "var(--brand)", color: "#fff" }}>
        <h3 className="font-bold text-lg">Order Summary</h3>
        <div className="flex justify-between mt-2">
          <span>Items ({cart.length})</span>
          <span>${cartTotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm opacity-80">
          <span>Payment</span>
          <span>Pay at pickup</span>
        </div>
        <div className="border-t border-white/30 mt-2 pt-2 flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>${cartTotal.toFixed(2)}</span>
        </div>

        <button
          className="btn w-full mt-4"
          style={{
            background: "#fff",
            color: "var(--brand)",
            fontWeight: 700,
          }}
          onClick={placeOrder}
          disabled={cart.length === 0 || !pickupMarket || !pickupDate}
        >
          Place Order — ${cartTotal.toFixed(2)}
        </button>
      </div>
    </div>
  );
}