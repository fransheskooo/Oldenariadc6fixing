import React, { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { MagnifyingGlassIcon, ShoppingCartIcon, HeartIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';

export default function ProductShow({ product }) {
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);
    const [loading, setLoading] = useState(false);
    const [cartItems, setCartItems] = useState(0);

    const mockProduct = {
        id: 1,
        name: 'Frost Air Case',
        category: 'Designer Case',
        model: 'iPhone 15 Pro',
        price: 899,
        rating: 4.9,
        in_stock: true,
        short_description: 'Slim matte phone case with reinforced shockproof corners, anti-yellowing frame, precise camera cutout, and raised bezel protection for screen and lens edges.',
        description: 'Compatible with MagSafe accessories, lightweight enough for daily use, and visually presented with a more realistic layered shell effect to simulate a true product mockup.',
        material: 'TPU + Polycarbonate',
        protection: 'Drop-tested 6ft',
        warranty: '6 months',
        images: [
            '/images/frost-air-case-1.jpg',
            '/images/frost-air-case-2.jpg',
            '/images/frost-air-case-3.jpg',
            '/images/frost-air-case-4.jpg'
        ]
    };

    const currentProduct = product || mockProduct;

    useEffect(() => {
        // Fetch cart summary
        fetch('/api/cart/summary')
            .then(res => res.json())
            .then(data => setCartItems(data.total_items))
            .catch(error => console.error('Error fetching cart:', error));
    }, []);

    const addToCart = () => {
        setLoading(true);
        router.post('/api/cart', {
            product_id: currentProduct.id,
            quantity: quantity
        }, {
            onSuccess: () => {
                setCartItems(prev => prev + quantity);
                setLoading(false);
            },
            onError: (errors) => {
                console.error('Error adding to cart:', errors);
                setLoading(false);
            }
        });
    };

    const renderStars = (rating) => {
        return (
            <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                    <StarIcon
                        key={i}
                        className={`h-5 w-5 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                    />
                ))}
                <span className="ml-2 text-lg font-semibold">{rating}</span>
            </div>
        );
    };

    const updateQuantity = (change) => {
        const newQuantity = quantity + change;
        if (newQuantity >= 1 && newQuantity <= 10) {
            setQuantity(newQuantity);
        }
    };

    return (
        <>
            <Head title={`${currentProduct.name} - CaseCraft`} />
            
            {/* Navigation */}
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
                            <Link href="#" className="nav-link">Cases</Link>
                            <Link href="#" className="nav-link">Accessories</Link>
                            <Link href="#" className="nav-link">Share</Link>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                            <Link href="/cart" className="relative">
                                <ShoppingCartIcon className="h-6 w-6 text-gray-600 hover:text-blue-600" />
                                {cartItems > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                        {cartItems}
                                    </span>
                                )}
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Product Images */}
                    <div>
                        <div className="aspect-square bg-gray-200 mb-4 rounded-lg overflow-hidden">
                            <img 
                                src={currentProduct.images[selectedImage]} 
                                alt={currentProduct.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {currentProduct.images.map((image, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedImage(index)}
                                    className={`aspect-square bg-gray-200 rounded-lg overflow-hidden border-2 transition-colors ${
                                        selectedImage === index ? 'border-blue-600' : 'border-transparent'
                                    }`}
                                >
                                    <img 
                                        src={image} 
                                        alt={`${currentProduct.name} ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Details */}
                    <div>
                        <div className="mb-4">
                            <p className="text-gray-600 mb-2">
                                {currentProduct.category} &bull; {currentProduct.model}
                            </p>
                            <h1 className="text-3xl font-bold text-gray-900 mb-4">
                                {currentProduct.name}
                            </h1>
                            {renderStars(currentProduct.rating)}
                        </div>

                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <p className="text-3xl font-bold text-blue-900">P{currentProduct.price}</p>
                                {currentProduct.in_stock && (
                                    <span className="badge-success mt-2">In Stock</span>
                                )}
                            </div>
                            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                                <HeartIcon className="h-5 w-5 text-gray-600" />
                            </button>
                        </div>

                        <div className="mb-6">
                            <p className="text-gray-700 leading-relaxed">
                                {currentProduct.short_description}
                            </p>
                        </div>

                        <div className="mb-8">
                            <h3 className="text-lg font-semibold mb-3">Description</h3>
                            <p className="text-gray-700 leading-relaxed">
                                {currentProduct.description}
                            </p>
                        </div>

                        {/* Quantity and Add to Cart */}
                        <div className="mb-8">
                            <div className="flex items-center space-x-4 mb-4">
                                <label className="text-sm font-medium text-gray-700">Quantity:</label>
                                <div className="flex items-center border border-gray-300 rounded-lg">
                                    <button
                                        onClick={() => updateQuantity(-1)}
                                        className="p-2 hover:bg-gray-100"
                                        disabled={quantity <= 1}
                                    >
                                        <MinusIcon className="h-4 w-4" />
                                    </button>
                                    <input
                                        type="number"
                                        value={quantity}
                                        onChange={(e) => setQuantity(Math.max(1, Math.min(10, parseInt(e.target.value) || 1)))}
                                        className="w-16 text-center border-0 focus:ring-0"
                                        min="1"
                                        max="10"
                                    />
                                    <button
                                        onClick={() => updateQuantity(1)}
                                        className="p-2 hover:bg-gray-100"
                                        disabled={quantity >= 10}
                                    >
                                        <PlusIcon className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex space-x-4">
                                <button
                                    onClick={addToCart}
                                    disabled={loading}
                                    className="btn-primary flex-1"
                                >
                                    {loading && <span className="loading-spinner mr-2"></span>}
                                    Add to Cart
                                </button>
                                <button className="btn-outline flex-1">
                                    Customize
                                </button>
                            </div>
                        </div>

                        {/* Product Specifications */}
                        <div className="border-t pt-8">
                            <h3 className="text-lg font-semibold mb-4">Product Details</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-gray-600">Material</span>
                                    <span className="font-medium">{currentProduct.material}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-gray-600">Protection</span>
                                    <span className="font-medium">{currentProduct.protection}</span>
                                </div>
                                <div className="flex justify-between py-2">
                                    <span className="text-gray-600">Warranty</span>
                                    <span className="font-medium">{currentProduct.warranty}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
