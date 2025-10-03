// src/api/cartService.js
import apiClient from './axios';

/**
 * Syncs the entire cart with backend.
 * Backend expects single menuItemId + quantity per request.
 */
export const syncCart = async (cartItems) => {
  try {
    // Send each item sequentially
    for (const item of cartItems) {
      await apiClient.post('/cart', {
        menuItemId: item._id, // backend expects menuItemId
        quantity: item.quantity,
      });
    }
    return { success: true };
  } catch (error) {
    console.error("Cart Sync Error:", error);
    throw new Error("Failed to sync cart");
  }
};
