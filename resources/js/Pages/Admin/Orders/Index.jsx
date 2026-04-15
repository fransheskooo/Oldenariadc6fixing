import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { 
    MagnifyingGlassIcon, 
    EyeIcon,
    TruckIcon,
    CheckCircleIcon,
    XCircleIcon
} from '@heroicons/react/24/outline';

export default function AdminOrdersIndex({ orders: initialOrders = [] }) {
    const [orders, setOrders] = useState(initialOrders);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    const mockOrders = [
        {
            id: 'PCS-2026-001284',
            customer: 'John Doe',
            email: 'john.doe@example.com',
            amount: 2417,
            status: 'pending',
            payment_status: 'paid',
            items: 3,
            date: '2024-04-15',
            shipping_address: '123 Main St, Manila, Philippines'
        },
        {
            id: 'PCS-2026-001283',
            customer: 'Jane Smith',
            email: 'jane.smith@example.com',
            amount: 1899,
            status: 'processing',
            payment_status: 'paid',
            items: 2,
            date: '2024-04-15',
            shipping_address: '456 Oak Ave, Quezon City, Philippines'
        },
        {
            id: 'PCS-2026-001282',
            customer: 'Mike Johnson',
            email: 'mike.j@example.com',
            amount: 3247,
            status: 'shipped',
            payment_status: 'paid',
            items: 5,
            date: '2024-04-14',
            shipping_address: '789 Pine St, Makati, Philippines'
        },
        {
            id: 'PCS-2026-001281',
            customer: 'Sarah Wilson',
            email: 'sarah.w@example.com',
            amount: 899,
            status: 'delivered',
            payment_status: 'paid',
            items: 1,
            date: '2024-04-14',
            shipping_address: '321 Elm St, Pasig, Philippines'
        }
    ];

    const allOrders = orders.length > 0 ? orders : mockOrders;

    const filteredOrders = allOrders.filter(order => {
        const matchesSearch = order.id.toLowerCase().includes(search.toLowerCase()) ||
                           order.customer.toLowerCase().includes(search.toLowerCase()) ||
                           order.email.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'all' || order.status === filter;
        return matchesSearch && matchesFilter;
    });

    const updateOrderStatus = (orderId, newStatus) => {
        router.patch(`/admin/orders/${orderId}`, { status: newStatus }, {
            onSuccess: () => {
                setOrders(prev => prev.map(order => 
                    order.id === orderId ? { ...order, status: newStatus } : order
                ));
            }
        });
    };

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
            case 'cancelled':
                return 'text-red-600 bg-red-100';
            default:
                return 'text-gray-600 bg-gray-100';
        }
    };

    const getPaymentStatusColor = (status) => {
        return status === 'paid' ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100';
    };

    return (
        <>
            <Head title="Orders - Admin Dashboard" />
            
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
                                <Link href="/admin/orders" className="nav-link-active">
                                    Orders
                                </Link>
                                <Link href="/admin/dashboard" className="nav-link">
                                    Dashboard
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                    <div className="px-4 py-6 sm:px-0 sm:py-0">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
                            <div className="flex items-center space-x-4">
                                <div className="relative">
                                    <MagnifyingGlassIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search orders..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="input-field pl-10"
                                    />
                                </div>
                                <select
                                    value={filter}
                                    onChange={(e) => setFilter(e.target.value)}
                                    className="input-field"
                                >
                                    <option value="all">All Orders</option>
                                    <option value="pending">Pending</option>
                                    <option value="processing">Processing</option>
                                    <option value="shipped">Shipped</option>
                                    <option value="delivered">Delivered</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>
                        </div>

                        {/* Orders Table */}
                        <div className="bg-white rounded-lg shadow overflow-hidden">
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
                                                Email
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Amount
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Status
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Payment
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Items
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Date
                                            </th>
                                            <th className="relative px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {filteredOrders.map((order, index) => (
                                            <tr key={order.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                    {order.id}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div>
                                                        <div className="text-sm font-medium text-gray-900">{order.customer}</div>
                                                        <div className="text-sm text-gray-500">{order.email}</div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    ₱{order.amount}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(order.status)}`}>
                                                        {order.status.replace('_', ' ').toUpperCase()}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getPaymentStatusColor(order.payment_status)}`}>
                                                        {order.payment_status.toUpperCase()}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    {order.items}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {order.date}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                    <div className="flex items-center space-x-2">
                                                        <Link
                                                            href={`/admin/orders/${order.id}`}
                                                            className="text-blue-600 hover:text-blue-800"
                                                        >
                                                            <EyeIcon className="h-4 w-4" />
                                                        </Link>
                                                        {order.status === 'pending' && (
                                                            <button
                                                                onClick={() => updateOrderStatus(order.id, 'processing')}
                                                                className="text-blue-600 hover:text-blue-800"
                                                                title="Mark as Processing"
                                                            >
                                                                <TruckIcon className="h-4 w-4" />
                                                            </button>
                                                        )}
                                                        {order.status === 'processing' && (
                                                            <button
                                                                onClick={() => updateOrderStatus(order.id, 'shipped')}
                                                                className="text-purple-600 hover:text-purple-800"
                                                                title="Mark as Shipped"
                                                            >
                                                                <TruckIcon className="h-4 w-4" />
                                                            </button>
                                                        )}
                                                        {order.status === 'shipped' && (
                                                            <button
                                                                onClick={() => updateOrderStatus(order.id, 'delivered')}
                                                                className="text-green-600 hover:text-green-800"
                                                                title="Mark as Delivered"
                                                            >
                                                                <CheckCircleIcon className="h-4 w-4" />
                                                            </button>
                                                        )}
                                                        <button
                                                            onClick={() => {
                                                                if (confirm('Are you sure you want to cancel this order?')) {
                                                                    updateOrderStatus(order.id, 'cancelled');
                                                                }
                                                            }}
                                                            className="text-red-600 hover:text-red-800"
                                                            title="Cancel Order"
                                                        >
                                                            <XCircleIcon className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Pagination */}
                        <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200 sm:px-6 lg:px-8">
                            <div className="flex items-center text-sm text-gray-700">
                                Showing <span className="font-medium">1</span> to <span className="font-medium">10</span> of{' '}
                                <span className="font-medium">50</span> results
                            </div>
                            <div className="flex items-center space-x-2">
                                <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">
                                    Previous
                                </button>
                                <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">
                                    1
                                </button>
                                <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">
                                    2
                                </button>
                                <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">
                                    3
                                </button>
                                <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">
                                    Next
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
