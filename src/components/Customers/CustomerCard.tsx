import React from 'react';
import { User, Mail, Calendar, MoreVertical } from 'lucide-react';
import { User as UserType } from '../../types';

interface CustomerCardProps {
  customer: UserType;
  onUpdateStatus: (id: string, isActive: boolean) => void;
}

export function CustomerCard({ customer, onUpdateStatus }: CustomerCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          {customer.avatar ? (
            <img
              src={customer.avatar}
              alt={customer.name}
              className="w-12 h-12 rounded-full object-cover"
            />
          ) : (
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-gray-500" />
            </div>
          )}
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{customer.name}</h3>
            <div className="flex items-center space-x-1 text-gray-600">
              <Mail className="w-4 h-4" />
              <span className="text-sm">{customer.email}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            customer.isActive
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {customer.isActive ? 'Active' : 'Inactive'}
          </span>
          
          <button className="text-gray-500 hover:text-gray-700">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-600">Role</p>
          <p className="font-medium text-gray-900 capitalize">{customer.role}</p>
        </div>
        
        <div>
          <p className="text-sm text-gray-600">Member Since</p>
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4 text-gray-500" />
            <p className="font-medium text-gray-900">
              {new Date(customer.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <button
          onClick={() => onUpdateStatus(customer.id, !customer.isActive)}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
            customer.isActive
              ? 'bg-red-50 text-red-600 hover:bg-red-100'
              : 'bg-green-50 text-green-600 hover:bg-green-100'
          }`}
        >
          {customer.isActive ? 'Deactivate' : 'Activate'}
        </button>
        
        <div className="text-sm text-gray-600">
          ID: {customer.id}
        </div>
      </div>
    </div>
  );
}