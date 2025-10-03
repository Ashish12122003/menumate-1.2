// src/features/order/orderSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { placeNewOrder } from '../../api/orderService';

// Async thunk to place a new order
export const placeOrder = createAsyncThunk(
  'order/placeOrder',
  async (orderData, { rejectWithValue, dispatch }) => {
    try {
      const response = await placeNewOrder(orderData);
      dispatch(orderPlaced(response.order)); // Dispatch a local action with the new order data
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to place order.');
    }
  }
);

const initialState = {
  currentOrder: null,
  loading: false,
  error: null,
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    orderPlaced: (state, action) => {
      state.currentOrder = action.payload;
      state.loading = false;
    },
    updateOrderStatus: (state, action) => {
      if (state.currentOrder && state.currentOrder._id === action.payload.orderId) {
        state.currentOrder.orderStatus = action.payload.newStatus;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.currentOrder = null;
      });
  },
});

export const { orderPlaced, updateOrderStatus } = orderSlice.actions;
export default orderSlice.reducer;