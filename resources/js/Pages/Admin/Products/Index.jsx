import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { 
    MagnifyingGlassIcon, 
    PlusIcon,
    PencilIcon,
    TrashIcon,
    EyeIcon
} from '@heroicons/react/24/outline';

export default function AdminProductsIndex({ products: initialProducts = [] }) {
    const [products, setProducts] = useState(initialProducts);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    const mockProducts = [
        {
            id: 1,
            name: 'Clear Case - Crystal Shield',
            sku: 'CC-CS-001',
            price: 699,
            stock: 45,
            category: 'Clear Cases',
            status: 'active',
            created_at: '2024-04-15'
        },
        {
            id: 2,
            name: 'Rugged Case - Titan Grip',
            sku: 'RC-TG-002',
            price: 1099,
            stock: 23,
            category: 'Rugged Cases',
            status: 'active',
            created_at: '2024-04-14'
        },
        {
            id: 3,
            name: 'Designer Case - Aura Pattern',
            sku: 'DC-AP-003',
            price: 949,
            stock: 0,
            category: 'Designer Cases',
            status: 'out_of_stock',
            created_at: '2024-04-13'
        },
        {
            id: 4,
            name: 'Custom Case - Print Your Style',
            sku: 'CU-PY-004',
            price: 1249,
            stock: 12,
            category: 'Custom Cases',
            status: 'active',
            created_at: '2024-04-12'
        }
    ];

    const allProducts = products.length > 0 ? products : mockProducts;

    const filteredProducts = allProducts.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) ||
                           product.sku.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'all' || product.status === filter;
        return matchesSearch && matchesFilter;
    });

    const deleteProduct = (productId) => {
        if (confirm('Are you sure you want to delete this product?')) {
            router.delete(`/admin/products/${productId}`, {
                onSuccess: () => {
                    setProducts(prev => prev.filter(p => p.id !== productId));
                }
            });
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'active':
                return 'text-green-600 bg-green-100';
            case 'inactive':
                return 'text-gray-600 bg-gray-100';
            case 'out_of_stock':
                return 'text-red-600 bg-red-100';
            default:
                return 'text-gray-600 bg-gray-100';
        }
    };

    return (
        <>
            <Head title="Products - Admin Dashboard" />
            
            <div className="min-h-screen bg-gray-50">
                {/* Navigation */}
                <nav className="bg-white shadow-sm border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex items-center">
                                <Link href="/admin/dashboard" className="text-2xl font-bold text-blue-900">
                                    CaseCraft Admin
                                </Link>
                            </div>
                            <div className="flex items-center space-x-4">
                                <Link href="/admin/products" className="nav-link-active">
                                    Products
                                </Link>
                                <Link href="/admin/orders" className="nav-link">
                                    Orders
                                </Link>
                                <Link href="/admin/dashboard" className="nav-link">
                                    Dashboard
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                    <div className="px-4 py-6 sm:px-0 sm:py-0">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h1 className="text-3xl font-bold text-gray-900">Products</h1>
                            <Link
                                href="/admin/products/create"
                                className="btn-primary"
                            >
                                <PlusIcon className="h-4 w-4 mr-2" />
                                Add Product
                            </Link>
                        </div>

                        {/* Search and Filter */}
                        <div className="bg-white rounded-lg shadow p-6 mb-6">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="flex-1">
                                    <div className="relative">
                                        <MagnifyingGlassIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="Search products..."
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            className="input-field pl-10"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <select
                                        value={filter}
                                        onChange={(e) => setFilter(e.target.value)}
                                        className="input-field"
                                    >
                                        <option value="all">All Products</option>
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                        <option value="out_of_stock">Out of Stock</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Products Table */}
                        <div className="bg-white rounded-lg shadow overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Product
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                SKU
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Price
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Stock
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Status
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Created
                                            </th>
                                            <th className="relative px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {filteredProducts.map((product, index) => (
                                            <tr key={product.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="h-10 w-10 bg-gray-200 rounded-lg mr-3 flex items-center justify-center">
                                                            <span className="text-gray-500">IMG</span>
                                                        </div>
                                                        <div>
                                                            <div className="text-sm font-medium text-gray-900">{product.name}</div>
                                                            <div className="text-sm text-gray-500">{product.category}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    {product.sku}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    ₱{product.price}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`text-sm font-medium ${product.stock <= 5 ? 'text-red-600' : 'text-gray-900'}`}>
                                                        {product.stock} units
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(product.status)}`}>
                                                        {product.status.replace('_', ' ').toUpperCase()}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {product.created_at}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                    <div className="flex items-center space-x-2">
                                                        <Link
                                                            href={`/admin/products/${product.id}/edit`}
                                                            className="text-blue-600 hover:text-blue-800"
                                                        >
                                                            <PencilIcon className="h-4 w-4" />
                                                        </Link>
                                                        <Link
                                                            href={`/products/${product.id}`}
                                                            className="text-gray-600 hover:text-gray-800"
                                                        >
                                                            <EyeIcon className="h-4 w-4" />
                                                        </Link>
                                                        <button
                                                            onClick={() => deleteProduct(product.id)}
                                                            className="text-red-600 hover:text-red-800"
                                                        >
                                                            <TrashIcon className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Pagination */}
                        <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200 sm:px-6 lg:px-8">
                            <div className="flex items-center text-sm text-gray-700">
                                Showing <span className="font-medium">1</span> to <span className="font-medium">10</span> of{' '}
                                <span className="font-medium">20</span> results
                            </div>
                            <div className="flex items-center space-x-2">
                                <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">
                                    Previous
                                </button>
                                <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">
                                    1
                                </button>
                                <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">
                                    2
                                </button>
                                <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50">
                                    Next
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
