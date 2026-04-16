import React, { useEffect, useState } from 'react';
import { Head, Link } from '@inertiajs/react';

const formatCurrency = (value) =>
    new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value || 0);

export default function AdminOrdersShow({ orderId }) {
    const [order, setOrder] = useState(null);

    useEffect(() => {
        window.axios.get(`/api/admin/orders/${orderId}`).then((response) => {
            setOrder(response.data.order);
        });
    }, [orderId]);

    if (!order) {
        return <div className="p-10 text-center">Loading order...</div>;
    }

    return (
        <>
            <Head title={order.order_number} />
            <div className="min-h-screen bg-gray-50">
                <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">{order.order_number}</h1>
                            <p className="text-gray-600 capitalize">Status: {order.status}</p>
                        </div>
                        <Link href="/admin/orders" className="btn-outline">Back to Orders</Link>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        <div className="rounded-lg bg-white p-6 shadow-sm lg:col-span-2">
                            <h2 className="mb-4 text-xl font-semibold text-gray-900">Order Items</h2>
                            <div className="space-y-4">
                                {order.items.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between border-b pb-4">
                                        <div>
                                            <p className="font-medium text-gray-900">{item.product_name}</p>
                                            <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                        </div>
                                        <p className="font-semibold text-blue-900">{formatCurrency(item.total)}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-lg bg-white p-6 shadow-sm">
                            <h2 className="mb-4 text-xl font-semibold text-gray-900">Order Summary</h2>
                            <div className="space-y-3">
                                <div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span>{formatCurrency(order.subtotal)}</span></div>
                                <div className="flex justify-between"><span className="text-gray-600">Tax</span><span>{formatCurrency(order.tax_amount)}</span></div>
                                <div className="flex justify-between"><span className="text-gray-600">Shipping</span><span>{formatCurrency(order.shipping_amount)}</span></div>
                                <div className="flex justify-between border-t pt-3 font-semibold"><span>Total</span><span>{formatCurrency(order.total_amount)}</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
