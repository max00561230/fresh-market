"use client";

import { useApp } from "@/lib/context";
import { useState } from "react";
import { ReactNode } from "react";

const APP_VERSION = "0.1.0";

// Navigation: [href, sidebarLabel, emoji]
const navShopper: [string, string, string][] = [
  ["/", "Marketplace", "🛒"],
  ["/vendors", "Vendors", "🏪"],
  ["/products", "Products", "🥬"],
  ["/markets", "Markets", "📍"],
  ["/cart", "Cart", "🛒"],
  ["/orders", "Orders", "📋"],
  ["/settings", "Settings", "⚙️"],
];

const navVendor: [string, string, string][] = [
  ["/", "Marketplace", "🛒"],
  ["/vendor", "My Vendor", "🌾"],
  ["/products", "Products", "🥬"],
  ["/markets", "Markets", "📍"],
  ["/orders", "Orders", "📋"],
  ["/settings", "Settings", "⚙️"],
];

export default function Shell({ children }: { children: ReactNode }) {
  const { data, toast } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const nav = data.currentRole === "vendor" ? navVendor : navShopper;
  const cartCount = data.cart.length;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar (desktop) */}
      <aside
        className="sidebar"
        style={{
          width: sidebarOpen ? 260 : 0,
          overflow: "hidden",
          transition: "width 0.2s",
        }}
      >
        <div style={{ padding: "1rem", minWidth: 260 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <img src="/jrt-logo.png" alt="JRT" style={{ height: 32 }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: "1.1rem", color: "var(--brand)" }}>Fresh Market</div>
              <div style={{ fontSize: ".7rem", color: "var(--muted)" }}>v{APP_VERSION}</div>
            </div>
          </div>
          <div style={{ fontSize: ".75rem", color: "var(--muted)", marginBottom: "1rem" }}>
            {data.currentRole === "vendor" ? "🏪 Vendor Mode" : "🛒 Shopper Mode"}
          </div>
          {nav.map(([href, label, emoji]) => (
            <a key={href} href={href} className="nav-link" onClick={() => setSidebarOpen(false)}>
              <span style={{ marginRight: 6 }}>{emoji}</span>
              {label}
              {href === "/cart" && cartCount > 0 && (
                <span className="badge">{cartCount}</span>
              )}
            </a>
          ))}
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, minHeight: "100vh" }}>
        {/* Top bar (mobile) */}
        <div className="topbar">
          <button
            className="menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Menu"
          >
            ☰
          </button>
          <span style={{ fontWeight: 700, color: "var(--brand)", fontSize: "1rem" }}>
            🌾 Fresh Market
          </span>
          <span style={{ fontSize: ".7rem", color: "var(--muted)" }}>v{APP_VERSION}</span>
          {cartCount > 0 && (
            <a href="/cart" style={{ marginLeft: "auto", textDecoration: "none" }}>
              <span className="badge" style={{ background: "var(--brand)", color: "#fff" }}>
                🛒 {cartCount}
              </span>
            </a>
          )}
        </div>

        {/* Page content */}
        <div style={{ padding: "1rem", maxWidth: 900, margin: "0 auto" }}>
          {children}
        </div>
      </main>

      {/* Bottom nav (mobile) */}
      <nav className="bottom">
        <div className="bottom-scroll">
          {nav.slice(0, 5).map(([href, label, emoji]) => (
            <a key={href} href={href} className="bottom-link">
              {href === "/cart" && cartCount > 0 ? `🛒 ${cartCount}` : label}
            </a>
          ))}
        </div>
      </nav>

      {/* Toast */}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}