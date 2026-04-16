import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { CheckCircleIcon } from '@heroicons/react/24/outline';

const formatCurrency = (value) =>
    new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value || 0);

export default function OrderConfirmation({ order }) {
    const currentOrder = order || {
        order_number: 'Pending session order',
        status: 'pending',
        items: 0,
        total_paid: 0,
    };

    return (
        <>
            <Head title="Order Confirmation" />

            <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center">
                        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                            <CheckCircleIcon className="h-12 w-12 text-green-600" />
                        </div>

                        <h1 className="mb-4 text-3xl font-bold text-gray-900">Thank You for Your Order</h1>
                        <p className="mb-8 text-gray-600">Your order has been placed successfully and is waiting for processing.</p>

                        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-4 text-lg font-semibold text-gray-900">Order Details</h2>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between border-b py-2">
                                    <span className="text-gray-600">Order Number</span>
                                    <span className="font-medium text-gray-900">{currentOrder.order_number}</span>
                                </div>
                                <div className="flex items-center justify-between border-b py-2">
                                    <span className="text-gray-600">Status</span>
                                    <span className="badge-warning capitalize">{currentOrder.status}</span>
                                </div>
                                <div className="flex items-center justify-between border-b py-2">
                                    <span className="text-gray-600">Items</span>
                                    <span className="font-medium text-gray-900">{currentOrder.items} products</span>
                                </div>
                                <div className="flex items-center justify-between py-2">
                                    <span className="text-gray-600">Total Paid</span>
                                    <span className="font-medium text-gray-900">{formatCurrency(currentOrder.total_paid)}</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3">
                            <Link href="/" className="btn-outline">Back to Home</Link>
                            <Link href="/products" className="btn-outline">Continue Shopping</Link>
                            <Link href={`/orders/track/${currentOrder.order_number}`} className="btn-outline">Track Order</Link>
                        </div>

                        <div className="mt-8 rounded-lg bg-blue-50 p-4 text-left">
                            <h3 className="mb-2 font-medium text-blue-900">What&apos;s Next?</h3>
                            <ul className="space-y-1 text-sm text-blue-800">
                                <li>You will receive an order confirmation update shortly.</li>
                                <li>We will process your order within 1-2 business days.</li>
                                <li>You can return to the tracking page at any time.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
