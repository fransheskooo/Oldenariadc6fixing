import React, { useEffect, useState } from 'react';
import { Link, router } from '@inertiajs/react';

export default function AdminProductForm({ mode, productId = null }) {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(mode === 'edit');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState({});
    const [form, setForm] = useState({
        name: '',
        category_id: '',
        sku: '',
        price: '',
        stock_quantity: '',
        description: '',
        short_description: '',
        material: '',
        protection_level: '',
        warranty_months: '',
        is_active: true,
        is_featured: false,
        requires_shipping: true,
    });

    useEffect(() => {
        const load = async () => {
            try {
                const [categoriesResponse, productResponse] = await Promise.all([
                    window.axios.get('/api/categories'),
                    mode === 'edit' ? window.axios.get(`/api/admin/products/${productId}`) : Promise.resolve(null),
                ]);

                setCategories(categoriesResponse.data);

                if (productResponse) {
                    const product = productResponse.data.product;
                    setForm({
                        name: product.name || '',
                        category_id: product.category_id || '',
                        sku: product.sku || '',
                        price: product.price || '',
                        stock_quantity: product.stock_quantity || '',
                        description: product.description || '',
                        short_description: product.short_description || '',
                        material: product.material || '',
                        protection_level: product.protection_level || '',
                        warranty_months: product.warranty_months || '',
                        is_active: Boolean(product.is_active),
                        is_featured: Boolean(product.is_featured),
                        requires_shipping: Boolean(product.requires_shipping),
                    });
                }
            } catch (error) {
                setMessage('Unable to load product form data.');
            } finally {
                setLoading(false);
            }
        };

        load();
    }, [mode, productId]);

    const submit = async (event) => {
        event.preventDefault();
        setErrors({});

        try {
            if (mode === 'edit') {
                await window.axios.put(`/api/admin/products/${productId}`, form);
                setMessage('Product updated successfully.');
            } else {
                await window.axios.post('/api/admin/products', form);
                router.visit('/admin/products');
                return;
            }
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
            } else {
                setMessage(error.response?.data?.message || 'Unable to save the product.');
            }
        }
    };

    if (loading) {
        return <div className="p-10 text-center">Loading product...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{mode === 'edit' ? 'Edit Product' : 'Create Product'}</h1>
                        <p className="text-gray-600">Manage inventory details without leaving the dashboard.</p>
                    </div>
                    <Link href="/admin/products" className="btn-outline">Back to Products</Link>
                </div>

                <form onSubmit={submit} className="rounded-lg bg-white p-6 shadow-sm">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {[
                            ['name', 'Name'],
                            ['sku', 'SKU'],
                            ['price', 'Price'],
                            ['stock_quantity', 'Stock Quantity'],
                            ['material', 'Material'],
                            ['protection_level', 'Protection Level'],
                            ['warranty_months', 'Warranty Months'],
                        ].map(([field, label]) => (
                            <div key={field}>
                                <label className="mb-2 block text-sm font-medium text-gray-700">{label}</label>
                                <input value={form[field]} onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))} className="input-field" />
                                {errors[field] && <p className="mt-1 text-sm text-red-500">{errors[field]}</p>}
                            </div>
                        ))}

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">Category</label>
                            <select value={form.category_id} onChange={(event) => setForm((current) => ({ ...current, category_id: event.target.value }))} className="input-field">
                                <option value="">Select a category</option>
                                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
                            </select>
                            {errors.category_id && <p className="mt-1 text-sm text-red-500">{errors.category_id}</p>}
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-medium text-gray-700">Short Description</label>
                            <textarea value={form.short_description} onChange={(event) => setForm((current) => ({ ...current, short_description: event.target.value }))} rows={2} className="input-field" />
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-medium text-gray-700">Description</label>
                            <textarea value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} rows={4} className="input-field" />
                        </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-4">
                        {[
                            ['is_active', 'Active'],
                            ['is_featured', 'Featured'],
                            ['requires_shipping', 'Requires Shipping'],
                        ].map(([field, label]) => (
                            <label key={field} className="flex items-center">
                                <input type="checkbox" checked={form[field]} onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.checked }))} className="mr-2" />
                                {label}
                            </label>
                        ))}
                    </div>

                    {message && <p className="mt-4 text-sm text-blue-600">{message}</p>}

                    <div className="mt-6 flex gap-3">
                        <button type="submit" className="btn-primary">{mode === 'edit' ? 'Save Changes' : 'Create Product'}</button>
                        <Link href="/admin/products" className="btn-outline">Cancel</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
