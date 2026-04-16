import React from 'react';
import { Head, Link, router } from '@inertiajs/react';

export default function Profile({ user }) {
    return (
        <>
            <Head title="Profile" />
            <div className="min-h-screen bg-gray-50">
                <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
                            <p className="text-gray-600">Your account details and recent activity.</p>
                        </div>
                        <button type="button" onClick={() => router.post('/logout')} className="btn-outline">
                            Logout
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        <div className="rounded-lg bg-white p-6 shadow-sm lg:col-span-2">
                            <h2 className="mb-4 text-xl font-semibold text-gray-900">Account Information</h2>
                            <div className="space-y-3">
                                <div><span className="text-sm text-gray-500">Name</span><p className="font-medium text-gray-900">{user.name}</p></div>
                                <div><span className="text-sm text-gray-500">Email</span><p className="font-medium text-gray-900">{user.email}</p></div>
                                <div><span className="text-sm text-gray-500">Phone</span><p className="font-medium text-gray-900">{user.phone || 'Not set'}</p></div>
                                <div><span className="text-sm text-gray-500">Address</span><p className="font-medium text-gray-900">{user.address || 'Not set'}</p></div>
                            </div>
                        </div>

                        <div className="rounded-lg bg-white p-6 shadow-sm">
                            <h2 className="mb-4 text-xl font-semibold text-gray-900">Overview</h2>
                            <div className="space-y-4">
                                <div><span className="text-sm text-gray-500">Role</span><p className="font-medium capitalize text-gray-900">{user.role}</p></div>
                                <div><span className="text-sm text-gray-500">Orders</span><p className="font-medium text-gray-900">{user.orders_count}</p></div>
                                <div><span className="text-sm text-gray-500">Addresses</span><p className="font-medium text-gray-900">{user.addresses_count}</p></div>
                            </div>

                            <div className="mt-6 grid grid-cols-1 gap-3">
                                <Link href="/orders" className="btn-primary">View Orders</Link>
                                <Link href="/products" className="btn-outline">Continue Shopping</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
