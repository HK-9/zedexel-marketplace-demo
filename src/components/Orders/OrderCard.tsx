import React from 'react';
import { Package, MapPin, Calendar, CreditCard, Truck } from 'lucide-react';
import { Order } from '../../types';

interface OrderCardProps {
  order: Order;
  onUpdateStatus: (id: string, status: Order['status']) => void;
}

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

const statusLabels = {
  pending: 'Pending',
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export function OrderCard({ order, onUpdateStatus }: OrderCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-50 p-2 rounded-lg">
            <Package className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Order #{order.id}</h3>
            <p className="text-gray-600">{order.customerName}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1 text-sm font-medium rounded-full ${statusColors[order.status]}`}>
            {statusLabels[order.status]}
          </span>
          <select
            value={order.status}
            onChange={(e) => onUpdateStatus(order.id, e.target.value as Order['status'])}
            className="text-sm border border-gray-300 rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="flex items-center space-x-2 text-gray-600">
          <Calendar className="w-4 h-4" />
          <span className="text-sm">
            {new Date(order.createdAt).toLocaleDateString()}
          </span>
        </div>
        
        <div className="flex items-center space-x-2 text-gray-600">
          <CreditCard className="w-4 h-4" />
          <span className="text-sm">{order.paymentMethod}</span>
        </div>
        
        {order.trackingNumber && (
          <div className="flex items-center space-x-2 text-gray-600">
            <Truck className="w-4 h-4" />
            <span className="text-sm">{order.trackingNumber}</span>
          </div>
        )}
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Items ({order.items.length})</h4>
        <div className="space-y-2">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
              <img
                src={item.image}
                alt={item.productName}
                className="w-12 h-12 object-cover rounded-lg"
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{item.productName}</p>
                <p className="text-sm text-gray-600">Qty: {item.quantity} × ${item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div className="flex items-center space-x-2 text-gray-600">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">
            {order.shippingAddress.city}, {order.shippingAddress.state}
          </span>
        </div>
        
        <div className="text-right">
          <p className="text-lg font-bold text-gray-900">${order.total}</p>
          <p className="text-sm text-gray-600">Total</p>
        </div>
      </div>
    </div>
  );
}