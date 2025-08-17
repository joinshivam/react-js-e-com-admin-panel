import { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  X,
  Check,
} from "lucide-react";
const MOCK_UNITS = [
  { id: 1, unitName: "Kilogram", unitValue: "kg", status: "active" },
  { id: 2, unitName: "Gram", unitValue: "g", status: "inactive" },
]
export default function UnitsPage() {
  const [units, setUnits] = useState(MOCK_UNITS);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ unitName: "", unitValue: "" });
  const [isAdding, setIsAdding] = useState(false);
  const [newUnit, setNewUnit] = useState({ unitName: "", unitValue: "" });
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  // ---- Handlers ----
  const handleEdit = (unit) => {
    setEditingId(unit.id);
    setEditData({ unitName: unit.unitName, unitValue: unit.unitValue });
  };

  const handleSave = (id) => {
    if (!editData.unitName.trim() || !editData.unitValue.trim()) {
      setError("Unit name and value cannot be blank");
      return;
    }
    if (
      units.some(
        (u) =>
          u.id !== id &&
          (u.unitName.toLowerCase() === editData.unitName.toLowerCase() ||
            u.unitValue.toLowerCase() === editData.unitValue.toLowerCase())
      )
    ) {
      setError("This unit is already added.");
      return;
    }
    setUnits(
      units.map((u) =>
        u.id === id ? { ...u, ...editData } : u
      )
    );
    setEditingId(null);
    setError("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setError("");
  };

  const handleAdd = () => {
    if (!newUnit.unitName.trim() || !newUnit.unitValue.trim()) {
      setError("Unit name and value cannot be blank");
      return;
    }
    if (
      units.some(
        (u) =>
          u.unitName.toLowerCase() === newUnit.unitName.toLowerCase() ||
          u.unitValue.toLowerCase() === newUnit.unitValue.toLowerCase()
      )
    ) {
      setError("This unit is already added.");
      return;
    }
    const newId = Math.max(...units.map((u) => u.id), 0) + 1;
    setUnits([...units, { id: newId, ...newUnit, status: "active" }]);
    setNewUnit({ unitName: "", unitValue: "" });
    setIsAdding(false);
    setError("");
  };

  const handleCancelAdd = () => {
    setIsAdding(false);
    setNewUnit({ unitName: "", unitValue: "" });
    setError("");
  };

  const handleDelete = () => {
    setUnits(units.filter((u) => u.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const handleToggleStatus = (id) => {
    setUnits(
      units.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "active" ? "inactive" : "active" }
          : u
      )
    );
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Units</h2>

      {/* -------- Desktop Table -------- */}
      <div className="hidden md:block bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr className="">
              <th className="p-2 text-left">Unit Name</th>
              <th className="p-2 text-left">Unit Value</th>
              <th className="p-2 text-center">Status</th>
              <th className="p-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {units.map((unit) => (
              <tr key={unit.id} className="border-t">
                <td className="p-2">
                  {editingId === unit.id ? (
                    <input
                      type="text"
                      value={editData.unitName}
                      onChange={(e) =>
                        setEditData({ ...editData, unitName: e.target.value })
                      }
                      className="border px-2 py-1 rounded w-full"
                    />
                  ) : (
                    unit.unitName
                  )}
                </td>
                <td className="p-2">
                  {editingId === unit.id ? (
                    <input
                      type="text"
                      value={editData.unitValue}
                      onChange={(e) =>
                        setEditData({ ...editData, unitValue: e.target.value })
                      }
                      className="border px-2 py-1 rounded w-full"
                    />
                  ) : (
                    unit.unitValue
                  )}
                </td>
                <td className="p-2 text-center">
                  <button
                    onClick={() => handleToggleStatus(unit.id)}
                    className={`px-3 py-1 rounded-full text-white text-xs ${unit.status === "active" ? "bg-green-500" : "bg-red-500"
                      }`}
                  >
                    {unit.status}
                  </button>
                </td>
                <td className="p-2 text-center flex justify-center gap-2">
                  {editingId === unit.id ? (
                    <>
                      <button
                        onClick={() => handleSave(unit.id)}
                        className="p-2 bg-green-500 text-white rounded"
                      >
                        <Check size={16} />
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="p-2 bg-gray-300 rounded"
                      >
                        <X size={16} />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEdit(unit)}
                        className="p-2 bg-blue-500 text-white rounded"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(unit)}
                        className="p-2 bg-red-500 text-white rounded"
                      >
                        <Trash2 size={16} />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}

            {isAdding && (
              <tr className="border-t bg-gray-50">
                <td className="p-2">
                  <input
                    type="text"
                    value={newUnit.unitName}
                    onChange={(e) =>
                      setNewUnit({ ...newUnit, unitName: e.target.value })
                    }
                    className="border px-2 py-1 rounded w-full"
                    placeholder="Unit Name"
                  />
                </td>
                <td className="p-2">
                  <input
                    type="text"
                    value={newUnit.unitValue}
                    onChange={(e) =>
                      setNewUnit({ ...newUnit, unitValue: e.target.value })
                    }
                    className="border px-2 py-1 rounded w-full"
                    placeholder="Unit Value"
                  />
                </td>
                <td colSpan="2" className="p-2 flex gap-2">
                  <button
                    onClick={handleAdd}
                    className="flex items-center gap-1 px-3 py-1 bg-green-500 text-white rounded"
                  >
                    <Plus size={16} /> Add
                  </button>
                  <button
                    onClick={handleCancelAdd}
                    className="flex items-center gap-1 px-3 py-1 bg-gray-300 rounded"
                  >
                    <X size={16} /> Cancel
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </div>

      {/* -------- Mobile Cards -------- */}
      <div className="md:hidden space-y-3">
        {units.map((unit) => (
          <div
            key={unit.id}
            className="border rounded-lg p-3 shadow-sm bg-white flex flex-col space-y-2"
          >
            {editingId === unit.id ? (
              <>
                <input
                  type="text"
                  value={editData.unitName}
                  onChange={(e) =>
                    setEditData({ ...editData, unitName: e.target.value })
                  }
                  className="border px-2 py-1 rounded"
                  placeholder="Unit Name"
                />
                <input
                  type="text"
                  value={editData.unitValue}
                  onChange={(e) =>
                    setEditData({ ...editData, unitValue: e.target.value })
                  }
                  className="border px-2 py-1 rounded"
                  placeholder="Unit Value"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSave(unit.id)}
                    className="flex items-center gap-1 px-3 py-1 bg-green-500 text-white rounded"
                  >
                    <Check size={16} /> Save
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="flex items-center gap-1 px-3 py-1 bg-gray-300 rounded"
                  >
                    <X size={16} /> Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-between items-center">
                  <span className="font-semibold">{unit.unitName}</span>
                  <button
                    onClick={() => handleToggleStatus(unit.id)}
                    className={`px-2 py-1 text-xs rounded-full text-white ${unit.status === "active" ? "bg-green-500" : "bg-red-500"
                      }`}
                  >
                    {unit.status}
                  </button>
                </div>
                <div className="text-sm text-gray-600">
                  Value: {unit.unitValue}
                </div>
                <div className="flex gap-3 pt-1">
                  <button
                    onClick={() => handleEdit(unit)}
                    className="text-blue-500"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(unit)}
                    className="text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}

        {isAdding && (
          <div className="border rounded-lg p-3 shadow-sm bg-gray-50 space-y-2">
            <input
              type="text"
              value={newUnit.unitName}
              onChange={(e) => {
                setNewUnit({ ...newUnit, unitName: e.target.value });
                setError("");
              }}
              placeholder="Unit Name"
              className="border px-2 py-1 w-full rounded"
            />
            <input
              type="text"
              value={newUnit.unitValue}
              onChange={(e) => {
                setNewUnit({ ...newUnit, unitValue: e.target.value });
                setError("");
              }}
              placeholder="Unit Value"
              className="border px-2 py-1 w-full rounded"
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <div className="flex gap-2">
              <button
                onClick={handleAdd}
                className="flex items-center gap-1 px-3 py-1 bg-green-500 text-white rounded"
              >
                <Plus size={16} /> Add
              </button>
              <button
                onClick={handleCancelAdd}
                className="flex items-center gap-1 px-3 py-1 bg-gray-300 rounded"
              >
                <X size={16} /> Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* -------- Add Button -------- */}
      {!isAdding && !editingId && (
        <div className="flex justify-end mt-4">
          <button
            onClick={() => setIsAdding(true)}
            className="bg-indigo-500 text-white px-4 py-2 rounded flex items-center gap-1"
          >
            <Plus size={18} />{" "}
            <span className="hidden sm:inline">Add New Unit</span>
          </button>
        </div>
      )}

      {/* -------- Delete Confirm Modal -------- */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-80">
            <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
            <p className="mb-6">
              Are you sure you want to delete{" "}
              <span className="font-bold">{deleteTarget.unitName}</span>?
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
