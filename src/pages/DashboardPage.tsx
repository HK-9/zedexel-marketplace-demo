import React, { useState, useEffect } from 'react';
import { DollarSign, ShoppingCart, Package, Users } from 'lucide-react';
import { StatsCard } from '../components/Dashboard/StatsCard';
import { RevenueChart } from '../components/Dashboard/RevenueChart';
import { CategoryChart } from '../components/Dashboard/CategoryChart';
import { RecentActivity } from '../components/Dashboard/RecentActivity';
import { apiService } from '../services/api';
import { DashboardStats, RevenueData, CategoryData } from '../types';

export function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [revenueData, setRevenueData] = useState<RevenueData[]>([]);
  const [categoryData, setCategoryData] = useState<CategoryData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [statsData, revenueDataResult, categoryDataResult] = await Promise.all([
          apiService.getDashboardStats(),
          apiService.getRevenueData(),
          apiService.getCategoryData(),
        ]);

        setStats(statsData);
        setRevenueData(revenueDataResult);
        setCategoryData(categoryDataResult);
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's an overview of your marketplace.</p>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Revenue"
            value={`$${stats.totalRevenue.toLocaleString()}`}
            change={stats.revenueChange}
            icon={DollarSign}
            color="blue"
          />
          <StatsCard
            title="Total Orders"
            value={stats.totalOrders.toLocaleString()}
            change={stats.ordersChange}
            icon={ShoppingCart}
            color="green"
          />
          <StatsCard
            title="Total Products"
            value={stats.totalProducts.toString()}
            change={stats.productsChange}
            icon={Package}
            color="purple"
          />
          <StatsCard
            title="Total Customers"
            value={stats.totalCustomers.toString()}
            change={stats.customersChange}
            icon={Users}
            color="orange"
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart data={revenueData} />
        <CategoryChart data={categoryData} />
      </div>

      <RecentActivity />
    </div>
  );
}