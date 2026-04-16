import React from 'react';
import { Head, Link } from '@inertiajs/react';

const formatCurrency = (value) =>
    new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value || 0);

export default function OrdersTrack({ order }) {
    return (
        <>
            <Head title={`Track ${order.order_number}`} />
            <div className="min-h-screen bg-gray-50">
                <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
                    <div className="rounded-lg bg-white p-8 shadow-sm">
                        <h1 className="mb-2 text-3xl font-bold text-gray-900">Track Order</h1>
                        <p className="mb-6 text-gray-600">{order.order_number}</p>

                        <div className="space-y-4">
                            <div className="flex justify-between border-b pb-3"><span className="text-gray-600">Status</span><span className="capitalize font-medium">{order.status}</span></div>
                            <div className="flex justify-between border-b pb-3"><span className="text-gray-600">Payment</span><span className="capitalize font-medium">{order.payment_status}</span></div>
                            <div className="flex justify-between border-b pb-3"><span className="text-gray-600">Created</span><span>{order.created_at}</span></div>
                            <div className="flex justify-between"><span className="text-gray-600">Total</span><span className="font-semibold text-blue-900">{formatCurrency(order.total_amount)}</span></div>
                        </div>

                        <div className="mt-8 flex gap-3">
                            <Link href="/" className="btn-outline">Back Home</Link>
                            <Link href="/products" className="btn-primary">Shop Again</Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
