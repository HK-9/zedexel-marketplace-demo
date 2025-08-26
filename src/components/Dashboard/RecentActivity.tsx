import React from 'react';
import { Package, ShoppingCart, User, DollarSign } from 'lucide-react';

const recentActivities = [
  {
    id: 1,
    type: 'order',
    title: 'New order received',
    description: 'Order #1234 for Premium Wireless Headphones',
    time: '2 minutes ago',
    icon: ShoppingCart,
    color: 'text-blue-600 bg-blue-50',
  },
  {
    id: 2,
    type: 'product',
    title: 'Product updated',
    description: 'Smart Fitness Watch stock updated to 18 units',
    time: '15 minutes ago',
    icon: Package,
    color: 'text-green-600 bg-green-50',
  },
  {
    id: 3,
    type: 'user',
    title: 'New customer registered',
    description: 'Emma Johnson joined as a customer',
    time: '1 hour ago',
    icon: User,
    color: 'text-purple-600 bg-purple-50',
  },
  {
    id: 4,
    type: 'payment',
    title: 'Payment received',
    description: '$299.99 payment for order #1233',
    time: '2 hours ago',
    icon: DollarSign,
    color: 'text-orange-600 bg-orange-50',
  },
];

export function RecentActivity() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
        <p className="text-gray-600">Latest updates from your marketplace</p>
      </div>

      <div className="space-y-4">
        {recentActivities.map((activity) => {
          const Icon = activity.icon;
          
          return (
            <div key={activity.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className={`p-2 rounded-lg ${activity.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                <p className="text-sm text-gray-600 truncate">{activity.description}</p>
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        <button className="w-full text-center text-sm text-blue-600 hover:text-blue-700 font-medium py-2">
          View all activities
        </button>
      </div>
    </div>
  );
}