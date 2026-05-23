"use client";

import { useApp } from "@/lib/context";
import { useState } from "react";

export default function SettingsPage() {
  const { data, updateData } = useApp();
  const [showReset, setShowReset] = useState(false);

  const handleReset = () => {
    localStorage.clear();
    // Force reload to re-init with demo data
    window.location.reload();
  };

  return (
    <div>
      <div className="section-header">
        <span className="emoji">⚙️</span>
        <h2>Settings</h2>
      </div>

      {/* App info */}
      <div className="card mb-4">
        <h3 className="font-bold mb-2">Fresh Market</h3>
        <div className="text-sm text-[var(--text-muted)] space-y-1">
          <div>Version: Beta 0.1.0</div>
          <div>Data stored locally on this device</div>
          <div>Role: {data.currentRole === "vendor" ? "🏪 Vendor" : "🛒 Shopper"}</div>
        </div>
        <div className="mt-3 pt-3 border-t border-[var(--border)]">
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-muted)]">Vendors</span>
            <span className="font-semibold">{data.vendors.length} / 1 (free)</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-muted)]">Products</span>
            <span className="font-semibold">{data.products.length} / 10 (free)</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-muted)]">Markets</span>
            <span className="font-semibold">{data.markets.length} / 3 (free)</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-muted)]">Orders</span>
            <span className="font-semibold">{data.orders.length} / 5 (free)</span>
          </div>
        </div>
      </div>

      {/* Role toggle */}
      <div className="card mb-4">
        <h3 className="font-bold mb-2">Switch Role</h3>
        <p className="text-sm text-[var(--text-muted)] mb-3">Toggle between shopper and vendor view.</p>
        <div className="flex gap-2">
          <button
            className={`flex-1 py-3 rounded-lg font-semibold text-sm transition-all ${data.currentRole === "shopper" ? "bg-[var(--brand)] text-white" : "bg-gray-100 text-gray-600"}`}
            onClick={() => updateData((prev) => ({ ...prev, currentRole: "shopper" }))}
          >
            🛒 Shopper
          </button>
          <button
            className={`flex-1 py-3 rounded-lg font-semibold text-sm transition-all ${data.currentRole === "vendor" ? "bg-[var(--brand)] text-white" : "bg-gray-100 text-gray-600"}`}
            onClick={() => updateData((prev) => ({ ...prev, currentRole: "vendor" }))}
          >
            🏪 Vendor
          </button>
        </div>
      </div>

      {/* License key */}
      <div className="card mb-4">
        <h3 className="font-bold mb-2">License Key</h3>
        <p className="text-sm text-[var(--text-muted)] mb-3">Unlock the full version with a JRT license key.</p>
        <p className="text-xs text-[var(--text-muted)]">Coming soon — license validation is built in but not yet active for beta.</p>
      </div>

      {/* Danger zone */}
      <div className="card" style={{ border: "1px solid #fecaca" }}>
        <h3 className="font-bold mb-2 text-red-600">⚠️ Danger Zone</h3>
        <p className="text-sm text-[var(--text-muted)] mb-3">
          Reset all data and start fresh. This deletes everything — your vendor profile, products, orders, and cart.
        </p>
        {!showReset ? (
          <button className="btn btn-secondary" style={{ color: "#dc2626", borderColor: "#fecaca" }} onClick={() => setShowReset(true)}>
            Reset All Data
          </button>
        ) : (
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-red-600">Are you sure? This cannot be undone.</p>
            <div className="flex gap-2">
              <button className="btn" style={{ background: "#dc2626", color: "#fff" }} onClick={handleReset}>
                Yes, Reset Everything
              </button>
              <button className="btn btn-secondary" onClick={() => setShowReset(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}