import React, { useMemo, useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { FunnelIcon, MagnifyingGlassIcon, ShoppingCartIcon, UserIcon } from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';

const formatCurrency = (value) =>
    new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value);

export default function ProductsIndex({ products = [], categories = [], filters = {}, cartSummary = { total_items: 0 } }) {
    const { auth = {} } = usePage().props;
    const [search, setSearch] = useState(filters.search ?? '');
    const [selectedCategory, setSelectedCategory] = useState(filters.category_id ?? '');
    const [sortBy, setSortBy] = useState(filters.sort_by ?? 'created_at');
    const [cartItems, setCartItems] = useState(cartSummary.total_items ?? 0);
    const [message, setMessage] = useState('');

    const filteredProducts = useMemo(() => products, [products]);

    const applyFilters = (nextSearch = search, nextCategory = selectedCategory, nextSort = sortBy) => {
        router.get('/products', {
            search: nextSearch || undefined,
            category_id: nextCategory || undefined,
            sort_by: nextSort,
        }, {
            preserveState: true,
            replace: true,
        });
    };

    const addToCart = async (productId) => {
        try {
            const response = await window.axios.post('/api/cart', {
                product_id: productId,
                quantity: 1,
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
        }
    };

    const renderStars = (rating) => (
        <div className="flex items-center">
            {[...Array(5)].map((_, index) => (
                <StarIcon
                    key={index}
                    className={`h-4 w-4 ${index < Math.round(rating || 0) ? 'text-yellow-400' : 'text-gray-300'}`}
                />
            ))}
            <span className="ml-1 text-sm text-gray-600">({rating || 0})</span>
        </div>
    );

    return (
        <>
            <Head title="Products" />

            <nav className="sticky top-0 z-50 bg-white shadow-sm">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link href="/" className="text-2xl font-bold text-blue-900">CaseCraft</Link>

                    <div className="hidden items-center space-x-8 md:flex">
                        <Link href="/products" className="nav-link-active">Shop</Link>
                        <Link href="/checkout" className="nav-link">Checkout</Link>
                        <Link href="/cart" className="nav-link">Cart</Link>
                        <Link href="/orders/track/PCS-2026-000001" className="nav-link">Track</Link>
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
                <div className="flex flex-col gap-8 lg:flex-row">
                    <div className="w-full lg:w-72">
                        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-lg font-semibold">Filters</h3>
                                <FunnelIcon className="h-5 w-5 text-gray-400" />
                            </div>

                            <form
                                onSubmit={(event) => {
                                    event.preventDefault();
                                    applyFilters();
                                }}
                                className="space-y-6"
                            >
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">Search</label>
                                    <div className="relative">
                                        <MagnifyingGlassIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                        <input
                                            type="text"
                                            value={search}
                                            onChange={(event) => setSearch(event.target.value)}
                                            className="input-field pl-10"
                                            placeholder="Search products"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">Category</label>
                                    <select
                                        value={selectedCategory}
                                        onChange={(event) => {
                                            setSelectedCategory(event.target.value);
                                            applyFilters(search, event.target.value, sortBy);
                                        }}
                                        className="input-field"
                                    >
                                        <option value="">All categories</option>
                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>
                                                {category.name} {category.count ? `(${category.count})` : ''}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">Sort By</label>
                                    <select
                                        value={sortBy}
                                        onChange={(event) => {
                                            setSortBy(event.target.value);
                                            applyFilters(search, selectedCategory, event.target.value);
                                        }}
                                        className="input-field"
                                    >
                                        <option value="created_at">Newest First</option>
                                        <option value="price_asc">Price: Low to High</option>
                                        <option value="price_desc">Price: High to Low</option>
                                        <option value="name">Name: A to Z</option>
                                    </select>
                                </div>

                                <button type="submit" className="btn-primary w-full">Apply Filters</button>
                            </form>
                        </div>
                    </div>

                    <div className="flex-1">
                        <div className="mb-6">
                            <h1 className="mb-2 text-3xl font-bold text-gray-900">Product Listing</h1>
                            <p className="text-gray-600">Discover our premium phone case collection.</p>
                            {message && <p className="mt-3 text-sm text-blue-600">{message}</p>}
                        </div>

                        <div className="mb-6 flex items-center justify-between">
                            <p className="text-gray-600">Showing {filteredProducts.length} products</p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch('');
                                    setSelectedCategory('');
                                    setSortBy('created_at');
                                    router.get('/products');
                                }}
                                className="text-sm font-medium text-blue-600 hover:text-blue-800"
                            >
                                Reset filters
                            </button>
                        </div>

                        {filteredProducts.length === 0 ? (
                            <div className="rounded-lg bg-white p-10 text-center shadow-sm">
                                <p className="text-lg font-medium text-gray-900">No products found.</p>
                                <p className="mt-2 text-gray-600">Try changing your search or category filters.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                                {filteredProducts.map((product) => (
                                    <div key={product.id} className="product-card">
                                        <Link href={`/products/${product.id}`} className="block">
                                            <div className="mb-4 aspect-square bg-gray-200">
                                                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                                            </div>
                                        </Link>
                                        <div className="p-4">
                                            <div className="mb-2 flex items-center justify-between">
                                                <span className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-500">{product.category}</span>
                                                {product.in_stock && <span className="badge-success">In Stock</span>}
                                            </div>
                                            <Link href={`/products/${product.id}`} className="mb-2 block text-lg font-semibold text-gray-900 hover:text-blue-700">
                                                {product.name}
                                            </Link>
                                            {renderStars(product.rating)}
                                            <p className="mb-3 mt-3 text-2xl font-bold text-blue-900">{formatCurrency(product.price)}</p>
                                            <div className="space-y-2">
                                                <button type="button" onClick={() => addToCart(product.id)} className="btn-primary w-full">
                                                    Add to Cart
                                                </button>
                                                <Link href={`/products/${product.id}`} className="btn-outline flex w-full items-center justify-center">
                                                    View Product
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
