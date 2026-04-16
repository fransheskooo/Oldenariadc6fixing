import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const formatCurrency = (value) =>
    new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value || 0);

export default function OrdersTrackForm({ error: initialError = '', orderNumber: initialOrderNumber = '' }) {
    const { flash = {} } = usePage().props;
    const [orderNumber, setOrderNumber] = useState(initialOrderNumber);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(initialError || flash.error || '');

    const handleTrack = (e) => {
        e.preventDefault();
        
        if (!orderNumber.trim()) {
            setError('Please enter an order number');
            return;
        }

        setLoading(true);
        setError('');

        router.get(`/orders/track/${orderNumber.trim()}`, {}, {
            onError: (errors) => {
                setError(errors.orderNumber || 'Order not found');
                setLoading(false);
            },
            onFinish: () => {
                setLoading(false);
            }
        });
    };

    return (
        <>
            <Head title="Track Order" />
            <div className="min-h-screen bg-gray-50">
                <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
                    <div className="rounded-lg bg-white p-8 shadow-sm">
                        <h1 className="mb-6 text-3xl font-bold text-gray-900">Track Your Order</h1>
                        
                        <form onSubmit={handleTrack} className="mb-8">
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <input
                                        type="text"
                                        value={orderNumber}
                                        onChange={(e) => setOrderNumber(e.target.value)}
                                        placeholder="Enter your order number (e.g., PCS-2026-000001)"
                                        className="input-field"
                                    />
                                    </div>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn-primary flex items-center gap-2"
                                >
                                    <MagnifyingGlassIcon className="h-4 w-4" />
                                    {loading ? 'Tracking...' : 'Track Order'}
                                </button>
                            </div>
                            {error && (
                                <p className="mt-2 text-sm text-red-600">{error}</p>
                            )}
                        </form>

                        <div className="text-center">
                            <p className="text-gray-600 mb-4">Don't have an order number?</p>
                            <div className="space-x-4">
                                <Link href="/products" className="btn-outline">Shop Now</Link>
                                <Link href="/login" className="btn-outline">View Orders</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
