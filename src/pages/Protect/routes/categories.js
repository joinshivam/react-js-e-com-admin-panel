import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Plus, ChevronUp, ChevronDown, Eye, Edit, Trash2, ImageIcon, X, EyeOff,
} from "lucide-react";

/* ---------- Mock Data ---------- */
const MOCK_CATEGORIES = [
    {
        id: 101,
        prefix: "CAT",
        name: "Fashion",
        subCategories: [],
        images: [
            "https://images.unsplash.com/file-1715714113747-b8b0561c490eimage?w=416&dpr=2&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1614680376739-414d95ff43df?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNhdGVnb3J5JTIwaWNvbnxlbnwwfHwwfHx8MA%3D%3D",
        ],
        hidden: false,
        outOfStock: false,
    },
    {
        id: 102,
        prefix: "CAT",
        name: "Electronics",
        subCategories: ["Speaker", "Android", "BassTube", "FM Sterio", "Ambient Light", "Charger", "Aux"],
        images: [
            "https://images.unsplash.com/file-1715714113747-b8b0561c490eimage?w=416&dpr=2&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1614680376739-414d95ff43df?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNhdGVnb3J5JTIwaWNvbnxlbnwwfHwwfHx8MA%3D%3D",
        ],
        hidden: false,
        outOfStock: false,
    },
    {
        id: 103,
        prefix: "CAT",
        name: "Grocery",
        subCategories: ["Aata", "Cold drinks"],
        images: [
            "https://images.unsplash.com/file-1715714113747-b8b0561c490eimage?w=416&dpr=2&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1614680376739-414d95ff43df?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNhdGVnb3J5JTIwaWNvbnxlbnwwfHwwfHx8MA%3D%3D",
        ],
        hidden: false,
        outOfStock: false,
    },
];

/* ---------- Main Component ---------- */
export default function Categories() {
    const [categories, setCategories] = useState(MOCK_CATEGORIES);
    const [sortBy, setSortBy] = useState({ key: "name", dir: "asc" });
    const [imgModal, setImgModal] = useState({ open: false, src: "", name: "" });
    const [confirm, setConfirm] = useState({ open: false, id: null, name: "" });
    const openDelete = (p) => setConfirm({ open: true, id: p.id, name: p.name });
    const doDelete = () => {
        setCategories(ps => ps.filter(p => p.id !== confirm.id));
        setConfirm({ open: false, id: null, name: "" });
    };

    const filtered = useMemo(() => {
        let data = [...categories];
        // sort
        data.sort((a, b) => {
            const { key, dir } = sortBy;
            const mul = dir === "asc" ? 1 : -1;
            let va = a[key], vb = b[key];
            if (key === "id") return (Number(va) - Number(vb)) * mul;
            if (typeof va === "string") return va.localeCompare(vb) * mul;
            return String(va).localeCompare(String(vb)) * mul;
        });

        return data;
    }, [categories, sortBy]);
    const toggleHidden = (id) => setCategories(ps => ps.map(p => (p.id === id ? { ...p, hidden: !p.hidden } : p)));
    const toggleSort = (key) => {
        setSortBy((prev) =>
            prev.key === key ? { key, dir: prev.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }
        );
    };
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-800">All Categories</h1>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => navigate("/add-categories")}
                        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
                    >
                        <Plus size={18} /> Add Categories
                    </button>
                </div>
            </div>
            <TableView
                items={filtered}
                sortBy={sortBy}
                toggleSort={toggleSort}
                openDelete={openDelete}
                toggleHidden={toggleHidden}
                setImgModal={setImgModal}
            />
            {imgModal.open && (
                <Modal onClose={() => setImgModal({ open: false, src: "", name: "" })} title={imgModal.name}>
                    <img src={imgModal.src} alt={imgModal.name} className="w-full h-auto rounded-lg" />
                </Modal>
            )}
            {confirm.open && (
                <Modal
                    title="Delete Category"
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
        </div>
    );
}

/* ---------- Table View ---------- */
function TableView({
    items, sortBy, toggleSort, openDelete, openDiscount, toggleHidden, setImgModal
}) {
    const SortIcon = ({ k }) =>
        sortBy.key === k ? (sortBy.dir === "asc" ? <ChevronUp className="inline w-4 h-4" /> : <ChevronDown className="inline w-4 h-4" />) : null;
    const isSc = items.some((sc) => sc.subCategories.length > 0)
    return (
        <div className="bg-white rounded-xl shadow overflow-x-auto">
            <table className="w-full text-sm">
                <thead className="bg-gray-100 text-gray-700">
                    <tr>
                        <Th onClick={() => toggleSort("id")}>ID <SortIcon k="id" /></Th>
                        <Th onClick={() => toggleSort("name")}>Category <SortIcon k="name" /></Th>
                        {isSc && (<Th onClick={() => toggleSort("subCategories")}>Sub Category <SortIcon k="name" /></Th>)}
                        <Th>Image/Icon</Th>
                        <Th>Status</Th>
                        <Th>Actions</Th>
                    </tr>
                </thead>
                <tbody>
                    {items.map(p => (
                        <tr key={p.id} className="border-t hover:bg-gray-50">
                            <Td>{p.prefix}-{p.id}</Td>
                            <Td className="font-medium">{p.name}</Td>
                            {isSc && (
                                <Td>
                                    {p.subCategories.length > 0 ? (
                                        <div className="max-w-[250px] max-h-[100px] flex flex-wrap gap-2 items-center overflow-auto Scrollbar p-1 border rounded bg-gray-50 text-sm space-y-1 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
                                            {p.subCategories.map((sc, i) => (
                                                <>
                                                    <div key={`${p.id}-sc-${i}`} className="truncate bg-gray-100 border[1px] border-gray-700 rounded-xl max-w-[max-content] px-2 text-gray-700">
                                                        {sc}
                                                    </div>
                                                    {p.subCategories.length - 1 === i ? "" : ", "}
                                                </>
                                            ))}
                                        </div>
                                    ) : (
                                        "-"
                                    )}
                                </Td>
                            )}

                            <Td>
                                <div className="flex items-center gap-2">
                                    {p.images.slice(0, 2).map((src, i) => (
                                        <img
                                            key={i}
                                            src={src}
                                            alt={p.name}
                                            className="w-10 h-10 rounded object-cover cursor-pointer"
                                            onClick={() => setImgModal({ open: true, src, name: `${p.name} Image` })}
                                        />
                                    ))}
                                    {p.images.length > 2 && (
                                        <button
                                            className="w-10 h-10 flex items-center justify-center rounded border hover:bg-gray-100"
                                            onClick={() => setImgModal({ open: true, src: p.images[2], name: `${p.name} Icon` })}
                                            title="View more"
                                        >
                                            <ImageIcon size={16} />
                                        </button>
                                    )}
                                </div>
                            </Td>
                            <Td className="whitespace-nowrap">
                                <div className="flex items-center gap-2">
                                    {p.hidden && <span className="px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-600 inline-flex items-center gap-1"><EyeOff size={12} /> Hidden</span>}
                                    {!p.hidden && !p.outOfStock && <span className="px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700">Active</span>}
                                </div>
                            </Td>
                            <Td>
                                <div className="flex items-center gap-2">
                                    <IconBtn title="Preview" onClick={() => alert("Navigate to product preview")}><Eye size={16} /></IconBtn>
                                    <IconBtn title="Edit" onClick={() => alert("Go to edit page")}><Edit size={16} /></IconBtn>
                                    <IconBtn title="Delete" onClick={() => openDelete(p)} className="text-red-600 hover:bg-red-50"><Trash2 size={16} /></IconBtn>
                                    <IconBtn title="Hide/Unhide" onClick={() => toggleHidden(p.id)}><EyeOff size={16} /></IconBtn>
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
