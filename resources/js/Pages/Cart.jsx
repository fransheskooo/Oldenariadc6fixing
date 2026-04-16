import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    MinusIcon,
    PlusIcon,
    TrashIcon,
    ShoppingCartIcon,
    ArrowLeftIcon
} from '@heroicons/react/24/outline';

export default function Cart() {
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            product: {
                id: 1,
                name: 'Clear Case - Crystal Shield',
                price: 699,
                image: '/images/clear-case.jpg'
            },
            quantity: 3,
            subtotal: 2097
        },
        {
            id: 2,
            product: {
                id: 2,
                name: 'Rugged Case - Titan Grip',
                price: 1099,
                image: '/images/rugged-case.jpg'
            },
            quantity: 1,
            subtotal: 1099
        },
        {
            id: 3,
            product: {
                id: 3,
                name: 'Designer Case - Aura Pattern',
                price: 949,
                image: '/images/designer-case.jpg'
            },
            quantity: 1,
            subtotal: 949
        }
    ]);

    const [updating, setUpdating] = useState(false);

    const updateQuantity = (itemId, newQuantity) => {
        if (newQuantity < 1) return;

        setUpdating(true);

        setCartItems(prev =>
            prev.map(item =>
                item.id === itemId
                    ? {
                          ...item,
                          quantity: newQuantity,
                          subtotal: item.product.price * newQuantity
                      }
                    : item
            )
        );

        setUpdating(false);
    };

    const removeItem = (itemId) => {
        if (confirm('Are you sure you want to remove this item from your cart?')) {
            setCartItems(prev => prev.filter(item => item.id !== itemId));
        }
    };

    const subtotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
    const shipping = subtotal > 0 ? 50 : 0;
    const tax = subtotal * 0.12;
    const total = subtotal + shipping + tax;

    return (
        <>
            <Head title="Shopping Cart - CaseCraft" />

            <div className="min-h-screen bg-gray-50">
                <nav className="bg-white shadow-sm border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex items-center">
                                <Link href="/" className="text-2xl font-bold text-blue-900">
                                    CaseCraft
                                </Link>
                            </div>
                            <div className="flex items-center space-x-6">
                                <Link href="/products" className="text-gray-700 hover:text-blue-600 font-medium">
                                    Shop
                                </Link>
                                <Link href="/cart" className="text-blue-600 font-semibold">
                                    Cart
                                </Link>
                                <Link href="/profile" className="text-gray-700 hover:text-blue-600 font-medium">
                                    Profile
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>

                <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center mb-6">
                        <Link href="/products" className="mr-4">
                            <ArrowLeftIcon className="h-5 w-5 text-gray-600" />
                        </Link>
                        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
                    </div>

                    {cartItems.length === 0 ? (
                        <div className="text-center py-12">
                            <ShoppingCartIcon className="h-24 w-24 text-gray-400 mx-auto mb-4" />
                            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
                            <p className="text-gray-600 mb-6">Looks like you haven't added any items to your cart yet.</p>
                            <Link
                                href="/products"
                                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold hover:bg-blue-700 transition"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2">
                                <div className="bg-white rounded-lg shadow overflow-hidden">
                                    <div className="px-6 py-4 border-b border-gray-200">
                                        <h2 className="text-lg font-semibold text-gray-900">
                                            Cart Items ({cartItems.length})
                                        </h2>
                                    </div>

                                    <div className="divide-y divide-gray-200">
                                        {cartItems.map((item) => (
                                            <div key={item.id} className="px-6 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                                                        <img
                                                            src={item.product.image}
                                                            alt={item.product.name}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>

                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="text-xl font-medium text-gray-900">
                                                            {item.product.name}
                                                        </h3>
                                                        <p className="text-gray-500 mt-1">
                                                            Price: P{item.product.price}
                                                        </p>

                                                        <div className="flex items-center gap-2 mt-4">
                                                            <button
                                                                type="button"
                                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                                disabled={updating}
                                                                className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 disabled:opacity-50"
                                                            >
                                                                <MinusIcon className="h-4 w-4" />
                                                            </button>

                                                            <span className="w-14 h-10 border border-gray-300 rounded-lg flex items-center justify-center text-lg">
                                                                {item.quantity}
                                                            </span>

                                                            <button
                                                                type="button"
                                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                                disabled={updating}
                                                                className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 disabled:opacity-50"
                                                            >
                                                                <PlusIcon className="h-4 w-4" />
                                                            </button>
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-col items-end gap-4">
                                                        <p className="text-2xl font-semibold text-gray-900">
                                                            P{item.subtotal}
                                                        </p>
                                                        <button
                                                            type="button"
                                                            onClick={() => removeItem(item.id)}
                                                            className="text-red-600 hover:text-red-800"
                                                        >
                                                            <TrashIcon className="h-5 w-5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-1">
                                <div className="bg-white rounded-lg shadow overflow-hidden">
                                    <div className="px-6 py-4 border-b border-gray-200">
                                        <h2 className="text-lg font-semibold text-gray-900">Order Summary</h2>
                                    </div>

                                    <div className="px-6 py-5 space-y-4">
                                        <div className="flex justify-between text-lg">
                                            <span className="text-gray-600">Subtotal</span>
                                            <span className="font-medium">P{subtotal}</span>
                                        </div>

                                        <div className="flex justify-between text-lg">
                                            <span className="text-gray-600">Shipping</span>
                                            <span className="font-medium">P{shipping}</span>
                                        </div>

                                        <div className="flex justify-between text-lg">
                                            <span className="text-gray-600">Tax (12%)</span>
                                            <span className="font-medium">P{tax.toFixed(2)}</span>
                                        </div>

                                        <div className="border-t pt-4">
                                            <div className="flex justify-between">
                                                <span className="text-2xl font-semibold text-gray-900">Total</span>
                                                <span className="text-2xl font-semibold text-gray-900">P{total.toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="px-6 py-5 border-t border-gray-200 space-y-3">
                                        <Link
                                            href="/checkout"
                                            className="w-full inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold hover:bg-blue-700 transition"
                                        >
                                            Proceed to Checkout
                                        </Link>

                                        <Link
                                            href="/products"
                                            className="w-full inline-flex items-center justify-center rounded-lg border border-blue-600 px-6 py-3 text-blue-600 font-semibold hover:bg-blue-50 transition"
                                        >
                                            Continue Shopping
                                        </Link>
                                    </div>
                                </div>

                                <div className="bg-white rounded-lg shadow overflow-hidden mt-6">
                                    <div className="px-6 py-4 border-b border-gray-200">
                                        <h2 className="text-lg font-semibold text-gray-900">Promo Code</h2>
                                    </div>

                                    <div className="px-6 py-5">
                                        <div className="flex gap-3">
                                            <input
                                                type="text"
                                                placeholder="Enter promo code"
                                                className="flex-1 rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                            <button
                                                type="button"
                                                className="inline-flex items-center justify-center rounded-lg border border-blue-600 px-6 py-3 text-blue-600 font-semibold hover:bg-blue-50 transition"
                                            >
                                                Apply
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}