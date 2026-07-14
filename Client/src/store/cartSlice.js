import { createSlice } from '@reduxjs/toolkit';

const initialBuild = {
  baseId: null,
  sauceId: null,
  cheeseId: null,
  vegetableIds: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    currentBuild: initialBuild,
    items: [],
  },
  reducers: {
    // Step 1 & 2: selecting base or sauce (single-select — just overwrite)
    setBase: (state, action) => {
      state.currentBuild.baseId = action.payload;
    },
    setSauce: (state, action) => {
      state.currentBuild.sauceId = action.payload;
    },
    setCheese: (state, action) => {
      state.currentBuild.cheeseId = action.payload;
    },

    // Step 4: vegetables are MULTI-select — toggle on/off, not overwrite
    toggleVegetable: (state, action) => {
      const vegId = action.payload;
      const index = state.currentBuild.vegetableIds.indexOf(vegId);
      if (index === -1) {
        // not currently selected — add it
        state.currentBuild.vegetableIds.push(vegId);
      } else {
        // already selected — remove it (this is the "toggle" behavior)
        state.currentBuild.vegetableIds.splice(index, 1);
      }
    },

    addPizzaToCart: (state, action) => {
      const newPizza = action.payload;

      // THIS is the merge logic we worked through earlier: check if an
      // IDENTICAL configuration already exists in items. If so, just
      // increment its quantity instead of pushing a duplicate entry.
      const existingIndex = state.items.findIndex(
        (item) =>
          item.baseId === newPizza.baseId &&
          item.sauceId === newPizza.sauceId &&
          item.cheeseId === newPizza.cheeseId &&
          // arrays need special comparison — two arrays with the same
          // items are NOT === equal in JS, so we compare their sorted,
          // joined string forms instead
          [...item.vegetableIds].sort().join(',') ===
            [...newPizza.vegetableIds].sort().join(',')
      );

      if (existingIndex !== -1) {
        // identical pizza already in cart — just bump the quantity
        state.items[existingIndex].quantity += newPizza.quantity;
      } else {
        // genuinely new configuration — add as a new entry
        state.items.push(newPizza);
      }

      // reset the in-progress build back to empty, ready for the next pizza
      state.currentBuild = initialBuild;
    },

    removeItemFromCart: (state, action) => {
      // action.payload here is just the index in the items array to remove
      state.items.splice(action.payload, 1);
    },

    clearCart: (state) => {
      state.items = [];
      state.currentBuild = initialBuild;
    },
  },
});

export const {
  setBase,
  setSauce,
  setCheese,
  toggleVegetable,
  addPizzaToCart,
  removeItemFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;