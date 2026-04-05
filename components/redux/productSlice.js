import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action) => {
      const exists = state.products.find(
        p => p.barcode === action.payload.barcode
      );
      if (!exists) {
        state.products.push(action.payload);
      }
    },
    reduceQuantity: (state, action) => {
      const product = state.products.find(p => p.barcode === action.payload);
      if (product && product.quantity > 0) {
        product.quantity -= 1;
      }
    },
  },
});

export const { addProduct, reduceQuantity } = productSlice.actions;
export default productSlice.reducer;