"use client";

import { Product, PRODUCT_CATEGORIES } from "@/lib/types";
import { useApp } from "@/lib/context";

export default function ProductCard({ product, showAdd = true }: { product: Product; showAdd?: boolean }) {
  const { addToCart, data } = useApp();
  const cat = PRODUCT_CATEGORIES.find((c) => c.value === product.category);
  const vendor = data.vendors.find((v) => v.id === product.vendorId);

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      vendorId: product.vendorId,
      productName: product.name,
      quantity: 1,
      pricePerUnit: product.pricePerUnit,
      unit: product.unit,
      notes: "",
    });
  };

  return (
    <div className="product-card">
      {/* Image area */}
      <div className="product-img">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover rounded-t-2xl" />
        ) : (
          <span>{cat?.icon || "📦"}</span>
        )}
      </div>

      <div className="product-body">
        {/* Category badge */}
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-semibold text-[var(--brand)] bg-red-50 px-2 py-0.5 rounded-full">
            {cat?.icon} {cat?.label || product.category}
          </span>
          {product.seasonal && (
            <span className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
              🌱 Seasonal
            </span>
          )}
          {!product.inStock && (
            <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
              Sold Out
            </span>
          )}
        </div>

        {/* Name + vendor */}
        <h3 className="font-bold text-sm text-[var(--text)] leading-tight mb-0.5">{product.name}</h3>
        {vendor && (
          <p className="text-xs text-[var(--text-muted)] mb-1">{vendor.farmName}</p>
        )}

        {/* Description */}
        {product.description && (
          <p className="text-xs text-[var(--text-muted)] mb-2 line-clamp-2">{product.description}</p>
        )}

        {/* Tags */}
        {product.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {product.tags.map((tag) => (
              <span key={tag} className="text-[0.65rem] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Separator */}
        <div className="border-t border-[var(--border)] my-2" />

        {/* Price + Add row — always horizontal, never stacking */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-lg font-bold text-[var(--brand)]">${product.pricePerUnit.toFixed(2)}</span>
            <span className="text-xs text-[var(--text-muted)]"> / {product.unit}</span>
          </div>
          {showAdd && product.inStock && (
            <button
              onClick={handleAdd}
              className="btn btn-primary btn-sm shrink-0"
              style={{ height: 32, padding: "6px 14px", fontSize: "0.82rem" }}
            >
              + Add
            </button>
          )}
          {!product.inStock && (
            <span className="text-xs font-semibold text-red-500">Sold Out</span>
          )}
        </div>
      </div>
    </div>
  );
}