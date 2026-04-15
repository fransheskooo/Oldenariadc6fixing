import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
    ShoppingBagIcon, 
    CurrencyDollarIcon, 
    UserGroupIcon, 
    ChartBarIcon,
    ArchiveBoxIcon,
    TruckIcon
} from '@heroicons/react/24/outline';

export default function AdminDashboard() {
    const stats = [
        {
            name: 'Total Orders',
            value: '1,284',
            change: '+20.1%',
            changeType: 'positive',
            icon: ShoppingBagIcon,
            color: 'bg-blue-500'
        },
        {
            name: 'Total Revenue',
            value: '₱241,743',
            change: '+15.3%',
            changeType: 'positive',
            icon: CurrencyDollarIcon,
            color: 'bg-green-500'
        },
        {
            name: 'Active Users',
            value: '8,549',
            change: '+5.2%',
            changeType: 'positive',
            icon: UserGroupIcon,
            color: 'bg-purple-500'
        },
        {
            name: 'Conversion Rate',
            value: '3.2%',
            change: '-0.8%',
            changeType: 'negative',
            icon: ChartBarIcon,
            color: 'bg-orange-500'
        }
    ];

    const recentOrders = [
        {
            id: 'PCS-2026-001284',
            customer: 'John Doe',
            amount: '₱2,417',
            status: 'pending',
            date: '2024-04-15'
        },
        {
            id: 'PCS-2026-001283',
            customer: 'Jane Smith',
            amount: '₱1,899',
            status: 'processing',
            date: '2024-04-15'
        },
        {
            id: 'PCS-2026-001282',
            customer: 'Mike Johnson',
            amount: '₱3,247',
            status: 'shipped',
            date: '2024-04-14'
        },
        {
            id: 'PCS-2026-001281',
            customer: 'Sarah Wilson',
            amount: '₱899',
            status: 'delivered',
            date: '2024-04-14'
        }
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending':
                return 'text-yellow-600 bg-yellow-100';
            case 'processing':
                return 'text-blue-600 bg-blue-100';
            case 'shipped':
                return 'text-purple-600 bg-purple-100';
            case 'delivered':
                return 'text-green-600 bg-green-100';
            default:
                return 'text-gray-600 bg-gray-100';
        }
    };

    const getChangeColor = (type) => {
        return type === 'positive' ? 'text-green-600' : 'text-red-600';
    };

    return (
        <>
            <Head title="Admin Dashboard - CaseCraft" />
            
            <div className="min-h-screen bg-gray-50">
                {/* Navigation */}
                <nav className="bg-white shadow-sm border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex items-center">
                                <Link href="/admin/dashboard" className="text-2xl font-bold text-blue-900">
                                    CaseCraft Admin
                                </Link>
                            </div>
                            <div className="flex items-center space-x-4">
                                <Link href="/admin/products" className="nav-link">
                                    Products
                                </Link>
                                <Link href="/admin/orders" className="nav-link">
                                    Orders
                                </Link>
                                <Link href="/admin/dashboard" className="nav-link-active">
                                    Dashboard
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                    <div className="px-4 py-6 sm:px-0 sm:py-0">
                        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
                        
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            {stats.map((stat, index) => {
                                const Icon = stat.icon;
                                return (
                                    <div key={index} className="bg-white rounded-lg shadow p-6">
                                        <div className="flex items-center">
                                            <div className={`p-3 rounded-lg ${stat.color}`}>
                                                <Icon className="h-6 w-6 text-white" />
                                            </div>
                                            <div className="ml-4">
                                                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                                                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                            </div>
                                        </div>
                                        <div className="mt-4">
                                            <span className={`text-sm font-medium ${getChangeColor(stat.changeType)}`}>
                                                {stat.change}
                                            </span>
                                            <span className="text-sm text-gray-500 ml-2">from last month</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Charts Section */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                            <div className="bg-white rounded-lg shadow p-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">Revenue Overview</h2>
                                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                                    <div className="text-center">
                                        <ChartBarIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                                        <p className="text-gray-500">Chart placeholder</p>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white rounded-lg shadow p-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">Sales by Category</h2>
                                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                                    <div className="text-center">
                                        <ArchiveBoxIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                                        <p className="text-gray-500">Chart placeholder</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Orders */}
                        <div className="bg-white rounded-lg shadow">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
                                    <Link href="/admin/orders" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                                        View all
                                    </Link>
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Order ID
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Customer
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Amount
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Status
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Date
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {recentOrders.map((order, index) => (
                                            <tr key={index} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                    {order.id}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    {order.customer}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    {order.amount}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(order.status)}`}>
                                                        {order.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {order.date}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
