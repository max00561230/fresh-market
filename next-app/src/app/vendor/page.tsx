"use client";

import { useApp } from "@/lib/context";
import { useState } from "react";
import { PRODUCT_CATEGORIES, DAYS_OF_WEEK, Vendor, VendorLocation } from "@/lib/types";

export default function MyVendorPage() {
  const { data, addVendor, updateVendor, addProduct, updateProduct, deleteProduct, isAtLimit } = useApp();
  const [editingProfile, setEditingProfile] = useState(false);
  const [addingProduct, setAddingProduct] = useState(false);
  const [addingLocation, setAddingLocation] = useState(false);

  // New product form
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    category: "produce",
    pricePerUnit: 0,
    unit: "each",
    inStock: true,
    quantityAvailable: null as number | null,
    seasonal: false,
    seasonStart: "",
    seasonEnd: "",
    tags: "",
    imageUrl: "",
  });

  // New location form
  const [newLocation, setNewLocation] = useState<VendorLocation>({
    dayOfWeek: 6,
    address: "",
    city: "",
    state: "NC",
    zip: "",
    openTime: "08:00",
    closeTime: "13:00",
    notes: "",
    marketId: undefined,
  });

  // Profile form
  const [profileForm, setProfileForm] = useState<Partial<Vendor>>({});

  const vendor = data.vendors[0]; // Beta: single vendor
  const vendorProducts = data.products.filter((p) => p.vendorId === vendor?.id);

  // Show setup if no vendor profile
  if (!vendor) {
    if (isAtLimit("vendors")) {
      return (
        <div className="empty-state">
          <div className="emoji">🏪</div>
          <h2>Vendor limit reached</h2>
          <p className="text-sm text-[var(--text-muted)]">Free tier allows 1 vendor profile. Upgrade for more.</p>
        </div>
      );
    }
    return (
      <div>
        <div className="section-header">
          <span className="emoji">🌾</span>
          <h2>Create Your Vendor Profile</h2>
        </div>
        <p className="text-sm text-[var(--text-muted)] mb-4">Set up your farm or mobile vendor profile to start selling.</p>
        <VendorSetupForm />
      </div>
    );
  }

  // Initialize profile form when editing starts
  const startEditProfile = () => {
    setProfileForm({
      farmName: vendor.farmName,
      ownerName: vendor.ownerName,
      email: vendor.email,
      phone: vendor.phone,
      description: vendor.description,
      vendorType: vendor.vendorType,
      address: vendor.address,
      city: vendor.city,
      state: vendor.state,
      zip: vendor.zip,
      county: vendor.county,
      website: vendor.website,
      certifiedOrganic: vendor.certifiedOrganic,
      acceptingOrders: vendor.acceptingOrders,
      orderLeadHours: vendor.orderLeadHours,
    });
    setEditingProfile(true);
  };

  const saveProfile = () => {
    updateVendor(vendor.id, profileForm);
    setEditingProfile(false);
  };

  const handleAddProduct = () => {
    if (!newProduct.name) return;
    addProduct({
      vendorId: vendor.id,
      name: newProduct.name,
      description: newProduct.description,
      category: newProduct.category,
      pricePerUnit: newProduct.pricePerUnit,
      unit: newProduct.unit,
      currency: "USD",
      inStock: newProduct.inStock,
      quantityAvailable: newProduct.quantityAvailable,
      imageUrl: newProduct.imageUrl,
      seasonal: newProduct.seasonal,
      seasonStart: newProduct.seasonStart,
      seasonEnd: newProduct.seasonEnd,
      tags: newProduct.tags.split(",").map((t) => t.trim()).filter(Boolean),
    });
    setNewProduct({
      name: "", description: "", category: "produce", pricePerUnit: 0, unit: "each",
      inStock: true, quantityAvailable: null, seasonal: false, seasonStart: "", seasonEnd: "",
      tags: "", imageUrl: "",
    });
    setAddingProduct(false);
  };

  const handleAddLocation = () => {
    if (!newLocation.address) return;
    updateVendor(vendor.id, {
      locations: [...(vendor.locations || []), { ...newLocation }],
    });
    setNewLocation({
      dayOfWeek: 6, address: "", city: "", state: "NC", zip: "",
      openTime: "08:00", closeTime: "13:00", notes: "", marketId: undefined,
    });
    setAddingLocation(false);
  };

  const removeLocation = (index: number) => {
    const updated = [...(vendor.locations || [])];
    updated.splice(index, 1);
    updateVendor(vendor.id, { locations: updated });
  };

  const isMobile = vendor.vendorType === "mobile" || vendor.vendorType === "both";

  return (
    <div>
      <div className="section-header">
        <span className="emoji">🌾</span>
        <h2>My Vendor Profile</h2>
      </div>

      {/* Profile Card */}
      <div className="card mb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl font-bold" style={{ background: "var(--brand)" }}>
              {vendor.farmName[0]}
            </div>
            <div>
              <h3 className="font-bold">{vendor.farmName}</h3>
              <div className="text-sm text-[var(--text-muted)]">{vendor.ownerName}</div>
            </div>
          </div>
          {!editingProfile && (
            <button className="btn btn-secondary btn-sm" onClick={startEditProfile}>
              ✏️ Edit
            </button>
          )}
        </div>

        {editingProfile ? (
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Business Name</label>
                <input className="input" value={profileForm.farmName || ""} onChange={(e) => setProfileForm({ ...profileForm, farmName: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Owner Name</label>
                <input className="input" value={profileForm.ownerName || ""} onChange={(e) => setProfileForm({ ...profileForm, ownerName: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Email</label>
                <input className="input" type="email" value={profileForm.email || ""} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Phone</label>
                <input className="input" value={profileForm.phone || ""} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Description</label>
              <textarea className="input" rows={3} value={profileForm.description || ""} onChange={(e) => setProfileForm({ ...profileForm, description: e.target.value })} />
            </div>

            <div>
              <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Vendor Type</label>
              <div className="flex gap-2">
                {(["farm", "mobile", "both"] as const).map((t) => (
                  <button
                    key={t}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium ${profileForm.vendorType === t ? "bg-[var(--brand)] text-white" : "bg-gray-100 text-gray-600"}`}
                    onClick={() => setProfileForm({ ...profileForm, vendorType: t })}
                  >
                    {t === "farm" ? "🏠 Farm" : t === "mobile" ? "🚚 Mobile" : "🏠🚚 Both"}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Address (Home Base)</label>
                <input className="input" value={profileForm.address || ""} onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })} placeholder="Farm address or leave blank if mobile" />
              </div>
              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">City</label>
                <input className="input" value={profileForm.city || ""} onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">State</label>
                <input className="input" value={profileForm.state || ""} onChange={(e) => setProfileForm({ ...profileForm, state: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">ZIP</label>
                <input className="input" value={profileForm.zip || ""} onChange={(e) => setProfileForm({ ...profileForm, zip: e.target.value })} />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Website</label>
              <input className="input" value={profileForm.website || ""} onChange={(e) => setProfileForm({ ...profileForm, website: e.target.value })} placeholder="https://" />
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" checked={profileForm.certifiedOrganic || false} onChange={(e) => setProfileForm({ ...profileForm, certifiedOrganic: e.target.checked })} className="accent-[var(--brand)]" />
                Certified Organic
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" checked={profileForm.acceptingOrders || false} onChange={(e) => setProfileForm({ ...profileForm, acceptingOrders: e.target.checked })} className="accent-[var(--brand)]" />
                Accepting Orders
              </label>
            </div>

            <div>
              <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Order Lead Time (hours)</label>
              <input className="input" type="number" min={0} value={profileForm.orderLeadHours || 12} onChange={(e) => setProfileForm({ ...profileForm, orderLeadHours: parseInt(e.target.value) || 12 })} />
            </div>

            <div className="flex gap-2">
              <button className="btn btn-primary" onClick={saveProfile}>Save Profile</button>
              <button className="btn btn-secondary" onClick={() => setEditingProfile(false)}>Cancel</button>
            </div>
          </div>
        ) : (
          <div>
            {/* Info summary */}
            <div className="flex flex-wrap gap-2 mb-3">
              {vendor.certifiedOrganic && <span className="badge" style={{ background: "#dcfce7", color: "#166534" }}>🌿 Organic</span>}
              {vendor.acceptingOrders && <span className="badge" style={{ background: "#dbeafe", color: "#1e40af" }}>📦 Taking Orders</span>}
              {isMobile && <span className="badge" style={{ background: "#fef3c7", color: "#92400e" }}>🚚 Mobile</span>}
              {!isMobile && <span className="badge" style={{ background: "#f3f4f6", color: "#374151" }}>🏠 Farm</span>}
            </div>
            <p className="text-sm text-[var(--text-secondary)]">{vendor.description}</p>
            {vendor.address && (
              <div className="text-sm text-[var(--text-muted)] mt-2">📍 {vendor.address}, {vendor.city}, {vendor.state} {vendor.zip}</div>
            )}
            {vendor.email && <div className="text-sm text-[var(--text-muted)]">✉️ {vendor.email}</div>}
            {vendor.phone && <div className="text-sm text-[var(--text-muted)]">📞 {vendor.phone}</div>}
            {vendor.website && <div className="text-sm text-[var(--brand)]">🌐 {vendor.website}</div>}
          </div>
        )}
      </div>

      {/* Mobile vendor locations */}
      {isMobile && (
        <div className="card mb-4">
          <div className="flex items-center justify-between mb-3">
            <h3>🚚 Weekly Schedule</h3>
            {!addingLocation && (
              <button className="btn btn-sm btn-secondary" onClick={() => setAddingLocation(true)}>+ Add Location</button>
            )}
          </div>

          {(vendor.locations || []).length === 0 && !addingLocation && (
            <p className="text-sm text-[var(--text-muted)]">No locations yet. Add where you&apos;ll be each day.</p>
          )}

          {(vendor.locations || []).map((loc, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg mb-2" style={{ background: "var(--bg-secondary)" }}>
              <div>
                <span className="font-semibold text-sm" style={{ color: "var(--brand)" }}>{DAYS_OF_WEEK[loc.dayOfWeek]}</span>
                <span className="text-sm text-[var(--text-muted)] ml-2">{loc.openTime}–{loc.closeTime}</span>
                <div className="text-sm text-[var(--text-secondary)]">📍 {loc.address}, {loc.city}</div>
                {loc.notes && <div className="text-xs text-[var(--text-muted)]">💡 {loc.notes}</div>}
              </div>
              <button className="text-red-400 hover:text-red-600 text-sm" onClick={() => removeLocation(i)}>✕</button>
            </div>
          ))}

          {addingLocation && (
            <div className="p-3 rounded-lg border-2 border-dashed border-[var(--brand)] mb-2 flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Day</label>
                  <select className="input" value={newLocation.dayOfWeek} onChange={(e) => setNewLocation({ ...newLocation, dayOfWeek: parseInt(e.target.value) })}>
                    {DAYS_OF_WEEK.map((d, i) => <option key={i} value={i}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Market (optional)</label>
                  <select className="input" value={newLocation.marketId || ""} onChange={(e) => setNewLocation({ ...newLocation, marketId: e.target.value || undefined })}>
                    <option value="">None</option>
                    {data.markets.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Address</label>
                  <input className="input" value={newLocation.address} onChange={(e) => setNewLocation({ ...newLocation, address: e.target.value })} placeholder="Street or cross streets" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">City</label>
                  <input className="input" value={newLocation.city} onChange={(e) => setNewLocation({ ...newLocation, city: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Open</label>
                  <input className="input" type="time" value={newLocation.openTime} onChange={(e) => setNewLocation({ ...newLocation, openTime: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Close</label>
                  <input className="input" type="time" value={newLocation.closeTime} onChange={(e) => setNewLocation({ ...newLocation, closeTime: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Notes</label>
                <input className="input" value={newLocation.notes} onChange={(e) => setNewLocation({ ...newLocation, notes: e.target.value })} placeholder="e.g., North parking lot near entrance" />
              </div>
              <div className="flex gap-2">
                <button className="btn btn-primary btn-sm" onClick={handleAddLocation}>Add Location</button>
                <button className="btn btn-secondary btn-sm" onClick={() => setAddingLocation(false)}>Cancel</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Products */}
      <div className="card mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3>🍅 Products ({vendorProducts.length})</h3>
          {!addingProduct && (
            <button className="btn btn-sm btn-primary" onClick={() => setAddingProduct(true)}>+ Add Product</button>
          )}
        </div>

        {addingProduct && (
          <div className="p-3 rounded-lg border-2 border-dashed border-[var(--brand)] mb-3 flex flex-col gap-2">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Product Name</label>
                <input className="input" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} placeholder="e.g., Heirloom Tomatoes" />
              </div>
              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Category</label>
                <select className="input" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}>
                  {PRODUCT_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.icon} {c.label}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Description</label>
              <textarea className="input" rows={2} value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Price</label>
                <input className="input" type="number" step="0.01" min="0" value={newProduct.pricePerUnit || ""} onChange={(e) => setNewProduct({ ...newProduct, pricePerUnit: parseFloat(e.target.value) || 0 })} />
              </div>
              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Unit</label>
                <select className="input" value={newProduct.unit} onChange={(e) => setNewProduct({ ...newProduct, unit: e.target.value })}>
                  {["each", "lb", "bunch", "dozen", "quart", "pint", "bag", "box"].map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Qty Available</label>
                <input className="input" type="number" value={newProduct.quantityAvailable ?? ""} onChange={(e) => setNewProduct({ ...newProduct, quantityAvailable: e.target.value ? parseInt(e.target.value) : null })} placeholder="∞ if empty" />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Tags (comma-separated)</label>
              <input className="input" value={newProduct.tags} onChange={(e) => setNewProduct({ ...newProduct, tags: e.target.value })} placeholder="organic, local, heirloom" />
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" checked={newProduct.inStock} onChange={(e) => setNewProduct({ ...newProduct, inStock: e.target.checked })} className="accent-[var(--brand)]" />
                In Stock
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" checked={newProduct.seasonal} onChange={(e) => setNewProduct({ ...newProduct, seasonal: e.target.checked })} className="accent-[var(--brand)]" />
                Seasonal
              </label>
            </div>
            <div className="flex gap-2">
              <button className="btn btn-primary btn-sm" onClick={handleAddProduct}>Save Product</button>
              <button className="btn btn-secondary btn-sm" onClick={() => setAddingProduct(false)}>Cancel</button>
            </div>
          </div>
        )}

        {vendorProducts.length > 0 ? (
          <div className="flex flex-col gap-2">
            {vendorProducts.map((p) => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded-lg" style={{ background: "var(--bg-secondary)" }}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">{p.name}</span>
                    {!p.inStock && <span className="text-xs font-semibold text-red-500">Sold Out</span>}
                    {p.seasonal && <span className="text-xs text-green-600">🌱</span>}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">${p.pricePerUnit.toFixed(2)} / {p.unit} · {p.category}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="text-xs text-[var(--brand)] font-semibold"
                    onClick={() => updateProduct(p.id, { inStock: !p.inStock })}
                  >
                    {p.inStock ? "Set Sold Out" : "Set In Stock"}
                  </button>
                  <button className="text-xs text-red-500 font-semibold" onClick={() => deleteProduct(p.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[var(--text-muted)]">No products yet. Add your first product above.</p>
        )}
      </div>

      {/* Vendor Orders */}
      <div className="card">
        <h3 className="font-bold mb-3">📋 Incoming Orders</h3>
        {data.orders.filter((o) => o.vendorId === vendor.id).length > 0 ? (
          data.orders.filter((o) => o.vendorId === vendor.id).map((order) => (
            <div key={order.id} className="p-3 rounded-lg mb-2" style={{ background: "var(--bg-secondary)" }}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-[var(--text-muted)]">{new Date(order.createdAt).toLocaleDateString()}</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{
                  background: order.status === "pending" ? "#fef3c7" : order.status === "confirmed" ? "#dbeafe" : order.status === "ready" ? "#dcfce7" : "#f3f4f6",
                  color: order.status === "pending" ? "#92400e" : order.status === "confirmed" ? "#1e40af" : order.status === "ready" ? "#166534" : "#374151",
                }}>
                  {order.status}
                </span>
              </div>
              <div className="text-sm">
                {order.items.map((item, i) => (
                  <span key={i}>{i > 0 ? ", " : ""}{item.quantity}× {item.productName}</span>
                ))}
              </div>
              <div className="text-sm font-bold mt-1">${order.total.toFixed(2)}</div>
              <div className="flex gap-2 mt-2">
                {order.status === "pending" && (
                  <>
                    <button className="btn btn-sm btn-primary" onClick={() => {
                      // This would use the context's updateOrderStatus if we had vendor mode
                    }}>
                      Accept
                    </button>
                    <button className="btn btn-sm btn-secondary">Decline</button>
                  </>
                )}
                {order.status === "confirmed" && (
                  <button className="btn btn-sm btn-primary">Mark Ready</button>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-[var(--text-muted)]">No orders yet. They&apos;ll appear here when shoppers place orders.</p>
        )}
      </div>
    </div>
  );
}

// Vendor setup form for first-time vendors
function VendorSetupForm() {
  const { addVendor, updateData } = useApp();
  const [form, setForm] = useState({
    farmName: "",
    ownerName: "",
    email: "",
    phone: "",
    description: "",
    vendorType: "farm" as "farm" | "mobile" | "both",
    address: "",
    city: "",
    state: "NC",
    zip: "",
    county: "",
    website: "",
    certifiedOrganic: false,
    acceptingOrders: true,
    orderLeadHours: 12,
  });

  const handleSubmit = () => {
    if (!form.farmName || !form.ownerName) return;
    const id = addVendor({
      ...form,
      logoUrl: "",
      coverUrl: "",
      markets: [],
      locations: [],
      categories: [],
    });
    if (id) {
      updateData((prev) => ({ ...prev, currentVendorId: id, isSetupComplete: true }));
    }
  };

  return (
    <div className="card">
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Business Name *</label>
            <input className="input" value={form.farmName} onChange={(e) => setForm({ ...form, farmName: e.target.value })} placeholder="Green Valley Farm" />
          </div>
          <div>
            <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Owner Name *</label>
            <input className="input" value={form.ownerName} onChange={(e) => setForm({ ...form, ownerName: e.target.value })} placeholder="Jane Doe" />
          </div>
          <div>
            <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Email</label>
            <input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Phone</label>
            <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Description</label>
          <textarea className="input" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Tell shoppers about your farm…" />
        </div>

        <div>
          <label className="text-xs font-semibold text-[var(--text-muted)] mb-2 block">Vendor Type</label>
          <div className="flex gap-2">
            {(["farm", "mobile", "both"] as const).map((t) => (
              <button
                key={t}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${form.vendorType === t ? "bg-[var(--brand)] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                onClick={() => setForm({ ...form, vendorType: t })}
              >
                {t === "farm" ? "🏠 Farm" : t === "mobile" ? "🚚 Mobile" : "🏠🚚 Both"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">Address</label>
            <input className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>
          <div>
            <label className="text-xs font-semibold text-[var(--text-muted)] mb-1 block">City</label>
            <input className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input type="checkbox" checked={form.certifiedOrganic} onChange={(e) => setForm({ ...form, certifiedOrganic: e.target.checked })} className="accent-[var(--brand)]" />
          Certified Organic
        </label>

        <button className="btn btn-primary w-full" onClick={handleSubmit} disabled={!form.farmName || !form.ownerName}>
          Create Vendor Profile
        </button>
      </div>
    </div>
  );
}