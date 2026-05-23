"use client";

import { useApp } from "@/lib/context";
import { useParams, useRouter } from "next/navigation";
import { DAYS_OF_WEEK } from "@/lib/types";
import ProductCard from "@/components/ProductCard";

export default function VendorDetailClient() {
  const { data } = useApp();
  const params = useParams();
  const router = useRouter();
  const vendorId = params.id as string;
  const vendor = data.vendors.find((v) => v.id === vendorId);

  if (!vendor) {
    return (
      <div className="empty-state">
        <div className="emoji">❓</div>
        <h2>Vendor not found</h2>
        <p>This vendor doesn&apos;t exist or was removed.</p>
        <button className="btn btn-primary mt-4" onClick={() => router.push("/marketplace")}>
          ← Back to Marketplace
        </button>
      </div>
    );
  }

  const vendorProducts = data.products.filter((p) => p.vendorId === vendor.id);
  const vendorMarkets = data.markets.filter((m) => vendor.markets.includes(m.id));
  const isMobile = vendor.vendorType === "mobile" || vendor.vendorType === "both";

  // Sort locations by day of week
  const sortedLocations = [...(vendor.locations || [])].sort((a, b) => a.dayOfWeek - b.dayOfWeek);

  return (
    <div>
      {/* Back button */}
      <button className="text-sm text-[var(--text-muted)] hover:text-[var(--brand)] mb-3 flex items-center gap-1" onClick={() => router.back()}>
        ← Back
      </button>

      {/* Vendor cover area */}
      <div className="card mb-4" style={{ padding: 0, overflow: "hidden" }}>
        <div
          style={{
            height: 120,
            background: vendor.coverUrl
              ? `url(${vendor.coverUrl}) center/cover`
              : "linear-gradient(135deg, var(--brand) 0%, #166534 100%)",
            position: "relative",
          }}
        >
          {/* Vendor type badge */}
          {isMobile && (
            <div
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                background: "rgba(0,0,0,0.6)",
                color: "#fff",
                padding: "4px 10px",
                borderRadius: 12,
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              🚚 Mobile Vendor
            </div>
          )}
        </div>
        <div style={{ padding: "16px 20px 20px", marginTop: -30, position: "relative" }}>
          {/* Logo */}
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: vendor.logoUrl ? `url(${vendor.logoUrl}) center/cover` : "var(--brand)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 24,
              fontWeight: 700,
              border: "3px solid white",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}
          >
            {vendor.logoUrl ? "" : vendor.farmName[0]}
          </div>

          <h2 style={{ marginTop: 10, marginBottom: 4 }}>{vendor.farmName}</h2>
          <p className="text-sm text-[var(--text-muted)]">{vendor.ownerName}</p>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mt-2">
            {vendor.certifiedOrganic && (
              <span className="badge" style={{ background: "#dcfce7", color: "#166534" }}>🌿 Certified Organic</span>
            )}
            {vendor.acceptingOrders && (
              <span className="badge" style={{ background: "#dbeafe", color: "#1e40af" }}>📦 Accepting Orders</span>
            )}
            {isMobile && (
              <span className="badge" style={{ background: "#fef3c7", color: "#92400e" }}>🚚 Mobile</span>
            )}
          </div>

          {vendor.description && (
            <p className="text-sm text-[var(--text-muted)] mt-3">{vendor.description}</p>
          )}

          {/* Contact info */}
          <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
            {vendor.email && (
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <span>✉️</span> <span>{vendor.email}</span>
              </div>
            )}
            {vendor.phone && (
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <span>📞</span> <span>{vendor.phone}</span>
              </div>
            )}
            {vendor.website && (
              <div className="flex items-center gap-2 text-[var(--text-secondary)] col-span-2">
                <span>🌐</span>
                <a href={vendor.website} target="_blank" rel="noopener noreferrer" className="text-[var(--brand)] underline">
                  {vendor.website.replace(/^https?:\/\//, "")}
                </a>
              </div>
            )}
          </div>

          {/* Home base address (for farm/both type) */}
          {vendor.address && (
            <div className="mt-3 text-sm text-[var(--text-secondary)] flex items-center gap-2">
              <span>🏠</span>
              <span>{vendor.address}, {vendor.city}, {vendor.state} {vendor.zip}</span>
            </div>
          )}
        </div>
      </div>

      {/* Mobile vendor schedule */}
      {isMobile && sortedLocations.length > 0 && (
        <div className="card mb-4">
          <h3 style={{ marginBottom: 12 }}>🚚 Weekly Schedule</h3>
          <div className="flex flex-col gap-3">
            {sortedLocations.map((loc, i) => (
              <div
                key={i}
                style={{
                  background: "var(--bg-secondary)",
                  borderRadius: 10,
                  padding: "10px 14px",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold" style={{ color: "var(--brand)" }}>
                    {DAYS_OF_WEEK[loc.dayOfWeek]}
                  </span>
                  <span className="text-sm text-[var(--text-muted)]">
                    {loc.openTime} – {loc.closeTime}
                  </span>
                </div>
                <div className="text-sm text-[var(--text-secondary)] mt-1">
                  📍 {loc.address}{loc.city ? `, ${loc.city}` : ""}
                </div>
                {loc.notes && (
                  <div className="text-xs text-[var(--text-muted)] mt-1">💡 {loc.notes}</div>
                )}
                {loc.marketId && (
                  <div className="text-xs text-[var(--brand)] mt-1 font-medium">
                    🏪 {data.markets.find((m) => m.id === loc.marketId)?.name || "Market"}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Markets this vendor is at */}
      {vendorMarkets.length > 0 && (
        <div className="card mb-4">
          <h3 style={{ marginBottom: 8 }}>🏪 Markets</h3>
          <div className="flex flex-col gap-2">
            {vendorMarkets.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between p-3 rounded-lg"
                style={{ background: "var(--bg-secondary)" }}
              >
                <div>
                  <div className="font-semibold text-sm">{m.name}</div>
                  <div className="text-xs text-[var(--text-muted)]">
                    {DAYS_OF_WEEK[m.dayOfWeek]}s · {m.openTime}–{m.closeTime}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">{m.address}, {m.city}</div>
                </div>
                <button
                  className="text-xs text-[var(--brand)] font-semibold"
                  onClick={() => router.push(`/markets`)}
                >
                  View →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Products */}
      <div className="section-header">
        <span className="emoji">🍅</span>
        <h3>Products</h3>
        <span className="text-sm text-[var(--text-muted)] ml-auto">{vendorProducts.length} items</span>
      </div>

      {vendorProducts.length > 0 ? (
        <div className="product-grid">
          {vendorProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty-state" style={{ padding: 30 }}>
          <div className="emoji">📭</div>
          <p>No products listed yet.</p>
        </div>
      )}
    </div>
  );
}