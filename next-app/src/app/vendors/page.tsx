"use client";

import { useApp } from "@/lib/context";
import { PRODUCT_CATEGORIES } from "@/lib/types";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";

export default function VendorsPage() {
  const { data } = useApp();
  const [selectedVendor, setSelectedVendor] = useState<string | null>(
    typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("id") : null
  );

  const vendors = data.vendors;
  const active = selectedVendor ? vendors.find((v) => v.id === selectedVendor) : null;
  const vendorProducts = active ? data.products.filter((p) => p.vendorId === active.id) : [];

  return (
    <div>
      <div className="section-header">
        <span className="emoji">🏪</span>
        <h2>Vendors</h2>
      </div>

      {/* Vendor detail view */}
      {active ? (
        <div>
          <button onClick={() => setSelectedVendor(null)} className="btn btn-ghost btn-sm mb-4">
            ← Back to all vendors
          </button>

          <div className="card mb-4 overflow-hidden">
            <div className="hero-gradient" style={{ borderRadius: "16px 16px 0 0", margin: 0 }}>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-3xl">
                  {active.logoUrl ? (
                    <img src={active.logoUrl} alt={active.farmName} className="w-16 h-16 rounded-full object-cover" />
                  ) : "🌱"}
                </div>
                <div>
                  <h1 className="text-xl font-bold mb-1">{active.farmName}</h1>
                  <p className="text-sm opacity-90">{active.city}, {active.state}</p>
                </div>
              </div>
            </div>
            <div className="card-body">
              <p className="text-sm text-[var(--text-muted)] mb-3">{active.description}</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {active.categories.map((cat) => {
                  const catInfo = PRODUCT_CATEGORIES.find((c) => c.value === cat);
                  return (
                    <span key={cat} className="text-xs font-semibold bg-red-50 text-red-700 px-2.5 py-1 rounded-full">
                      {catInfo?.icon} {catInfo?.label || cat}
                    </span>
                  );
                })}
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs text-[var(--text-muted)]">
                {active.certifiedOrganic && (
                  <div className="flex items-center gap-1">🌿 Certified Organic</div>
                )}
                {active.phone && <div className="flex items-center gap-1">📞 {active.phone}</div>}
                {active.email && <div className="flex items-center gap-1">✉️ {active.email}</div>}
                {active.website && (
                  <div className="flex items-center gap-1">
                    🌐 <a href={active.website} target="_blank" className="text-[var(--brand)] underline">Website</a>
                  </div>
                )}
              </div>
              <div className="mt-3">
                <span className={`status-pill ${active.acceptingOrders ? "status-open" : "status-closed"}`}>
                  {active.acceptingOrders ? "● Accepting Orders" : "● Not Taking Orders"}
                </span>
                {active.orderLeadHours > 0 && (
                  <span className="text-xs text-[var(--text-muted)] ml-2">
                    ⏰ {active.orderLeadHours}h advance order required
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Vendor's products */}
          <div className="section-header mt-6">
            <span className="emoji">🥬</span>
            <h2>{active.farmName}&apos;s Products</h2>
          </div>
          {vendorProducts.length > 0 ? (
            <div className="product-grid">
              {vendorProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="emoji">📦</div>
              <h3>No products listed</h3>
              <p>This vendor hasn&apos;t added products yet.</p>
            </div>
          )}
        </div>
      ) : (
        /* Vendor list */
        vendors.length > 0 ? (
          <div className="vendor-grid">
            {vendors.map((v) => {
              const productCount = data.products.filter((p) => p.vendorId === v.id).length;
              return (
                <div
                  key={v.id}
                  onClick={() => setSelectedVendor(v.id)}
                  className="card cursor-pointer hover:shadow-md transition-all"
                >
                  <div className="card-body">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-2xl">
                        {v.logoUrl ? <img src={v.logoUrl} alt={v.farmName} className="w-12 h-12 rounded-full object-cover" /> : "🌱"}
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-sm">{v.farmName}</div>
                        <div className="text-xs text-[var(--text-muted)]">{v.city}, {v.state}</div>
                      </div>
                      <span className={`status-pill ${v.acceptingOrders ? "status-open" : "status-closed"}`} style={{ fontSize: ".7rem" }}>
                        {v.acceptingOrders ? "● Open" : "● Closed"}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] line-clamp-2 mb-2">{v.description}</p>
                    <div className="flex items-center justify-between">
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
                      <span className="text-xs text-[var(--text-muted)]">{productCount} product{productCount !== 1 && "s"}</span>
                    </div>
                    {v.certifiedOrganic && (
                      <span className="inline-block mt-2 text-[0.65rem] font-semibold bg-green-50 text-green-700 px-2 py-0.5 rounded-full">
                        🌿 Certified Organic
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <div className="emoji">🏪</div>
            <h3>No vendors yet</h3>
            <p>Vendors will appear here once they join the marketplace.</p>
          </div>
        )
      )}
    </div>
  );
}