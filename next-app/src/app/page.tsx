"use client";

import { useApp } from "@/lib/context";
import { PRODUCT_CATEGORIES } from "@/lib/types";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";

export default function MarketplacePage() {
  const { data } = useApp();
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState<string>("all");

  const products = data.products.filter((p) => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) &&
        !p.description.toLowerCase().includes(search.toLowerCase())) return false;
    if (selectedCat !== "all" && p.category !== selectedCat) return false;
    return true;
  });

  const markets = data.markets;
  const openVendors = data.vendors.filter((v) => v.acceptingOrders);

  return (
    <div>
      {/* Hero */}
      <div className="hero-gradient">
        <h1>🌾 Fresh Market</h1>
        <p>Shop locally grown produce, eggs, honey & more from your neighborhood vendors.</p>
        {openVendors.length > 0 && (
          <div className="mt-3 flex items-center gap-2">
            <span className="status-pill status-open">● {openVendors.length} vendor{openVendors.length !== 1 && "s"} accepting orders</span>
          </div>
        )}
      </div>

      {/* Markets banner */}
      {markets.length > 0 && (
        <div className="card mb-4">
          <div className="card-body" style={{ padding: "12px 16px" }}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">📅</span>
              <span className="font-bold text-sm">Upcoming Markets</span>
            </div>
            <div className="flex flex-col gap-2">
              {markets.map((m) => {
                const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
                return (
                  <div key={m.id} className="flex items-center gap-3">
                    <span className="status-pill status-open" style={{ fontSize: ".7rem" }}>
                      {dayNames[m.dayOfWeek]}
                    </span>
                    <span className="text-sm font-medium">{m.name}</span>
                    <span className="text-xs text-[var(--text-muted)]">{m.openTime} – {m.closeTime}</span>
                  </div>
                );
              })}
            </div>
            <a href="/markets" className="text-xs text-[var(--brand)] font-medium mt-2 inline-block">View all markets →</a>
          </div>
        </div>
      )}

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <input
          type="text"
          placeholder="Search products…"
          className="input flex-1"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="input"
          style={{ width: "auto", minWidth: 160 }}
          value={selectedCat}
          onChange={(e) => setSelectedCat(e.target.value)}
        >
          <option value="all">All Categories</option>
          {PRODUCT_CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>{c.icon} {c.label}</option>
          ))}
        </select>
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${selectedCat === "all" ? "bg-[var(--brand)] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
          onClick={() => setSelectedCat("all")}
        >
          All
        </button>
        {PRODUCT_CATEGORIES.filter((c) => data.products.some((p) => p.category === c.value)).map((c) => (
          <button
            key={c.value}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${selectedCat === c.value ? "bg-[var(--brand)] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
            onClick={() => setSelectedCat(c.value)}
          >
            {c.icon} {c.label}
          </button>
        ))}
      </div>

      {/* Products grid */}
      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="emoji">🥬</div>
          <h3>No products found</h3>
          <p>Try a different search or category.</p>
        </div>
      )}

      {/* Vendor highlights */}
      {data.vendors.length > 0 && (
        <div className="mt-8">
          <div className="section-header">
            <span className="emoji">🏪</span>
            <h2>Our Vendors</h2>
          </div>
          <div className="vendor-grid">
            {data.vendors.map((v) => (
              <a key={v.id} href={`/vendors?id=${v.id}`} className="card" style={{ textDecoration: "none", color: "inherit" }}>
                <div className="card-body">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-2xl">
                      {v.logoUrl ? <img src={v.logoUrl} alt={v.farmName} className="w-12 h-12 rounded-full object-cover" /> : "🌱"}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{v.farmName}</div>
                      <div className="text-xs text-[var(--text-muted)]">{v.city}, {v.state}</div>
                    </div>
                    <span className={`status-pill ml-auto ${v.acceptingOrders ? "status-open" : "status-closed"}`} style={{ fontSize: ".7rem" }}>
                      {v.acceptingOrders ? "● Open" : "● Closed"}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-2 mb-2">{v.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {v.categories.slice(0, 3).map((cat) => {
                      const catInfo = PRODUCT_CATEGORIES.find((c) => c.value === cat);
                      return (
                        <span key={cat} className="text-[0.65rem] bg-red-50 text-red-700 px-1.5 py-0.5 rounded">
                          {catInfo?.icon} {catInfo?.label || cat}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}