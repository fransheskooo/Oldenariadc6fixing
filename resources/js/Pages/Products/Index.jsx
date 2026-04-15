import React, { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { MagnifyingGlassIcon, ShoppingCartIcon, FunnelIcon } from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';

export default function ProductsIndex() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [filters, setFilters] = useState({
        search: '',
        category_id: '',
        sort_by: 'created_at',
        sort_order: 'desc',
        per_page: 12
    });
    const [loading, setLoading] = useState(true);
    const [cartItems, setCartItems] = useState(0);

    const mockProducts = [
        {
            id: 1,
            name: 'Air Matte Case',
            price: 899,
            image: '/images/air-matte-case.jpg',
            category: 'iPhone',
            rating: 4.5,
            in_stock: true
        },
        {
            id: 2,
            name: 'Carbon Shield',
            price: 1299,
            image: '/images/carbon-shield.jpg',
            category: 'Samsung',
            rating: 4.8,
            in_stock: true
        },
        {
            id: 3,
            name: 'Glow Edge',
            price: 749,
            image: '/images/glow-edge.jpg',
            category: 'Xiaomi',
            rating: 4.2,
            in_stock: true
        },
        {
            id: 4,
            name: 'Photo Print Case',
            price: 1249,
            image: '/images/photo-print-case.jpg',
            category: 'Custom',
            rating: 4.7,
            in_stock: true
        },
        {
            id: 5,
            name: 'DropGuard Max',
            price: 1599,
            image: '/images/dropguard-max.jpg',
            category: 'Rugged',
            rating: 4.9,
            in_stock: true
        },
        {
            id: 6,
            name: 'Crystal Flex',
            price: 699,
            image: '/images/crystal-flex.jpg',
            category: 'Clear',
            rating: 4.3,
            in_stock: true
        },
        {
            id: 7,
            name: 'Neo Grid',
            price: 949,
            image: '/images/neo-grid.jpg',
            category: 'Designer',
            rating: 4.6,
            in_stock: true
        },
        {
            id: 8,
            name: 'Mag Ring Case',
            price: 1399,
            image: '/images/mag-ring-case.jpg',
            category: 'MagSafe',
            rating: 4.8,
            in_stock: true
        }
    ];

    const mockCategories = [
        { id: 1, name: 'iPhone', count: 24 },
        { id: 2, name: 'Samsung', count: 18 },
        { id: 3, name: 'Xiaomi', count: 12 },
        { id: 4, name: 'Custom', count: 8 },
        { id: 5, name: 'Rugged', count: 15 },
        { id: 6, name: 'Clear', count: 20 },
        { id: 7, name: 'Designer', count: 10 },
        { id: 8, name: 'MagSafe', count: 6 }
    ];

    useEffect(() => {
        // Simulate API call
        setTimeout(() => {
            setProducts(mockProducts);
            setCategories(mockCategories);
            setLoading(false);
        }, 500);

        // Fetch cart summary
        fetch('/api/cart/summary')
            .then(res => res.json())
            .then(data => setCartItems(data.total_items))
            .catch(error => console.error('Error fetching cart:', error));
    }, []);

    const addToCart = (productId) => {
        router.post('/api/cart', {
            product_id: productId,
            quantity: 1
        }, {
            onSuccess: () => {
                setCartItems(prev => prev + 1);
            },
            onError: (errors) => {
                console.error('Error adding to cart:', errors);
            }
        });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        // Implement search logic
        console.log('Searching for:', filters.search);
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const renderStars = (rating) => {
        return (
            <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                    <StarIcon
                        key={i}
                        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                    />
                ))}
                <span className="ml-1 text-sm text-gray-600">({rating})</span>
            </div>
        );
    };

    return (
        <>
            <Head title="Products - CaseCraft" />
            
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
                            <Link href="/products" className="nav-link-active">Shop</Link>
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
                                    value={filters.search}
                                    onChange={(e) => handleFilterChange('search', e.target.value)}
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
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <div className="w-full lg:w-64">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-lg">Filters</h3>
                                <FunnelIcon className="h-5 w-5 text-gray-400" />
                            </div>
                            
                            {/* Brand Filter */}
                            <div className="mb-6">
                                <h4 className="font-medium mb-3">Brand</h4>
                                <div className="space-y-2">
                                    {categories.map((category) => (
                                        <label key={category.id} className="flex items-center">
                                            <input
                                                type="checkbox"
                                                value={category.id}
                                                checked={filters.category_id === category.id.toString()}
                                                onChange={(e) => handleFilterChange('category_id', e.target.value)}
                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                            />
                                            <span className="ml-2 text-sm text-gray-700">
                                                {category.name} ({category.count})
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                            
                            {/* Sort By */}
                            <div className="mb-6">
                                <h4 className="font-medium mb-3">Sort By</h4>
                                <select
                                    value={filters.sort_by}
                                    onChange={(e) => handleFilterChange('sort_by', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="created_at">Newest First</option>
                                    <option value="price_asc">Price: Low to High</option>
                                    <option value="price_desc">Price: High to Low</option>
                                    <option value="name">Name: A to Z</option>
                                    <option value="rating">Highest Rated</option>
                                </select>
                            </div>
                            
                            {/* Price Range */}
                            <div className="mb-6">
                                <h4 className="font-medium mb-3">Price Range</h4>
                                <div className="space-y-2">
                                    <label className="flex items-center">
                                        <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                                        <span className="ml-2 text-sm text-gray-700">Under P500</span>
                                    </label>
                                    <label className="flex items-center">
                                        <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                                        <span className="ml-2 text-sm text-gray-700">P500 - P1000</span>
                                    </label>
                                    <label className="flex items-center">
                                        <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                                        <span className="ml-2 text-sm text-gray-700">P1000 - P1500</span>
                                    </label>
                                    <label className="flex items-center">
                                        <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                                        <span className="ml-2 text-sm text-gray-700">Over P1500</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        {/* Header */}
                        <div className="mb-6">
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">Product Listing</h1>
                            <p className="text-gray-600">Discover our premium phone cases collection</p>
                        </div>

                        {/* Results Count */}
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-gray-600">
                                Showing {products.length} products
                            </p>
                            <div className="flex items-center space-x-2">
                                <span className="text-sm text-gray-600">View:</span>
                                <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">Grid</button>
                                <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">List</button>
                            </div>
                        </div>

                        {/* Products Grid */}
                        {loading ? (
                            <div className="flex justify-center items-center py-12">
                                <div className="loading-spinner h-8 w-8"></div>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {products.map((product) => (
                                    <div key={product.id} className="product-card">
                                        <div className="aspect-square bg-gray-200 mb-4 flex items-center justify-center">
                                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="p-4">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                                    {product.category}
                                                </span>
                                                {product.in_stock && (
                                                    <span className="badge-success">In Stock</span>
                                                )}
                                            </div>
                                            <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                                            {renderStars(product.rating)}
                                            <p className="text-2xl font-bold text-blue-900 mb-3">P{product.price}</p>
                                            <button
                                                onClick={() => addToCart(product.id)}
                                                className="btn-primary w-full"
                                            >
                                                Add
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        <div className="flex items-center justify-between mt-8">
                            <div className="flex items-center space-x-2">
                                <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50">Previous</button>
                                <button className="px-3 py-2 bg-blue-600 text-white rounded">1</button>
                                <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50">2</button>
                                <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50">3</button>
                                <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50">Next</button>
                            </div>
                            <p className="text-gray-600 text-sm">
                                Page 1 of 3
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
