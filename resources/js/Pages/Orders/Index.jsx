import React from 'react';
import { Head, Link } from '@inertiajs/react';

const formatCurrency = (value) =>
    new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value || 0);

export default function OrdersIndex({ orders = [] }) {
    return (
        <>
            <Head title="My Orders" />
            <div className="min-h-screen bg-gray-50">
                <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
                            <p className="text-gray-600">Review your order history and open any order details.</p>
                        </div>
                        <Link href="/products" className="btn-primary">Continue Shopping</Link>
                    </div>

                    {orders.length === 0 ? (
                        <div className="rounded-lg bg-white p-8 text-center shadow-sm">
                            <p className="text-lg font-medium text-gray-900">No orders yet.</p>
                            <p className="mt-2 text-gray-600">Your future orders will show up here.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <Link key={order.id} href={`/orders/${order.id}`} className="block rounded-lg bg-white p-6 shadow-sm hover:shadow">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-gray-500">{order.order_number}</p>
                                            <h2 className="text-xl font-semibold text-gray-900 capitalize">{order.status}</h2>
                                            <p className="text-sm text-gray-500">{order.created_at}</p>
                                        </div>
                                        <p className="text-lg font-semibold text-blue-900">{formatCurrency(order.total_amount)}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
