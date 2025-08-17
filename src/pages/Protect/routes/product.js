import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus, Search, ChevronUp, ChevronDown, Eye, Edit, Trash2, Tag,
  Share2, Store, ImageIcon, X, Check, DollarSign, EyeOff, PackageX
} from "lucide-react";

/* ---------- Mock Data ---------- */
const MOCK_PRODUCTS = [
  {
    id: 101,
    prefix: "PRD",
    name: "Bluetooth Headphones",
    images: [
      "https://images.unsplash.com/photo-1518441902113-c1d3f408bfe7?q=80&w=600",
      "https://images.unsplash.com/photo-1518442105244-7db6c8e3d9b6?q=80&w=600",
    ],
    category: "Electronics",
    subcategory: "Audio",
    brand: "Sony",
    price: 2999,
    discountPct: 10,
    vendor: "TechMart",
    purchase: { billNo: "BILL-101", gst: "GSTIN-22AAAAA0000A1Z5" },
    hidden: false,
    outOfStock: false,
  },
  {
    id: 102,
    prefix: "PRD",
    name: "Disney Princess Dress",
    images: [
      "https://images.unsplash.com/photo-1618336753974-aae8e04506be?q=80&w=600",
      "https://images.unsplash.com/photo-1555529771-35a38c59b1d3?q=80&w=600",
    ],
    category: "Fashion",
    subcategory: "Kids Wear",
    brand: "Disney",
    price: 1499,
    discountPct: 0,
    vendor: "StyleHub",
    purchase: { billNo: "BILL-102", gst: "GSTIN-27BBBBB0000B1Z6" },
    hidden: false,
    outOfStock: false,
  },
  {
    id: 103,
    prefix: "PRD",
    name: "Wireless Mouse",
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=600",
      "https://images.unsplash.com/photo-1602080858428-57174f62a4a1?q=80&w=600",
    ],
    category: "Electronics",
    subcategory: "Peripherals",
    brand: "Logitech",
    price: 999,
    discountPct: 5,
    vendor: "GizmoKart",
    purchase: { billNo: "BILL-103", gst: "GSTIN-09CCCCC0000C1Z7" },
    hidden: false,
    outOfStock: false,
  },
];

/* ---------- Helpers ---------- */
const slugify = (s) =>
  s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");

const currency = (v) => `₹${Number(v).toLocaleString("en-IN")}`;

const unique = (arr) => Array.from(new Set(arr)).sort();

/* ---------- Main Component ---------- */
export default function Products() {
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [brand, setBrand] = useState("all");
  const [view, setView] = useState("table"); // table | accordion
  const [sortBy, setSortBy] = useState({ key: "name", dir: "asc" });
  const [imgModal, setImgModal] = useState({ open: false, src: "", name: "" });
  const [confirm, setConfirm] = useState({ open: false, id: null, name: "" });
  const [discountModal, setDiscountModal] = useState({ open: false, id: null, pct: 0 });
  const [editingPrice, setEditingPrice] = useState({ id: null, value: "" });

  const categories = useMemo(() => unique(products.map(p => p.category)), [products]);
  const brands = useMemo(() => unique(products.map(p => p.brand)), [products]);

  const filtered = useMemo(() => {
    let data = [...products];

    // search
    if (query.trim()) {
      const q = query.toLowerCase();
      data = data.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        String(p.id).includes(q)
      );
    }
    // category
    if (cat !== "all") data = data.filter(p => p.category === cat);
    // brand
    if (brand !== "all") data = data.filter(p => p.brand === brand);

    // sort
    data.sort((a, b) => {
      const { key, dir } = sortBy;
      const mul = dir === "asc" ? 1 : -1;
      let va = a[key], vb = b[key];
      if (key === "price") return (va - vb) * mul;
      if (typeof va === "string") return va.localeCompare(vb) * mul;
      return String(va).localeCompare(String(vb)) * mul;
    });

    return data;
  }, [products, query, cat, brand, sortBy]);

  const toggleSort = (key) => {
    setSortBy((prev) =>
      prev.key === key ? { key, dir: prev.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }
    );
  };

  const startEditPrice = (id, current) => setEditingPrice({ id, value: String(current) });
  const cancelEditPrice = () => setEditingPrice({ id: null, value: "" });
  const saveEditPrice = (id) => {
    const val = Number(editingPrice.value);
    if (Number.isNaN(val) || val <= 0) return alert("Enter a valid price");
    setProducts(ps => ps.map(p => (p.id === id ? { ...p, price: val } : p)));
    cancelEditPrice();
  };

  const openDelete = (p) => setConfirm({ open: true, id: p.id, name: p.name });
  const doDelete = () => {
    setProducts(ps => ps.filter(p => p.id !== confirm.id));
    setConfirm({ open: false, id: null, name: "" });
  };

  const openDiscount = (p) => setDiscountModal({ open: true, id: p.id, pct: p.discountPct || 0 });
  const applyDiscount = () => {
    setProducts(ps => ps.map(p => (p.id === discountModal.id ? { ...p, discountPct: Number(discountModal.pct) } : p)));
    setDiscountModal({ open: false, id: null, pct: 0 });
  };

  const toggleHidden = (id) => setProducts(ps => ps.map(p => (p.id === id ? { ...p, hidden: !p.hidden } : p)));
  const toggleOOS = (id) => setProducts(ps => ps.map(p => (p.id === id ? { ...p, outOfStock: !p.outOfStock } : p)));

  const share = async (p) => {
    const link = `${window.location.origin}/product/${slugify(p.brand)}/${slugify(p.category)}/${p.id}?name=${slugify(p.name)}`;
    try {
      await navigator.clipboard.writeText(link);
      alert("Link copied!");
    } catch {
      alert(link);
    }
  };

  const reset = () => {
    setQuery("");
    setCat("all");
    setBrand("all");
    setSortBy({ key: "name", dir: "asc" });
  };
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Top Bar */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">All Products</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("/add-product")}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
          >
            <Plus size={18} /> Add Product
          </button>
          <select
            className="border rounded-lg px-3 py-2 bg-white"
            value={view}
            onChange={(e) => setView(e.target.value)}
          >
            <option value="table">Table View</option>
            <option value="accordion">Accordion View</option>
          </select>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, brand, category, id"
              className="w-full border rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>
          <select className="border rounded-lg px-3 py-2" value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="all">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select className="border rounded-lg px-3 py-2" value={brand} onChange={(e) => setBrand(e.target.value)}>
            <option value="all">All Brands</option>
            {brands.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          <div className="flex gap-2">
            <button onClick={reset} className="w-full border rounded-lg px-3 py-2 hover:bg-gray-50">Reset</button>
          </div>
        </div>
      </div>

      {/* Views */}
      {view === "table" ? (
        <TableView
          items={filtered}
          sortBy={sortBy}
          toggleSort={toggleSort}
          editingPrice={editingPrice}
          setEditingPrice={setEditingPrice}
          startEditPrice={startEditPrice}
          cancelEditPrice={cancelEditPrice}
          saveEditPrice={saveEditPrice}
          openDelete={openDelete}
          openDiscount={openDiscount}
          toggleHidden={toggleHidden}
          toggleOOS={toggleOOS}
          setImgModal={setImgModal}
          share={share}
        />
      ) : (
        <AccordionView
          items={filtered}
          openDelete={openDelete}
          openDiscount={openDiscount}
          toggleHidden={toggleHidden}
          toggleOOS={toggleOOS}
          startEditPrice={startEditPrice}
          editingPrice={editingPrice}
          setEditingPrice={setEditingPrice}
          saveEditPrice={saveEditPrice}
          cancelEditPrice={cancelEditPrice}
          setImgModal={setImgModal}
          share={share}
        />
      )}

      {/* Image Modal */}
      {imgModal.open && (
        <Modal onClose={() => setImgModal({ open: false, src: "", name: "" })} title={imgModal.name}>
          <img src={imgModal.src} alt={imgModal.name} className="w-full h-auto rounded-lg" />
        </Modal>
      )}

      {/* Confirm Delete */}
      {confirm.open && (
        <Modal
          title="Delete Product"
          onClose={() => setConfirm({ open: false, id: null, name: "" })}
          footer={
            <div className="flex justify-end gap-2">
              <button className="px-3 py-2 rounded-lg border" onClick={() => setConfirm({ open: false, id: null, name: "" })}>
                Cancel
              </button>
              <button className="px-3 py-2 rounded-lg bg-red-600 text-white" onClick={doDelete}>
                Delete
              </button>
            </div>
          }
        >
          <p>Are you sure you want to delete <b>{confirm.name}</b>? This action cannot be undone.</p>
        </Modal>
      )}

      {/* Discount Modal */}
      {discountModal.open && (
        <Modal
          title="Apply Discount"
          onClose={() => setDiscountModal({ open: false, id: null, pct: 0 })}
          footer={
            <div className="flex justify-end gap-2">
              <button className="px-3 py-2 rounded-lg border" onClick={() => setDiscountModal({ open: false, id: null, pct: 0 })}>
                Cancel
              </button>
              <button className="px-3 py-2 rounded-lg bg-blue-600 text-white" onClick={applyDiscount}>
                Apply
              </button>
            </div>
          }
        >
          <label className="text-sm text-gray-600">Discount Percentage</label>
          <input
            type="number"
            min="0"
            max="90"
            className="mt-2 w-full border rounded-lg px-3 py-2"
            value={discountModal.pct}
            onChange={(e) => setDiscountModal(d => ({ ...d, pct: e.target.value }))}
          />
        </Modal>
      )}
    </div>
  );
}

/* ---------- Table View ---------- */
function TableView({
  items, sortBy, toggleSort, editingPrice, setEditingPrice, startEditPrice,
  cancelEditPrice, saveEditPrice, openDelete, openDiscount, toggleHidden, toggleOOS,
  setImgModal, share
}) {
  const SortIcon = ({ k }) =>
    sortBy.key === k ? (sortBy.dir === "asc" ? <ChevronUp className="inline w-4 h-4" /> : <ChevronDown className="inline w-4 h-4" />) : null;

  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <Th onClick={() => toggleSort("id")}>ID <SortIcon k="id" /></Th>
            <Th onClick={() => toggleSort("name")}>Name <SortIcon k="name" /></Th>
            <Th>Images</Th>
            <Th onClick={() => toggleSort("category")}>Category <SortIcon k="category" /></Th>
            <Th onClick={() => toggleSort("brand")}>Brand <SortIcon k="brand" /></Th>
            <Th onClick={() => toggleSort("price")}>Price <SortIcon k="price" /></Th>
            <Th>Discount</Th>
            <Th>Vendor</Th>
            <Th>Status</Th>
            <Th>Actions</Th>
          </tr>
        </thead>
        <tbody>
          {items.map(p => (
            <tr key={p.id} className="border-t hover:bg-gray-50">
              <Td>{p.prefix}-{p.id}</Td>
              <Td className="font-medium">{p.name}</Td>
              <Td>
                <div className="flex items-center gap-2">
                  {p.images.slice(0, 2).map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={p.name}
                      className="w-10 h-10 rounded object-cover cursor-pointer"
                      onClick={() => setImgModal({ open: true, src, name: p.name })}
                    />
                  ))}
                  {p.images.length > 2 && (
                    <button
                      className="w-10 h-10 flex items-center justify-center rounded border hover:bg-gray-100"
                      onClick={() => setImgModal({ open: true, src: p.images[2], name: p.name })}
                      title="View more"
                    >
                      <ImageIcon size={16} />
                    </button>
                  )}
                </div>
              </Td>
              <Td>{p.category} / {p.subcategory}</Td>
              <Td>{p.brand}</Td>
              <Td>
                {editingPrice.id === p.id ? (
                  <div className="flex items-center gap-2">
                    <input
                      autoFocus
                      value={editingPrice.value}
                      onChange={(e) => setEditingPrice(s => ({ ...s, value: e.target.value }))}
                      className="w-24 border rounded px-2 py-1"
                    />
                    <button className="p-1 rounded bg-green-100 text-green-700" onClick={() => saveEditPrice(p.id)}><Check size={16} /></button>
                    <button className="p-1 rounded bg-red-100 text-red-700" onClick={cancelEditPrice}><X size={16} /></button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{currency(p.price)}</span>
                    <button className="text-gray-400 hover:text-gray-600" onClick={() => startEditPrice(p.id, p.price)} title="Edit price">
                      <DollarSign size={16} />
                    </button>
                  </div>
                )}
              </Td>
              <Td>
                {p.discountPct > 0 ? (
                  <span className="px-2 py-1 rounded-full text-xs bg-pink-100 text-pink-700">{p.discountPct}% OFF</span>
                ) : (
                  <span className="text-gray-400 text-xs">—</span>
                )}
              </Td>
              <Td className="whitespace-nowrap"><span className="inline-flex items-center gap-1"><Store size={14} /> {p.vendor}</span></Td>
              <Td className="whitespace-nowrap">
                <div className="flex items-center gap-2">
                  {p.hidden && <span className="px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-600 inline-flex items-center gap-1"><EyeOff size={12} /> Hidden</span>}
                  {p.outOfStock && <span className="px-2 py-0.5 rounded-full text-xs bg-yellow-100 text-yellow-700 inline-flex items-center gap-1"><PackageX size={12} /> OOS</span>}
                  {!p.hidden && !p.outOfStock && <span className="px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700">Active</span>}
                </div>
              </Td>
              <Td>
                <div className="flex items-center gap-2">
                  <IconBtn title="Preview" onClick={() => alert("Navigate to product preview")}><Eye size={16} /></IconBtn>
                  <IconBtn title="Edit" onClick={() => alert("Go to edit page")}><Edit size={16} /></IconBtn>
                  <IconBtn title="Delete" onClick={() => openDelete(p)} className="text-red-600 hover:bg-red-50"><Trash2 size={16} /></IconBtn>
                  <IconBtn title="Discount/Coupon" onClick={() => openDiscount(p)} className="text-pink-600 hover:bg-pink-50"><Tag size={16} /></IconBtn>
                  <IconBtn title="Hide/Unhide" onClick={() => toggleHidden(p.id)}><EyeOff size={16} /></IconBtn>
                  <IconBtn title="Toggle OOS" onClick={() => toggleOOS(p.id)}><PackageX size={16} /></IconBtn>
                  <IconBtn title="Share Link" onClick={() => share(p)}><Share2 size={16} /></IconBtn>
                </div>
              </Td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td colSpan={10} className="text-center text-gray-500 py-6">No products found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function Th({ children, onClick }) {
  return (
    <th
      onClick={onClick}
      className={`p-3 text-left text-xs font-semibold uppercase tracking-wide ${onClick ? "cursor-pointer select-none" : ""}`}
    >
      {children}
    </th>
  );
}
function Td({ children, className = "" }) {
  return <td className={`p-3 align-middle ${className}`}>{children}</td>;
}
function IconBtn({ children, onClick, title, className = "" }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`p-2 rounded border bg-white hover:bg-gray-100 text-gray-700 ${className}`}
    >
      {children}
    </button>
  );
}

/* ---------- Accordion View ---------- */
function AccordionView({
  items, openDelete, openDiscount, toggleHidden, toggleOOS,
  startEditPrice, editingPrice, setEditingPrice, saveEditPrice, cancelEditPrice,
  setImgModal, share
}) {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="space-y-3">
      {items.map(p => (
        <div key={p.id} className="bg-white rounded-xl shadow p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src={p.images[0]}
                alt={p.name}
                className="w-12 h-12 rounded object-cover cursor-pointer"
                onClick={() => setImgModal({ open: true, src: p.images[0], name: p.name })}
              />
              <div>
                <h3 className="font-semibold text-gray-800">{p.name}</h3>
                <p className="text-xs text-gray-500">{p.category} / {p.subcategory} • {p.brand}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {p.discountPct > 0 && <span className="px-2 py-1 rounded-full text-xs bg-pink-100 text-pink-700">{p.discountPct}% OFF</span>}
              <button className="p-2 rounded border bg-white hover:bg-gray-100" onClick={() => setOpenId(openId === p.id ? null : p.id)}>
                {openId === p.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
            </div>
          </div>

          {openId === p.id && (
            <div className="mt-4 border-t pt-4 text-sm text-gray-700">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p><b>ID:</b> {p.prefix}-{p.id}</p>
                  <p><b>Vendor:</b> {p.vendor}</p>
                  <p><b>Bill No:</b> {p.purchase.billNo}</p>
                  <p><b>GST:</b> {p.purchase.gst}</p>
                </div>
                <div className="flex items-center gap-2">
                  {p.images.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`${p.name}-${i}`}
                      className="w-14 h-14 rounded object-cover cursor-pointer"
                      onClick={() => setImgModal({ open: true, src, name: p.name })}
                    />
                  ))}
                </div>
                <div>
                  <p className="mb-2"><b>Price:</b></p>
                  {editingPrice.id === p.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        autoFocus
                        value={editingPrice.value}
                        onChange={(e) => setEditingPrice(s => ({ ...s, value: e.target.value }))}
                        className="w-28 border rounded px-2 py-1"
                      />
                      <button className="p-1 rounded bg-green-100 text-green-700" onClick={() => saveEditPrice(p.id)}><Check size={16} /></button>
                      <button className="p-1 rounded bg-red-100 text-red-700" onClick={cancelEditPrice}><X size={16} /></button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{currency(p.price)}</span>
                      <button className="text-gray-400 hover:text-gray-600" onClick={() => startEditPrice(p.id, p.price)} title="Edit price">
                        <DollarSign size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                <IconBtn title="Preview" onClick={() => alert("Navigate to product preview")}><Eye size={16} /></IconBtn>
                <IconBtn title="Edit" onClick={() => alert("Go to edit page")}><Edit size={16} /></IconBtn>
                <IconBtn title="Delete" onClick={() => openDelete(p)} className="text-red-600 hover:bg-red-50"><Trash2 size={16} /></IconBtn>
                <IconBtn title="Discount/Coupon" onClick={() => openDiscount(p)} className="text-pink-600 hover:bg-pink-50"><Tag size={16} /></IconBtn>
                <IconBtn title="Hide/Unhide" onClick={() => toggleHidden(p.id)}><EyeOff size={16} /></IconBtn>
                <IconBtn title="Toggle OOS" onClick={() => toggleOOS(p.id)}><PackageX size={16} /></IconBtn>
                <IconBtn title="Share Link" onClick={() => share(p)}><Share2 size={16} /></IconBtn>
              </div>
            </div>
          )}
        </div>
      ))}
      {items.length === 0 && (
        <div className="text-center text-gray-500 py-10">No products found.</div>
      )}
    </div>
  );
}

/* ---------- Modal ---------- */
function Modal({ title, children, onClose, footer }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold">{title}</h3>
          <button className="p-2 rounded hover:bg-gray-100" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="p-4">{children}</div>
        <div className="p-4 border-t">
          {footer || (
            <div className="flex justify-end">
              <button className="px-3 py-2 rounded-lg border" onClick={onClose}>Close</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
