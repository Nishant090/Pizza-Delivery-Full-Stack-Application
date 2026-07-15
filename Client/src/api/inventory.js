import axiosInstance from './axiosInstance';

export const fetchInventory = async () => {
  const res = await axiosInstance.get('/inventory');
  return res.data.data; // array of Inventory docs, each with populated pizzaOption
};

export const updateInventoryStock = async (inventoryId, updates) => {
  // `updates` can be { stock } or { lowStockThreshold } or both —
  // matches the backend's flexible PATCH logic (only updates fields present)
  const res = await axiosInstance.patch(`/inventory/${inventoryId}`, updates);
  return res.data.data;
};