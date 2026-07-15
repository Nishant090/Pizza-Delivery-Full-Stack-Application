import { useEffect, useState } from 'react';
import { fetchInventory, updateInventoryStock } from '../../api/inventory';

const Inventory = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);

  // Tracks which specific item is currently being edited (by its
  // Inventory _id), so only ONE row shows an editable input at a time —
  // rather than every row always having an input, which would be
  // visually noisy and error-prone (accidentally editing the wrong one).
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  const loadInventory = async () => {
    try {
      const data = await fetchInventory();
      setInventory(data);
    } catch (err) {
      console.error('Failed to load inventory', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const startEditing = (item) => {
    setEditingId(item._id);
    setEditValue(String(item.stock)); // input values must be strings
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditValue('');
  };

  const handleSave = async (itemId) => {
    const newStock = Number(editValue);

    // Basic validation — never trust raw input blindly, even in an
    // internal admin tool. A negative or non-numeric value here would
    // otherwise get sent straight to the backend.
    if (isNaN(newStock) || newStock < 0) {
      alert('Please enter a valid non-negative number');
      return;
    }

    try {
      const updated = await updateInventoryStock(itemId, { stock: newStock });

      // Update just THIS one item in local state, rather than
      // re-fetching the entire inventory list from the server again —
      // avoids an unnecessary extra network round-trip for a change
      // we already know the exact result of.
      setInventory((prev) =>
        prev.map((item) => (item._id === itemId ? { ...item, stock: updated.stock } : item))
      );
      cancelEditing();
    } catch (err) {
      alert('Failed to update stock');
    }
  };

  if (loading) return <p className="p-6">Loading inventory...</p>;

  // Group by category for display, same pattern as the user Dashboard —
  // reduce() building up an object keyed by category.
  const grouped = inventory.reduce((acc, item) => {
    const category = item.PizzaOption.category;
    if (!acc[category]) acc[category] = [];
    acc[category].push(item);
    return acc;
  }, {});

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Inventory Management</h1>

      {Object.entries(grouped).map(([category, items]) => (
        <div key={category} className="mb-8">
          <h2 className="mb-3 text-xl font-semibold capitalize">{category}s</h2>
          <div className="overflow-hidden rounded border border-neutral-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-neutral-100">
                <tr>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Stock</th>
                  <th className="px-4 py-2">Threshold</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => {
                  // Same $expr logic we used in the cron job, expressed
                  // here in plain JS instead of a MongoDB query — visually
                  // flag any item currently below its own threshold.
                  const isLow = item.stock < item.lowStockThreshold;

                  return (
                    <tr key={item._id} className="border-t border-neutral-200">
                      <td className="px-4 py-2">{item.PizzaOption.name}</td>
                      <td className={`px-4 py-2 ${isLow ? 'font-semibold text-red-600' : ''}`}>
                        {editingId === item._id ? (
                          <input
                            type="number"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="w-20 rounded border border-neutral-300 px-2 py-1"
                            autoFocus
                          />
                        ) : (
                          item.stock
                        )}
                      </td>
                      <td className="px-4 py-2 text-neutral-500">{item.lowStockThreshold}</td>
                      <td className="px-4 py-2">
                        {editingId === item._id ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleSave(item._id)}
                              className="rounded bg-orange-500 px-3 py-1 text-white hover:bg-orange-600"
                            >
                              Save
                            </button>
                            <button
                              onClick={cancelEditing}
                              className="rounded border border-neutral-300 px-3 py-1"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => startEditing(item)}
                            className="text-orange-600 hover:underline"
                          >
                            Edit
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Inventory;