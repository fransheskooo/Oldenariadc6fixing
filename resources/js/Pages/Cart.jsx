import React, { useState, useEffect } from 'react';
import { Head, Link, usePage, router } from '@inertiajs/react';
import { ArrowLeftIcon, MinusIcon, PlusIcon, ShoppingCartIcon, TrashIcon } from '@heroicons/react/24/outline';

const formatCurrency = (value) =>
    new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value);

export default function Cart({ cart }) {
    const { auth = {} } = usePage().props;
    const [cartState, setCartState] = useState(cart);
    const [updatingId, setUpdatingId] = useState(null);
    const [message, setMessage] = useState('');

    const syncCart = (payload) => {
        setCartState(payload);
    };

    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => setMessage(''), 3000);
            return () => clearTimeout(timer);
        }
    }, [message]);

    const updateQuantity = async (itemId, newQuantity) => {
        if (newQuantity < 1) {
            return;
        }

        setUpdatingId(itemId);

        try {
            const response = await window.axios.put(`/api/cart/${itemId}`, {
                quantity: newQuantity,
            });

            syncCart(response.data.cart);
            setMessage('Quantity updated successfully.');
        } catch (error) {
            console.error('Cart update error:', error);
            if (error.response?.status === 404) {
                setMessage('Item not found in cart.');
            } else if (error.response?.status === 422) {
                setMessage(error.response.data.message || 'Invalid quantity.');
            } else {
                setMessage(error.response?.data?.message || 'Unable to update quantity right now.');
            }
        } finally {
            setUpdatingId(null);
        }
    };

    const removeItem = async (itemId) => {
        if (!confirm('Are you sure you want to remove this item from your cart?')) {
            return;
        }

        setUpdatingId(itemId);

        try {
            const response = await window.axios.delete(`/api/cart/${itemId}`);
            syncCart(response.data.cart);
            setMessage('Item removed from cart.');
        } catch (error) {
            console.error('Cart remove error:', error);
            if (error.response?.status === 404) {
                setMessage('Item not found in cart.');
            } else {
                setMessage(error.response?.data?.message || 'Unable to remove the item right now.');
            }
        } finally {
            setUpdatingId(null);
        }
    };

    const items = Array.isArray(cartState?.items) ? cartState.items : [];
    const summary = cartState?.summary ?? { subtotal: 0, shipping: 0, tax: 0, total: 0 };

    const handleLogout = () => {
        router.post('/logout');
    };

    const clearCart = async () => {
        if (items.length === 0) {
            setMessage('Cart is already empty.');
            return;
        }

        if (!confirm('Are you sure you want to clear your entire cart? This action cannot be undone.')) {
            return;
        }

        try {
            const response = await window.axios.delete('/api/cart/clear');
            syncCart(response.data.cart);
            setMessage('Cart cleared successfully.');
        } catch (error) {
            console.error('Cart clear error:', error);
            setMessage(error.response?.data?.message || 'Unable to clear the cart right now.');
        }
    };

    return (
        <>
            <Head title="Shopping Cart" />

            <div className="min-h-screen bg-gray-50">
                <nav className="border-b border-gray-200 bg-white shadow-sm">
                    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                        <Link href="/" className="text-2xl font-bold text-blue-900">CaseCraft</Link>
                        <div className="flex items-center space-x-6">
                            <Link href="/products" className="font-medium text-gray-700 hover:text-blue-600">Shop</Link>
                            <Link href="/cart" className="font-semibold text-blue-600">Cart</Link>
                            {auth.user ? (
                                <>
                                    <Link href="/profile" className="font-medium text-gray-700 hover:text-blue-600">Profile</Link>
                                    <button
                                        onClick={handleLogout}
                                        className="font-medium text-red-600 hover:text-red-800 transition-colors"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : null}
                        </div>
                    </div>
                </nav>

                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                    <div className="mb-6 flex items-center">
                        <Link href="/products" className="mr-4">
                            <ArrowLeftIcon className="h-5 w-5 text-gray-600" />
                        </Link>
                        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
                    </div>

                    {message && <p className="mb-4 text-sm text-blue-600">{message}</p>}

                    {items.length === 0 ? (
                        <div className="py-12 text-center">
                            <ShoppingCartIcon className="mx-auto mb-4 h-24 w-24 text-gray-400" />
                            <h2 className="mb-2 text-2xl font-semibold text-gray-900">Your cart is empty</h2>
                            <p className="mb-6 text-gray-600">Looks like you have not added any items yet.</p>
                            <Link href="/products" className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
                                Continue Shopping
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                            <div className="lg:col-span-2">
                                <div className="overflow-hidden rounded-lg bg-white shadow">
                                    <div className="border-b border-gray-200 px-6 py-4">
                                        <div className="flex items-center justify-between">
                                            <h2 className="text-lg font-semibold text-gray-900">Cart Items ({items.length})</h2>
                                            <button type="button" onClick={clearCart} className="text-sm font-medium text-red-600 hover:text-red-800">
                                                Clear Cart
                                            </button>
                                        </div>
                                    </div>

                                    <div className="divide-y divide-gray-200">
                                        {items.map((item) => {
                                            if (!item || !item.id || !item.product || typeof item.product !== 'object') {
                                                return (
                                                    <div key={item?.id || Math.random()} className="px-6 py-5">
                                                        <div className="text-red-600">Product information unavailable</div>
                                                    </div>
                                                );
                                            }
                                            
                                            return (
                                            <div key={item.id} className="px-6 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                                                        <img src={item.product.image || '/placeholder.jpg'} alt={item.product.name || 'Product'} className="h-full w-full object-cover" />
                                                    </div>

                                                    <div className="min-w-0 flex-1">
                                                        <Link href={`/products/${item.product.id}`} className="text-xl font-medium text-gray-900 hover:text-blue-700">
                                                            {item.product.name || 'Unknown Product'}
                                                        </Link>
                                                        <p className="mt-1 text-gray-500">Price: {formatCurrency(item.product.price || 0)}</p>

                                                        <div className="mt-4 flex items-center gap-2">
                                                            <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={updatingId === item.id} className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50">
                                                                <MinusIcon className="h-4 w-4" />
                                                            </button>
                                                            <span className="flex h-10 w-14 items-center justify-center rounded-lg border border-gray-300 text-lg">
                                                                {item.quantity}
                                                            </span>
                                                            <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} disabled={updatingId === item.id} className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50">
                                                                <PlusIcon className="h-4 w-4" />
                                                            </button>
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-col items-end gap-4">
                                                        <p className="text-2xl font-semibold text-gray-900">{formatCurrency(item.subtotal)}</p>
                                                        <button type="button" onClick={() => removeItem(item.id)} className="text-red-600 hover:text-red-800">
                                                            <TrashIcon className="h-5 w-5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-1">
                                <div className="overflow-hidden rounded-lg bg-white shadow">
                                    <div className="border-b border-gray-200 px-6 py-4">
                                        <h2 className="text-lg font-semibold text-gray-900">Order Summary</h2>
                                    </div>

                                    <div className="space-y-4 px-6 py-5">
                                        <div className="flex justify-between text-lg"><span className="text-gray-600">Subtotal</span><span className="font-medium">{formatCurrency(summary.subtotal)}</span></div>
                                        <div className="flex justify-between text-lg"><span className="text-gray-600">Shipping</span><span className="font-medium">{formatCurrency(summary.shipping)}</span></div>
                                        <div className="flex justify-between text-lg"><span className="text-gray-600">Tax (12%)</span><span className="font-medium">{formatCurrency(summary.tax)}</span></div>
                                        <div className="border-t pt-4">
                                            <div className="flex justify-between">
                                                <span className="text-2xl font-semibold text-gray-900">Total</span>
                                                <span className="text-2xl font-semibold text-gray-900">{formatCurrency(summary.total)}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-3 border-t border-gray-200 px-6 py-5">
                                        <Link href="/checkout" className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
                                            Proceed to Checkout
                                        </Link>
                                        <Link href="/products" className="inline-flex w-full items-center justify-center rounded-lg border border-blue-600 px-6 py-3 font-semibold text-blue-600 hover:bg-blue-50">
                                            Continue Shopping
                                        </Link>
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
