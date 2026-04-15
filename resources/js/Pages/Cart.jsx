import React, { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { 
    MinusIcon, 
    PlusIcon, 
    TrashIcon, 
    ShoppingCartIcon,
    ArrowLeftIcon
} from '@heroicons/react/24/outline';

export default function Cart() {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    const mockCartItems = [
        {
            id: 1,
            product: {
                id: 1,
                name: 'Clear Case - Crystal Shield',
                price: 699,
                image: '/images/clear-case.jpg'
            },
            quantity: 2,
            subtotal: 1398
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
    ];

    useEffect(() => {
        // Fetch cart items
        fetch('/api/cart')
            .then(res => res.json())
            .then(data => {
                setCartItems(data.items || mockCartItems);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching cart:', error);
                setCartItems(mockCartItems);
                setLoading(false);
            });
    }, []);

    const updateQuantity = (itemId, newQuantity) => {
        if (newQuantity < 1) return;
        
        setUpdating(true);
        router.patch(`/api/cart/${itemId}`, {
            quantity: newQuantity
        }, {
            onSuccess: () => {
                setCartItems(prev => prev.map(item => 
                    item.id === itemId 
                        ? { ...item, quantity: newQuantity, subtotal: item.product.price * newQuantity }
                        : item
                ));
                setUpdating(false);
            },
            onError: () => {
                setUpdating(false);
            }
        });
    };

    const removeItem = (itemId) => {
        if (confirm('Are you sure you want to remove this item from your cart?')) {
            router.delete(`/api/cart/${itemId}`, {
                onSuccess: () => {
                    setCartItems(prev => prev.filter(item => item.id !== itemId));
                }
            });
        }
    };

    const subtotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
    const shipping = subtotal > 0 ? 50 : 0;
    const tax = subtotal * 0.12; // 12% VAT
    const total = subtotal + shipping + tax;

    if (loading) {
        return (
            <>
                <Head title="Shopping Cart - CaseCraft" />
                <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                    <div className="loading-spinner h-8 w-8"></div>
                </div>
            </>
        );
    }

    return (
        <>
            <Head title="Shopping Cart - CaseCraft" />
            
            <div className="min-h-screen bg-gray-50">
                {/* Navigation */}
                <nav className="bg-white shadow-sm border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex items-center">
                                <Link href="/" className="text-2xl font-bold text-blue-900">
                                    CaseCraft
                                </Link>
                            </div>
                            <div className="flex items-center space-x-4">
                                <Link href="/products" className="nav-link">Shop</Link>
                                <Link href="/cart" className="nav-link-active">Cart</Link>
                                <Link href="/profile" className="nav-link">Profile</Link>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                    <div className="px-4 py-6 sm:px-0 sm:py-0">
                        {/* Header */}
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
                                <Link href="/products" className="btn-primary">
                                    Continue Shopping
                                </Link>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                {/* Cart Items */}
                                <div className="lg:col-span-2">
                                    <div className="bg-white rounded-lg shadow overflow-hidden">
                                        <div className="px-6 py-4 border-b border-gray-200">
                                            <h2 className="text-lg font-semibold text-gray-900">
                                                Cart Items ({cartItems.length})
                                            </h2>
                                        </div>
                                        <div className="divide-y divide-gray-200">
                                            {cartItems.map((item, index) => (
                                                <div key={item.id} className="px-6 py-4">
                                                    <div className="flex items-center space-x-4">
                                                        <div className="flex-shrink-0">
                                                            <img 
                                                                src={item.product.image} 
                                                                alt={item.product.name}
                                                                className="h-20 w-20 object-cover rounded-lg"
                                                            />
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <h3 className="text-lg font-medium text-gray-900 truncate">
                                                                {item.product.name}
                                                            </h3>
                                                            <p className="text-sm text-gray-500">Price: P{item.product.price}</p>
                                                            <div className="flex items-center space-x-2 mt-2">
                                                                <button
                                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                                    disabled={updating}
                                                                    className="p-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
                                                                >
                                                                    <MinusIcon className="h-4 w-4" />
                                                                </button>
                                                                <span className="px-3 py-1 border border-gray-300 rounded text-center min-w-[3rem]">
                                                                    {item.quantity}
                                                                </span>
                                                                <button
                                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                                    disabled={updating}
                                                                    className="p-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
                                                                >
                                                                    <PlusIcon className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        </div>
                                                        <div className="flex flex-col items-end space-y-2">
                                                            <p className="text-lg font-semibold text-gray-900">
                                                                P{item.subtotal}
                                                            </p>
                                                            <button
                                                                onClick={() => removeItem(item.id)}
                                                                className="text-red-600 hover:text-red-800"
                                                            >
                                                                <TrashIcon className="h-4 w-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Order Summary */}
                                <div className="lg:col-span-1">
                                    <div className="bg-white rounded-lg shadow overflow-hidden">
                                        <div className="px-6 py-4 border-b border-gray-200">
                                            <h2 className="text-lg font-semibold text-gray-900">Order Summary</h2>
                                        </div>
                                        <div className="px-6 py-4 space-y-4">
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Subtotal</span>
                                                <span className="font-medium">P{subtotal}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Shipping</span>
                                                <span className="font-medium">P{shipping}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Tax (12%)</span>
                                                <span className="font-medium">P{tax.toFixed(2)}</span>
                                            </div>
                                            <div className="border-t pt-4">
                                                <div className="flex justify-between">
                                                    <span className="text-lg font-semibold text-gray-900">Total</span>
                                                    <span className="text-lg font-semibold text-gray-900">P{total.toFixed(2)}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="px-6 py-4 border-t border-gray-200">
                                            <Link href="/checkout" className="btn-primary w-full">
                                                Proceed to Checkout
                                            </Link>
                                            <Link href="/products" className="btn-outline w-full mt-3">
                                                Continue Shopping
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Promo Code */}
                                    <div className="bg-white rounded-lg shadow overflow-hidden mt-6">
                                        <div className="px-6 py-4 border-b border-gray-200">
                                            <h2 className="text-lg font-semibold text-gray-900">Promo Code</h2>
                                        </div>
                                        <div className="px-6 py-4">
                                            <div className="flex space-x-2">
                                                <input
                                                    type="text"
                                                    placeholder="Enter promo code"
                                                    className="input-field flex-1"
                                                />
                                                <button className="btn-outline px-4 py-2">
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
            </div>
        </>
    );
}
