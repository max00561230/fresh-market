"use client";

import { useApp } from "@/lib/context";

const NAV_ITEMS = [
  { href: "/", emoji: "🛒", label: "Market" },
  { href: "/vendors", emoji: "🏪", label: "Vendors" },
  { href: "/products", emoji: "🥬", label: "Products" },
  { href: "/markets", emoji: "📅", label: "Markets" },
  { href: "/cart", emoji: "🛒", label: "Cart" },
  { href: "/orders", emoji: "📦", label: "Orders" },
  { href: "/my-vendor", emoji: "🏪", label: "Vendor" },
  { href: "/settings", emoji: "⚙️", label: "Settings" },
];

export default function BottomNav() {
  const { cartCount } = useApp();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[var(--bg-dark)] border-t border-white/10 z-40 px-1 py-1.5">
      <div className="flex overflow-x-auto gap-0.5 scrollbar-hide" style={{ scrollbarWidth: "none" }}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="flex-shrink-0 flex flex-col items-center gap-0.5 px-2.5 py-1 text-gray-400 hover:text-white rounded-lg transition-all"
            style={{ textDecoration: "none" }}
          >
            <span className="text-base">
              {item.label === "Cart" && cartCount > 0 ? `🛒` : item.emoji}
            </span>
            <span className="text-[0.6rem] font-semibold">
              {item.label}
              {item.label === "Cart" && cartCount > 0 && ` (${cartCount})`}
            </span>
          </a>
        ))}
      </div>
    </nav>
  );
}