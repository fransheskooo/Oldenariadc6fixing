import React, { useState } from 'react';
import { Head, Link, usePage, router } from '@inertiajs/react';
import { MagnifyingGlassIcon, ShoppingCartIcon, UserIcon } from '@heroicons/react/24/outline';

const formatCurrency = (value) =>
    new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value);

const fallbackProducts = [
    { id: 1, name: 'Clear Case - Crystal Shield', price: 699, image: 'https://placehold.co/600x600/e5e7eb/6b7280?text=CaseCraft', category: 'Clear Cases', description: 'Minimal transparency' },
    { id: 2, name: 'Rugged - Titan Grip', price: 1099, image: 'https://placehold.co/600x600/e5e7eb/6b7280?text=CaseCraft', category: 'Rugged Cases', description: 'Maximum defense' },
    { id: 3, name: 'Designer - Aura Pattern', price: 949, image: 'https://placehold.co/600x600/e5e7eb/6b7280?text=CaseCraft', category: 'Designer Cases', description: 'Bold patterns' },
    { id: 4, name: 'Custom - Print Your Style', price: 1249, image: 'https://placehold.co/600x600/e5e7eb/6b7280?text=CaseCraft', category: 'Custom Cases', description: 'Made for you' },
];

const fallbackCategories = [
    { id: 1, name: 'Clear Cases', description: 'Minimal transparency' },
    { id: 2, name: 'Rugged Cases', description: 'Maximum defense' },
    { id: 3, name: 'Designer Cases', description: 'Bold patterns' },
    { id: 4, name: 'Custom Cases', description: 'Made for you' },
];

export default function Home({ featuredProducts = [], categoryHighlights = [], cartSummary = { total_items: 0 } }) {
    const { auth = {}, flash = {} } = usePage().props;
    const [cartItems, setCartItems] = useState(cartSummary.total_items ?? 0);
    const [status, setStatus] = useState(flash.success || flash.error || '');
    const products = featuredProducts.length ? featuredProducts : fallbackProducts;
    const categories = categoryHighlights.length ? categoryHighlights : fallbackCategories;

    const addToCart = async (productId) => {
        try {
            const response = await window.axios.post('/api/cart', {
                product_id: productId,
                quantity: 1,
            });

            setCartItems(response.data.cart.summary.total_items);
            setStatus('Product added to cart.');
        } catch (error) {
            console.error('Add to cart error:', error);
            if (error.response?.status === 422) {
                setStatus('Product not found or unavailable. Please try a different product.');
            } else if (error.response?.status === 400) {
                setStatus(error.response.data.message || 'Product is out of stock.');
            } else {
                setStatus(error.response?.data?.message || 'Unable to add product to cart right now.');
            }
        }
    };

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <>
            <Head title="Home" />

            <nav className="sticky top-0 z-50 bg-white shadow-sm">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link href="/" className="text-2xl font-bold text-blue-900">
                        CaseCraft
                    </Link>

                    <div className="hidden items-center space-x-8 md:flex">
                        <Link href="/products" className="nav-link">Shop</Link>
                        <Link href="/products?sort_by=created_at" className="nav-link">New Arrivals</Link>
                        <Link href="/products?sort_by=price_desc" className="nav-link">Premium Picks</Link>
                        <Link href="/checkout" className="nav-link">Checkout</Link>
                        <Link href="/track-order" className="nav-link">Track Order</Link>
                        {auth.user && <Link href="/profile" className="nav-link">Profile</Link>}
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="relative hidden sm:block">
                            <input
                                type="text"
                                placeholder="Search products"
                                className="rounded-lg border border-gray-300 py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                onKeyDown={(event) => {
                                    if (event.key === 'Enter' && event.currentTarget.value.trim()) {
                                        window.location.href = `/products?search=${encodeURIComponent(event.currentTarget.value.trim())}`;
                                    }
                                }}
                            />
                            <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                        </div>

                        <Link href="/cart" className="relative">
                            <ShoppingCartIcon className="h-6 w-6 text-gray-600 hover:text-blue-600" />
                            {cartItems > 0 && (
                                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs text-white">
                                    {cartItems}
                                </span>
                            )}
                        </Link>

                        <div className="relative group">
                            <Link href="/profile" className="flex items-center">
                                <UserIcon className="h-6 w-6 text-gray-600 hover:text-blue-600" />
                            </Link>
                            {auth.user && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                                    <div className="py-1">
                                        <Link
                                            href="/profile"
                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                        >
                                            Profile
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        <Link href="/products" className="btn-primary">
                            Shop Now
                        </Link>
                    </div>
                </div>
            </nav>

            <section className="hero-gradient py-20 text-white">
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
                    <div>
                        <h1 className="mb-6 text-5xl font-bold">Protect Your Phone in Style</h1>
                        <p className="mb-8 text-xl text-blue-100">
                            Premium phone cases that combine superior protection with a polished everyday look.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="/products" className="btn-primary bg-white text-blue-900 hover:bg-blue-50">
                                Shop Now
                            </Link>
                            <Link href={cartItems > 0 ? "/checkout" : "/products"} className="btn-outline border-white text-white hover:bg-white hover:text-blue-900">
                                {cartItems > 0 ? "Go to Checkout" : "Start Shopping"}
                            </Link>
                        </div>
                        {status && <p className="mt-4 text-sm text-blue-100">{status}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                            <h3 className="mb-2 text-2xl font-bold">Featured Drop</h3>
                            <p className="mb-4 text-blue-100">Frost Air Case</p>
                            <p className="text-3xl font-bold">₱899</p>
                            <p className="text-sm text-blue-200">Shockproof corners</p>
                            <p className="text-sm text-blue-200">Matte shell</p>
                        </div>

                        <div className="rounded-xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                            <h3 className="mb-2 text-lg font-semibold">Best Seller</h3>
                            <p className="mb-4 text-blue-100">Neo Frost Shield</p>
                            <p className="text-2xl font-bold">₱1,299</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-gray-50 py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="mb-12 text-center text-3xl font-bold">Featured Phone Cases</h2>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                        {products.map((product) => {
                            if (!product || typeof product !== 'object') {
                                return (
                                    <div key={product?.id || Math.random()} className="product-card">
                                        <div className="p-4 text-center text-red-600">
                                            Product unavailable
                                        </div>
                                    </div>
                                );
                            }
                            
                            return (
                            <div key={product.id} className="product-card">
                                <div className="mb-4 aspect-square bg-gray-200">
                                    <img src={product.image || 'https://placehold.co/600x600/e5e7eb/6b7280?text=CaseCraft'} alt={product.name || 'Product'} className="h-full w-full object-cover" />
                                </div>
                                <div className="p-4">
                                    <h3 className="mb-1 text-lg font-semibold">{product.name || 'Unknown Product'}</h3>
                                    <p className="mb-2 text-sm text-gray-600">{product.category || 'Uncategorized'}</p>
                                    <p className="mb-3 text-sm text-gray-500">{product.description}</p>
                                    <p className="mb-3 text-2xl font-bold text-blue-900">{formatCurrency(product.price)}</p>
                                    <div className="space-y-2">
                                        <button type="button" onClick={() => addToCart(product.id)} className="btn-primary w-full">
                                            Add to Cart
                                        </button>
                                        <Link href={`/products/${product.id}`} className="btn-outline flex w-full items-center justify-center">
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="bg-white py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="mb-12 text-center text-3xl font-bold">Category Highlights</h2>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                        {categories.map((category) => (
                            <Link key={category.id} href={`/products?search=${encodeURIComponent(category.name)}`} className="text-center">
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                                    <span className="text-xl font-semibold text-blue-600">{category.name.charAt(0)}</span>
                                </div>
                                <h3 className="mb-2 text-xl font-semibold">{category.name}</h3>
                                <p className="text-gray-600">{category.description}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <footer className="bg-gray-900 py-12 text-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                        <div>
                            <h3 className="mb-4 text-xl font-bold">CaseCraft</h3>
                            <p className="text-gray-400">Premium phone cases that protect your device in style.</p>
                        </div>

                        <div>
                            <h4 className="mb-4 font-semibold">Quick Links</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><Link href="/products" className="hover:text-white">Shop</Link></li>
                                <li><Link href="/cart" className="hover:text-white">Cart</Link></li>
                                <li><Link href="/checkout" className="hover:text-white">Checkout</Link></li>
                                <li><Link href="/profile" className="hover:text-white">Profile</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="mb-4 font-semibold">Categories</h4>
                            <ul className="space-y-2 text-gray-400">
                                {categories.slice(0, 4).map((category) => (
                                    <li key={category.id}>
                                        <Link href={`/products?search=${encodeURIComponent(category.name)}`} className="hover:text-white">
                                            {category.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="mb-4 font-semibold">Customer Service</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><Link href="/track-order" className="hover:text-white">Track Order</Link></li>
                                <li><Link href="/login" className="hover:text-white">Login</Link></li>
                                <li><Link href="/register" className="hover:text-white">Register</Link></li>
                                <li><Link href="/cart" className="hover:text-white">Support Cart</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-8 border-t border-gray-800 pt-8 text-center text-gray-400">
                        <p>&copy; 2026 CaseCraft. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </>
    );
}
