"use client";

import { useApp } from "@/lib/context";
import { OrderStatus } from "@/lib/types";
import { useState } from "react";

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; icon: string }> = {
  pending: { label: "Pending", color: "#f59e0b", icon: "⏳" },
  confirmed: { label: "Confirmed", color: "#3b82f6", icon: "✓" },
  preparing: { label: "Preparing", color: "#8b5cf6", icon: "📦" },
  ready: { label: "Ready for Pickup", color: "#10b981", icon: "✅" },
  completed: { label: "Completed", color: "#6b7280", icon: "✓" },
  cancelled: { label: "Cancelled", color: "#ef4444", icon: "✕" },
};

export default function OrdersPage() {
  const { data, updateOrderStatus } = useApp();
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  let orders = [...data.orders].reverse(); // newest first

  if (filter === "active") {
    orders = orders.filter((o) => !["completed", "cancelled"].includes(o.status));
  } else if (filter === "completed") {
    orders = orders.filter((o) => ["completed", "cancelled"].includes(o.status));
  }

  const cancelOrder = (orderId: string) => {
    updateOrderStatus(orderId, "cancelled");
  };

  return (
    <div>
      <div className="section-header">
        <span className="emoji">📋</span>
        <h2>My Orders</h2>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-4">
        {(["all", "active", "completed"] as const).map((f) => (
          <button
            key={f}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${filter === f ? "bg-[var(--brand)] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
            onClick={() => setFilter(f)}
          >
            {f === "all" ? "All" : f === "active" ? "Active" : "Completed"}
          </button>
        ))}
      </div>

      {orders.length > 0 ? (
        <div className="flex flex-col gap-3">
          {orders.map((order) => {
            const vendor = data.vendors.find((v) => v.id === order.vendorId);
            const market = data.markets.find((m) => m.id === order.pickupMarketId);
            const statusCfg = STATUS_CONFIG[order.status];
            return (
              <div key={order.id} className="card">
                {/* Header */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                      style={{ background: "var(--brand)" }}
                    >
                      {vendor?.farmName?.[0] || "?"}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{vendor?.farmName || "Vendor"}</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <span
                    className="text-xs font-semibold px-2 py-1 rounded-full"
                    style={{
                      background: `${statusCfg.color}15`,
                      color: statusCfg.color,
                    }}
                  >
                    {statusCfg.icon} {statusCfg.label}
                  </span>
                </div>

                {/* Items */}
                <div className="flex flex-col gap-1 mb-2">
                  {order.items.map((item) => (
                    <div key={item.productId} className="flex justify-between text-sm">
                      <span>{item.quantity}× {item.productName}</span>
                      <span>${item.subtotal.toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {/* Pickup info */}
                {market && (
                  <div className="text-xs text-[var(--text-muted)] mb-2">
                    🏪 Pickup: {market.name} · {order.pickupDate}
                  </div>
                )}

                {/* Total + Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]">
                  <span className="font-bold">${order.total.toFixed(2)}</span>
                  {(order.status === "pending" || order.status === "confirmed") && (
                    <button
                      className="text-xs text-red-500 font-semibold hover:text-red-700"
                      onClick={() => cancelOrder(order.id)}
                    >
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <div className="emoji">📋</div>
          <h3>No orders yet</h3>
          <p>Your order history will appear here.</p>
        </div>
      )}
    </div>
  );
}