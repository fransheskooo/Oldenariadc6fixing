import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { MagnifyingGlassIcon, ShoppingCartIcon, UserIcon } from '@heroicons/react/24/outline';

export default function Home() {
    const [cartItems, setCartItems] = useState(0);

    const addToCart = (productId) => {
        console.log('Add to cart clicked:', productId);
        setCartItems((prev) => prev + 1);
        alert('Product added to cart UI only. Backend cart API is not connected yet.');
    };

    const featuredProducts = [
        {
            id: 1,
            name: 'Clear Case - Crystal Shield',
            price: 699,
            image: '/images/clear-case.jpg',
            category: 'Clear Cases',
            description: 'Minimal transparency',
        },
        {
            id: 2,
            name: 'Rugged - Titan Grip',
            price: 1099,
            image: '/images/rugged-case.jpg',
            category: 'Rugged Cases',
            description: 'Maximum defense',
        },
        {
            id: 3,
            name: 'Designer - Aura Pattern',
            price: 949,
            image: '/images/designer-case.jpg',
            category: 'Designer Cases',
            description: 'Bold patterns',
        },
        {
            id: 4,
            name: 'Custom - Print Your Style',
            price: 1249,
            image: '/images/custom-case.jpg',
            category: 'Custom Cases',
            description: 'Made for you',
        },
    ];

    const categoryHighlights = [
        {
            name: 'Clear Cases',
            description: 'Minimal transparency',
            icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        },
        {
            name: 'Rugged Cases',
            description: 'Maximum defense',
            icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.084 16.5c-.77.833.192 2.5 1.732 2.5z',
        },
        {
            name: 'Designer Cases',
            description: 'Bold patterns',
            icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
        },
        {
            name: 'Custom Cases',
            description: 'Made for you',
            icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
        },
    ];

    return (
        <>
            <Head title="Home - CaseCraft" />

            <nav className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <Link href="/" className="text-2xl font-bold text-blue-900">
                                CaseCraft
                            </Link>
                        </div>

                        <div className="hidden md:flex items-center space-x-8">
                            <Link href="/products" className="nav-link">Shop</Link>
                            <Link href="#" className="nav-link">Brands</Link>
                            <Link href="#" className="nav-link">New Arrivals</Link>
                            <Link href="#" className="nav-link">Customize</Link>
                            <Link href="#" className="nav-link">Wishlist</Link>
                        </div>

                        <div className="flex items-center space-x-4">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                            </div>

                            <Link href="/cart" className="relative">
                                <ShoppingCartIcon className="h-6 w-6 text-gray-600 hover:text-blue-600" />
                                {cartItems > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                        {cartItems}
                                    </span>
                                )}
                            </Link>

                            <Link href="/profile">
                                <UserIcon className="h-6 w-6 text-gray-600 hover:text-blue-600" />
                            </Link>

                            <Link href="/products" className="btn-primary">
                                Shop Now
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <section className="hero-gradient text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-5xl font-bold mb-6">
                                Protect Your Phone in Style
                            </h1>
                            <p className="text-xl mb-8 text-blue-100">
                                Premium phone cases that combine superior protection with stunning design.
                                Find the perfect case for your lifestyle.
                            </p>
                            <div className="flex space-x-4">
                                <Link href="/products" className="btn-primary bg-white text-blue-900 hover:bg-blue-50">
                                    Shop Now
                                </Link>
                                <Link href="#" className="btn-outline border-white text-white hover:bg-white hover:text-blue-900">
                                    Explore Categories
                                </Link>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                                <h3 className="text-2xl font-bold mb-2">Featured Drop</h3>
                                <p className="text-blue-100 mb-4">Frost Air Case</p>
                                <p className="text-3xl font-bold">P899</p>
                                <p className="text-sm text-blue-200">Shockproof corners</p>
                                <p className="text-sm text-blue-200">Matte shell</p>
                            </div>

                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                                <h3 className="text-lg font-semibold mb-2">Best Seller</h3>
                                <p className="text-blue-100 mb-4">Neo Frost Shield</p>
                                <p className="text-2xl font-bold">P1,299</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">Featured Phone Cases</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredProducts.map((product) => (
                            <div key={product.id} className="product-card">
                                <div className="aspect-square bg-gray-200 mb-4 flex items-center justify-center">
                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="p-4">
                                    <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                                    <p className="text-gray-600 text-sm mb-2">{product.category}</p>
                                    <p className="text-2xl font-bold text-blue-900 mb-3">P{product.price}</p>
                                    <button
                                        type="button"
                                        onClick={() => addToCart(product.id)}
                                        className="btn-primary w-full"
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">Category Highlights</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {categoryHighlights.map((category, index) => (
                            <div key={index} className="text-center">
                                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={category.icon} />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                                <p className="text-gray-600">{category.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <h3 className="text-xl font-bold mb-4">CaseCraft</h3>
                            <p className="text-gray-400">
                                Premium phone cases that protect your device in style.
                            </p>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Quick Links</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><Link href="/products" className="hover:text-white">Shop</Link></li>
                                <li><Link href="#" className="hover:text-white">About Us</Link></li>
                                <li><Link href="#" className="hover:text-white">Contact</Link></li>
                                <li><Link href="#" className="hover:text-white">FAQ</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Categories</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><Link href="#" className="hover:text-white">Clear Cases</Link></li>
                                <li><Link href="#" className="hover:text-white">Rugged Cases</Link></li>
                                <li><Link href="#" className="hover:text-white">Designer Cases</Link></li>
                                <li><Link href="#" className="hover:text-white">Custom Cases</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Customer Service</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><Link href="#" className="hover:text-white">Shipping Info</Link></li>
                                <li><Link href="#" className="hover:text-white">Returns</Link></li>
                                <li><Link href="#" className="hover:text-white">Warranty</Link></li>
                                <li><Link href="#" className="hover:text-white">Support</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                        <p>&copy; 2024 CaseCraft. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </>
    );
}