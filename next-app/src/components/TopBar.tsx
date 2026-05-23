"use client";

import { useApp } from "@/lib/context";

export default function TopBar() {
  const { cartCount } = useApp();

  const toggleSidebar = () => {
    const el = document.getElementById("sidebar-mobile");
    if (el) el.classList.toggle("hidden");
  };

  return (
    <div className="md:hidden sticky top-0 z-40 bg-[var(--bg-dark)] text-white px-4 py-3 flex items-center gap-3 border-b border-white/10">
      <button className="text-xl" onClick={toggleSidebar}>
        ☰
      </button>
      <span className="font-bold text-[var(--brand-mid)]">🌾 Fresh Market</span>
      {cartCount > 0 && (
        <a href="/cart" style={{ marginLeft: "auto", textDecoration: "none" }}>
          <span className="bg-[var(--brand)] text-white text-xs font-bold rounded-full px-2 py-0.5">
            🛒 {cartCount}
          </span>
        </a>
      )}
    </div>
  );
}