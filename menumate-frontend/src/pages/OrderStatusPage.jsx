// src/pages/OrderStatusPage.jsx

import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import useWebSocket from '../hooks/useWebSocket';

const OrderStatusPage = () => {
  const { orderId } = useParams();
  const dispatch = useDispatch();
  const { currentOrder, loading, error } = useSelector((state) => state.order);
  const { shop } = useSelector((state) => state.menu);

  // Initialize the WebSocket connection
  useWebSocket();

  // You would typically fetch the order details here on initial load,
  // but for this example, we'll rely on the state from the `placeOrder` action.
  useEffect(() => {
    // A real app would dispatch a fetchOrderById(orderId) thunk here
    // for scenarios where a user refreshes the page.
    console.log(`Waiting for order ${orderId} status updates.`);
  }, [orderId]);

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><p>Placing your order...</p></div>;
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen text-red-500"><p>Error: {error}</p></div>;
  }

  if (!currentOrder) {
    return <div className="flex justify-center items-center h-screen"><p>No order found.</p></div>;
  }
  
  // A simple mapping of statuses to colors/text for a better user experience
  const statusMap = {
    'Pending': { text: 'Order Received', color: 'text-yellow-500' },
    'Accepted': { text: 'Order Accepted', color: 'text-blue-500' },
    'Preparing': { text: 'Preparing your food', color: 'text-purple-500' },
    'Ready': { text: 'Ready for Serving', color: 'text-green-500' },
    'Completed': { text: 'Order Completed', color: 'text-green-700' },
    'Cancelled': { text: 'Order Cancelled', color: 'text-red-500' },
  };
  
  const statusInfo = statusMap[currentOrder.orderStatus] || { text: currentOrder.orderStatus, color: 'text-gray-500' };

  return (
    <div className="container mx-auto p-4 md:px-8 lg:px-12">
      <h1 className="text-4xl font-bold text-secondary text-center mb-4">Order #{currentOrder.shortOrderId}</h1>
      <p className="text-center text-gray-500 mb-8">from {shop?.name || 'Your selected shop'}</p>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="text-center">
          <p className="text-lg font-semibold text-gray-700">Order Status</p>
          <p className={`text-4xl font-extrabold mt-2 ${statusInfo.color}`}>{statusInfo.text}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
        {currentOrder.items.map((item) => (
          <div key={item.menuItem} className="flex justify-between items-center py-2 border-b last:border-b-0">
            <span className="text-lg font-medium">{item.name} x {item.quantity}</span>
            <span className="text-lg font-semibold">₹{item.price * item.quantity}</span>
          </div>
        ))}
        <div className="flex justify-between items-center mt-4 pt-4 border-t-2 border-dashed">
          <span className="text-xl font-bold">Total Amount:</span>
          <span className="text-2xl font-extrabold text-primary">₹{currentOrder.totalAmount}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderStatusPage;