import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { CheckCircleIcon } from '@heroicons/react/24/outline';

export default function OrderConfirmation() {
    const mockOrder = {
        order_number: 'PCS-2026-001284',
        status: 'pending',
        items: 3,
        total_paid: 2417
    };

    return (
        <>
            <Head title="Order Confirmation - CaseCraft" />
            
            <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8">
                    <div className="text-center">
                        {/* Success Icon */}
                        <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
                            <CheckCircleIcon className="h-12 w-12 text-green-600" />
                        </div>
                        
                        {/* Success Message */}
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">
                            Thank You for Your Order
                        </h1>
                        <p className="text-gray-600 mb-8">
                            Your phone case order has been successfully placed and is now waiting for processing.
                        </p>
                        
                        {/* Order Details */}
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Details</h2>
                            
                            <div className="space-y-4">
                                <div className="flex justify-between items-center py-2 border-b">
                                    <span className="text-gray-600">Order Number</span>
                                    <span className="font-medium text-gray-900">{mockOrder.order_number}</span>
                                </div>
                                
                                <div className="flex justify-between items-center py-2 border-b">
                                    <span className="text-gray-600">Status</span>
                                    <span className="badge-warning">Pending</span>
                                </div>
                                
                                <div className="flex justify-between items-center py-2 border-b">
                                    <span className="text-gray-600">Items</span>
                                    <span className="font-medium text-gray-900">{mockOrder.items} Products</span>
                                </div>
                                
                                <div className="flex justify-between items-center py-2">
                                    <span className="text-gray-600">Total Paid</span>
                                    <span className="font-medium text-gray-900">P{mockOrder.total_paid}</span>
                                </div>
                            </div>
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="space-y-4">
                            <Link
                                href="/"
                                className="btn-primary w-full"
                            >
                                Back to Home
                            </Link>
                            
                            <div className="text-center">
                                <Link
                                    href={`/orders/track/${mockOrder.order_number}`}
                                    className="text-blue-600 hover:text-blue-700 font-medium"
                                >
                                    Track Your Order
                                </Link>
                            </div>
                        </div>
                        
                        {/* Additional Information */}
                        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                            <h3 className="font-medium text-blue-900 mb-2">What's Next?</h3>
                            <ul className="text-sm text-blue-800 space-y-1">
                                <li>You'll receive an order confirmation email shortly</li>
                                <li>We'll process your order within 1-2 business days</li>
                                <li>You'll receive tracking information once shipped</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
