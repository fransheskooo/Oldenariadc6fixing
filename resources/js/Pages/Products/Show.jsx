import React, { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { HeartIcon, MinusIcon, PlusIcon, ShoppingCartIcon } from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';

const formatCurrency = (value) =>
    new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value);

const fallbackProduct = {
    id: 1,
    name: 'Frost Air Case',
    category: 'Designer Case',
    model: 'SKU-001',
    price: 899,
    rating: 4.9,
    in_stock: true,
    short_description: 'Slim matte phone case with reinforced shockproof corners and raised bezel protection.',
    description: 'Compatible with MagSafe accessories and light enough for daily use.',
    material: 'TPU + Polycarbonate',
    protection: 'Drop-tested 6ft',
    warranty: '6 months',
    images: ['https://placehold.co/900x900/e5e7eb/6b7280?text=CaseCraft'],
};

export default function ProductShow({ product, cartSummary = { total_items: 0 } }) {
    const { auth = {} } = usePage().props;
    const currentProduct = product || fallbackProduct;
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);
    const [loading, setLoading] = useState(false);
    const [cartItems, setCartItems] = useState(cartSummary.total_items ?? 0);
    const [message, setMessage] = useState('');

    const addToCart = async () => {
        setLoading(true);

        try {
            const response = await window.axios.post('/api/cart', {
                product_id: currentProduct.id,
                quantity,
            });

            setCartItems(response.data.cart.summary.total_items);
            setMessage('Product added to cart.');
        } catch (error) {
            console.error('Add to cart error:', error);
            if (error.response?.status === 422) {
                setMessage('Product not found or unavailable. Please try a different product.');
            } else if (error.response?.status === 400) {
                setMessage(error.response.data.message || 'Product is out of stock.');
            } else {
                setMessage(error.response?.data?.message || 'Unable to add product to cart right now.');
            }
        } finally {
            setLoading(false);
        }
    };

    const renderStars = (rating) => (
        <div className="flex items-center">
            {[...Array(5)].map((_, index) => (
                <StarIcon
                    key={index}
                    className={`h-5 w-5 ${index < Math.round(rating || 0) ? 'text-yellow-400' : 'text-gray-300'}`}
                />
            ))}
            <span className="ml-2 text-lg font-semibold">{rating || 0}</span>
        </div>
    );

    return (
        <>
            <Head title={currentProduct.name} />

            <nav className="sticky top-0 z-50 bg-white shadow-sm">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link href="/" className="text-2xl font-bold text-blue-900">CaseCraft</Link>

                    <div className="hidden items-center space-x-8 md:flex">
                        <Link href="/products" className="nav-link">Shop</Link>
                        <Link href="/checkout" className="nav-link">Checkout</Link>
                        <Link href="/orders/track/PCS-2026-000001" className="nav-link">Track Order</Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        <Link href="/cart" className="relative">
                            <ShoppingCartIcon className="h-6 w-6 text-gray-600 hover:text-blue-600" />
                            {cartItems > 0 && (
                                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs text-white">
                                    {cartItems}
                                </span>
                            )}
                        </Link>
                                            </div>
                </div>
            </nav>

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
                    <div>
                        <div className="mb-4 aspect-square overflow-hidden rounded-lg bg-gray-200">
                            <img src={currentProduct.images?.[selectedImage] || '/placeholder.jpg'} alt={currentProduct.name || 'Product'} className="h-full w-full object-cover" />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {Array.isArray(currentProduct.images) ? currentProduct.images.map((image, index) => (
                                <button
                                    key={image + index}
                                    type="button"
                                    onClick={() => setSelectedImage(index)}
                                    className={`aspect-square overflow-hidden rounded-lg border-2 ${selectedImage === index ? 'border-blue-600' : 'border-transparent'}`}
                                >
                                    <img src={image} alt={`${currentProduct.name} ${index + 1}`} className="h-full w-full object-cover" />
                                </button>
                            )) : (
                                <div className="text-center text-gray-500">No images available</div>
                            )}
                        </div>
                    </div>

                    <div>
                        <p className="mb-2 text-gray-600">{currentProduct.category} • {currentProduct.model}</p>
                        <h1 className="mb-4 text-3xl font-bold text-gray-900">{currentProduct.name}</h1>
                        {renderStars(currentProduct.rating)}

                        <div className="mb-6 mt-6 flex items-center justify-between">
                            <div>
                                <p className="text-3xl font-bold text-blue-900">{formatCurrency(currentProduct.price)}</p>
                                {currentProduct.in_stock ? <span className="badge-success mt-2">In Stock</span> : <span className="badge-warning mt-2">Unavailable</span>}
                            </div>
                            <button type="button" className="rounded-lg border border-gray-300 p-2 hover:bg-gray-50">
                                <HeartIcon className="h-5 w-5 text-gray-600" />
                            </button>
                        </div>

                        <p className="mb-6 text-gray-700">{currentProduct.short_description}</p>

                        <div className="mb-8">
                            <h3 className="mb-3 text-lg font-semibold">Description</h3>
                            <p className="text-gray-700">{currentProduct.description}</p>
                        </div>

                        <div className="mb-8">
                            <div className="mb-4 flex items-center space-x-4">
                                <label className="text-sm font-medium text-gray-700">Quantity:</label>
                                <div className="flex items-center rounded-lg border border-gray-300">
                                    <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="p-2 hover:bg-gray-100">
                                        <MinusIcon className="h-4 w-4" />
                                    </button>
                                    <input
                                        type="number"
                                        min="1"
                                        value={quantity}
                                        onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
                                        className="w-16 border-0 text-center focus:ring-0"
                                    />
                                    <button type="button" onClick={() => setQuantity((value) => value + 1)} className="p-2 hover:bg-gray-100">
                                        <PlusIcon className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex space-x-4">
                                <button type="button" onClick={addToCart} disabled={loading || !currentProduct.in_stock} className="btn-primary flex-1">
                                    {loading ? 'Adding...' : 'Add to Cart'}
                                </button>
                                <Link href="/checkout" className="btn-outline flex-1">Checkout</Link>
                            </div>
                            {message && <p className="mt-3 text-sm text-blue-600">{message}</p>}
                        </div>

                        <div className="border-t pt-8">
                            <h3 className="mb-4 text-lg font-semibold">Product Details</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between border-b py-2"><span className="text-gray-600">Material</span><span className="font-medium">{currentProduct.material}</span></div>
                                <div className="flex justify-between border-b py-2"><span className="text-gray-600">Protection</span><span className="font-medium">{currentProduct.protection}</span></div>
                                <div className="flex justify-between py-2"><span className="text-gray-600">Warranty</span><span className="font-medium">{currentProduct.warranty}</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
