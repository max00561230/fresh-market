"use client";

import { useApp } from "@/lib/context";
import { PRODUCT_CATEGORIES } from "@/lib/types";

const NAV_ITEMS = [
  { href: "/", emoji: "🛒", label: "Market" },
  { href: "/vendors", emoji: "🏪", label: "Vendors" },
  { href: "/products", emoji: "🥬", label: "Products" },
  { href: "/markets", emoji: "📅", label: "Markets" },
  { href: "/cart", emoji: "🛒", label: "Cart", showCount: true },
  { href: "/orders", emoji: "📦", label: "Orders" },
  { href: "/my-vendor", emoji: "🏪", label: "My Vendor" },
  { href: "/settings", emoji: "⚙️", label: "Settings" },
];

export default function Sidebar() {
  const { data, cartCount } = useApp();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed top-0 left-0 bottom-0 w-[260px] bg-[var(--bg-dark)] text-gray-300 flex-col border-r border-white/10 z-50">
        <div className="p-4">
          <div className="flex items-center gap-2 mb-1">
            <div className="text-2xl">🌾</div>
            <div>
              <div className="font-bold text-lg text-white">Fresh Market</div>
              <div className="text-xs text-gray-500">v0.1.0 — Local & Fresh</div>
            </div>
          </div>
          <div className="text-xs text-gray-500 mt-2 mb-4">
            {data.currentRole === "vendor" ? "🏪 Vendor Mode" : "🛒 Shopper Mode"}
          </div>
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/8 transition-all"
              >
                <span>{item.emoji}</span>
                <span>{item.label}</span>
                {item.showCount && cartCount > 0 && (
                  <span className="ml-auto bg-[var(--brand-mid)] text-white text-xs font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1.5">
                    {cartCount}
                  </span>
                )}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-4 border-t border-white/10">
          <div className="text-xs text-gray-600 text-center">Powered by Jade Rose Technology</div>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      <MobileSidebar />
    </>
  );
}

function MobileSidebar() {
  const { data, cartCount } = useApp();

  const close = () => {
    const el = document.getElementById("sidebar-mobile");
    if (el) el.classList.add("hidden");
  };

  return (
    <div id="sidebar-mobile" className="hidden fixed inset-0 z-[200] md:hidden">
      <div className="absolute inset-0 bg-black/50" onClick={close} />
      <aside className="relative w-[260px] h-full bg-[var(--bg-dark)] text-gray-300 flex flex-col">
        <div className="p-4">
          <button onClick={close} className="text-gray-400 hover:text-white text-xl mb-4">✕</button>
          <div className="flex items-center gap-2 mb-4">
            <div className="text-2xl">🌾</div>
            <div>
              <div className="font-bold text-lg text-white">Fresh Market</div>
              <div className="text-xs text-gray-500">{data.currentRole === "vendor" ? "🏪 Vendor Mode" : "🛒 Shopper Mode"}</div>
            </div>
          </div>
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/8 transition-all"
              >
                <span>{item.emoji}</span>
                <span>{item.label}</span>
                {item.showCount && cartCount > 0 && (
                  <span className="ml-auto bg-[var(--brand-mid)] text-white text-xs font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1.5">
                    {cartCount}
                  </span>
                )}
              </a>
            ))}
          </nav>
        </div>
      </aside>
    </div>
  );
}