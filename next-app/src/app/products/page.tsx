"use client";

import { useApp } from "@/lib/context";
import { PRODUCT_CATEGORIES } from "@/lib/types";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";

export default function ProductsPage() {
  const { data } = useApp();
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const [selectedVendor, setSelectedVendor] = useState<string>("all");
  const [inStockOnly, setInStockOnly] = useState(false);

  const products = data.products.filter((p) => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) &&
        !p.description.toLowerCase().includes(search.toLowerCase()) &&
        !p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))) return false;
    if (selectedCat !== "all" && p.category !== selectedCat) return false;
    if (selectedVendor !== "all" && p.vendorId !== selectedVendor) return false;
    if (inStockOnly && !p.inStock) return false;
    return true;
  });

  return (
    <div>
      <div className="section-header">
        <span className="emoji">🥬</span>
        <h2>Products</h2>
        <span className="text-sm text-[var(--text-muted)] ml-auto">{data.products.length} total</span>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by name, description, or tag…"
          className="input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          <select
            className="input"
            style={{ width: "auto", minWidth: 140 }}
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
          >
            <option value="all">All Categories</option>
            {PRODUCT_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.icon} {c.label}</option>
            ))}
          </select>
          <select
            className="input"
            style={{ width: "auto", minWidth: 140 }}
            value={selectedVendor}
            onChange={(e) => setSelectedVendor(e.target.value)}
          >
            <option value="all">All Vendors</option>
            {data.vendors.map((v) => (
              <option key={v.id} value={v.id}>{v.farmName}</option>
            ))}
          </select>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="accent-[var(--brand)]"
            />
            In stock only
          </label>
        </div>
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

      {/* Product grid */}
      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="emoji">🔍</div>
          <h3>No products match your search</h3>
          <p>Try adjusting filters or search terms.</p>
        </div>
      )}
    </div>
  );
}