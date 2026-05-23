"use client";

import { useApp } from "@/lib/context";
import { DAYS_OF_WEEK } from "@/lib/types";
import { useRouter } from "next/navigation";

export default function MarketsPage() {
  const { data } = useApp();
  const router = useRouter();

  // Sort markets by day of week
  const sortedMarkets = [...data.markets].sort((a, b) => a.dayOfWeek - b.dayOfWeek);

  return (
    <div>
      <div className="section-header">
        <span className="emoji">🏪</span>
        <h2>Markets</h2>
        <span className="text-sm text-[var(--text-muted)] ml-auto">{data.markets.length} market{data.markets.length !== 1 ? "s" : ""}</span>
      </div>

      {sortedMarkets.length > 0 ? (
        <div className="flex flex-col gap-4">
          {sortedMarkets.map((market) => {
            const marketVendors = data.vendors.filter((v) => v.markets?.includes(market.id));
            return (
              <div key={market.id} className="card">
                {/* Market header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-base">{market.name}</h3>
                    <div className="text-sm text-[var(--text-muted)] mt-0.5">
                      {market.address}, {market.city}, {market.state}
                    </div>
                  </div>
                  {market.logoUrl ? (
                    <img src={market.logoUrl} alt={market.name} className="w-10 h-10 rounded-lg object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg" style={{ background: "var(--brand-alpha-15)", fontSize: 20 }}>
                      🏪
                    </div>
                  )}
                </div>

                {market.description && (
                  <p className="text-sm text-[var(--text-secondary)] mt-2">{market.description}</p>
                )}

                {/* Schedule */}
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="badge" style={{ background: "#dbeafe", color: "#1e40af" }}>
                    📅 {DAYS_OF_WEEK[market.dayOfWeek]}s
                  </span>
                  <span className="badge" style={{ background: "#dcfce7", color: "#166534" }}>
                    🕐 {market.openTime} – {market.closeTime}
                  </span>
                  {market.seasonStart && (
                    <span className="badge" style={{ background: "#fef3c7", color: "#92400e" }}>
                      🌱 {market.seasonStart} – {market.seasonEnd}
                    </span>
                  )}
                </div>

                {/* Vendors at this market */}
                {marketVendors.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-[var(--border)]">
                    <div className="text-xs text-[var(--text-muted)] mb-2 font-semibold uppercase tracking-wide">
                      Vendors ({marketVendors.length})
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {marketVendors.map((v) => (
                        <button
                          key={v.id}
                          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm transition-all"
                          style={{ background: "var(--bg-secondary)" }}
                          onClick={() => router.push(`/vendors/${v.id}`)}
                        >
                          <span className="w-5 h-5 rounded flex items-center justify-center text-white text-xs font-bold" style={{ background: "var(--brand)", fontSize: 10 }}>
                            {v.farmName[0]}
                          </span>
                          <span className="font-medium text-sm">{v.farmName}</span>
                          {(v.vendorType === "mobile" || v.vendorType === "both") && (
                            <span className="text-xs">🚚</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Contact */}
                {(market.contactEmail || market.contactPhone || market.website) && (
                  <div className="mt-3 pt-3 border-t border-[var(--border)] flex flex-wrap gap-3 text-xs text-[var(--text-muted)]">
                    {market.contactPhone && <span>📞 {market.contactPhone}</span>}
                    {market.contactEmail && <span>✉️ {market.contactEmail}</span>}
                    {market.website && (
                      <a href={market.website} target="_blank" rel="noopener noreferrer" className="text-[var(--brand)] underline">
                        🌐 Website
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <div className="emoji">🏪</div>
          <h3>No markets yet</h3>
          <p>Markets will appear here once added.</p>
        </div>
      )}
    </div>
  );
}