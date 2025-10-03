// src/components/organisms/OrderDashboard.jsx

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrdersForShop, updateOrderStatus } from '../../features/vendor/orderSlice';
import useVendorWebSocket from '../../hooks/useVendorWebSocket';

const OrderDashboard = ({ shopId }) => {
    const dispatch = useDispatch();
    // The fix: Change 'state.vendorOrders' to 'state.vendorOrder'
    const { orders, loading, error } = useSelector((state) => state.vendorOrder);

  // Connect to the WebSocket server for this specific shop
  useVendorWebSocket(shopId);

  useEffect(() => {
    if (shopId) {
      dispatch(fetchOrdersForShop(shopId));
    }
  }, [dispatch, shopId]);

  const handleStatusChange = (orderId, newStatus) => {
    dispatch(updateOrderStatus({ orderId, status: newStatus }));
  };

  if (loading) {
    return <div className="text-center p-4">Loading orders...</div>;
  }

  if (error) {
    return <div className="text-center p-4 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {orders.length === 0 ? (
        <div className="col-span-full text-center text-gray-500 p-8">No new orders.</div>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center border-b pb-2 mb-2">
              <h3 className="text-xl font-bold">Order #{order.shortOrderId}</h3>
              <span className={`text-sm font-semibold px-2 py-1 rounded-full text-white ${order.orderStatus === 'Pending' ? 'bg-yellow-500' : 'bg-green-500'}`}>
                {order.orderStatus}
              </span>
            </div>
            <p className="text-gray-600 mb-2">Table: {order.table.tableNumber}</p>
            <ul className="list-disc pl-4 mb-4">
              {order.items.map(item => (
                <li key={item.menuItem}>{item.name} x {item.quantity}</li>
              ))}
            </ul>
            <div className="mt-2 text-lg font-bold">Total: ₹{order.totalAmount}</div>
            
            <div className="flex mt-4 space-x-2">
              <button
                onClick={() => handleStatusChange(order._id, 'Accepted')}
                className="flex-1 bg-blue-500 text-white font-bold py-2 rounded-md hover:bg-blue-600"
              >
                Accept
              </button>
              <button
                onClick={() => handleStatusChange(order._id, 'Preparing')}
                className="flex-1 bg-green-500 text-white font-bold py-2 rounded-md hover:bg-green-600"
              >
                Mark as Preparing
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default OrderDashboard;