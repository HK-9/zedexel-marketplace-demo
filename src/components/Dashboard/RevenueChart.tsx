import React from 'react';
import { RevenueData } from '../../types';

interface RevenueChartProps {
  data: RevenueData[];
}

export function RevenueChart({ data }: RevenueChartProps) {
  const maxRevenue = Math.max(...data.map(d => d.revenue));
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Revenue Trend</h3>
        <p className="text-gray-600">Monthly revenue and order volume</p>
      </div>

      <div className="space-y-4">
        {data.map((item, index) => {
          const heightPercentage = (item.revenue / maxRevenue) * 100;
          
          return (
            <div key={item.month} className="flex items-center space-x-4">
              <div className="w-12 text-sm font-medium text-gray-600">
                {item.month}
              </div>
              
              <div className="flex-1">
                <div className="bg-gray-200 rounded-full h-6 relative overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${heightPercentage}%` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                    ${(item.revenue / 1000).toFixed(0)}k
                  </div>
                </div>
              </div>
              
              <div className="w-20 text-sm text-gray-600 text-right">
                {item.orders} orders
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}