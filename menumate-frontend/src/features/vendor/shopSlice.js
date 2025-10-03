// src/features/vendor/shopSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getMyShops, getShopCategories, getShopMenuItems } from '../../api/vendorService';

// Thunk to fetch all shops for the logged-in vendor
export const fetchMyShops = createAsyncThunk(
  'shop/fetchMyShops',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getMyShops();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch shops.');
    }
  }
);

// Thunks to fetch categories and menu items for a specific shop
export const fetchShopData = createAsyncThunk(
  'shop/fetchShopData',
  async (shopId, { rejectWithValue }) => {
    try {
      const categoriesData = await getShopCategories(shopId);
      const menuItemsData = await getShopMenuItems(shopId);
      
      // Fix: Return the data from the 'data' key for both API calls
      return { 
        categories: categoriesData.data,
        menuItems: menuItemsData.data 
      };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch shop data.');
    }
  }
);

const initialState = {
  shops: [],
  selectedShop: null,
  categories: [],
  menuItems: [],
  loading: false,
  error: null,
};

const shopSlice = createSlice({
  name: 'shops',
  initialState,
  reducers: {
    setSelectedShop: (state, action) => {
      state.selectedShop = action.payload;
    },
    addShop: (state, action) => {
      state.shops.push(action.payload);
    },
    addCategory: (state, action) => {
      state.categories.push(action.payload);
    },
    addMenuItem: (state, action) => {
      state.menuItems.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      // Reducers for fetchMyShops thunk
      .addCase(fetchMyShops.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyShops.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.shops = action.payload || [];
        if (state.shops.length > 0) {
          state.selectedShop = state.shops[0];
        } else {
          state.selectedShop = null;
        }
      })
      .addCase(fetchMyShops.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.shops = [];
        state.selectedShop = null;
      })
      // Reducers for fetchShopData thunk
      .addCase(fetchShopData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchShopData.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.categories = action.payload.categories;
        state.menuItems = action.payload.menuItems;
      })
      .addCase(fetchShopData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.categories = [];
        state.menuItems = [];
      });
  },
});

export const { setSelectedShop, addShop, addCategory, addMenuItem } = shopSlice.actions;
export default shopSlice.reducer;