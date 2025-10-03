// src/api/vendorService.js

import apiClient from './axios';

export const loginVendor = async (credentials) => {
    try {
        const response = await apiClient.post('/vendor/login', credentials);
        return response.data;
    } catch (error) {
        console.error("Error with vendor login:", error);
        throw error;
    }
};

export const getMyShops = async () => {
    try {
        const response = await apiClient.get('/shops');
        return response.data;
    } catch (error) {
        console.error("Error fetching vendor's shops:", error);
        throw error;
    }
};

export const updateVendorOrderStatus = async (orderId, newStatus) => {
    try {
        const response = await apiClient.patch(`/vendor/orders/${orderId}/status`, { status: newStatus });
        return response.data;
    } catch (error) {
        console.error("Error updating order status:", error);
        throw error;
    }
};

export const createCategory = async (shopId, categoryData) => {
    try {
        const response = await apiClient.post(`/shops/${shopId}/categories`, categoryData);
        return response.data;
    } catch (error) {
        console.error("Error creating category:", error);
        throw error;
    }
};

export const getShopCategories = async (shopId) => {
    try {
        const response = await apiClient.get(`/shops/${shopId}/categories`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const createMenuItem = async (shopId, formData) => {
    try {
        const response = await apiClient.post(`/shops/${shopId}/menu`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getShopMenuItems = async (shopId) => {
    try {
        const response = await apiClient.get(`/shops/${shopId}/menu`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getOrdersForVendorShop = async (shopId, status = '') => {
    try {
        const response = await apiClient.get(`/shops/${shopId}/orders?status=${status}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const createShop = async (shopData) => {
    try {
        const response = await apiClient.post('/shops', shopData);
        return response.data;
    } catch (error) {
        console.error("Error creating shop:", error);
        throw error;
    }
};

export const registerVendor = async (vendorData) => {
    try {
        const response = await apiClient.post('/vendor/register', vendorData);
        return response.data;
    } catch (error) {
        console.error("Error with vendor registration:", error);
        throw error;
    }
};

export const getVendorProfile = async () => {
    try {
        const response = await apiClient.get('/vendor/profile');
        return response.data;
    } catch (error) {
        console.error("Error fetching vendor profile:", error);
        throw error;
    }
};