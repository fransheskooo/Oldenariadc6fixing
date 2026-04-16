import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function NotFound() {
    return (
        <>
            <Head title="Page Not Found" />
            <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
                <div className="max-w-md text-center">
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">404</p>
                    <h1 className="mt-4 text-4xl font-bold text-gray-900">Page not found</h1>
                    <p className="mt-4 text-gray-600">The page you requested does not exist or has moved.</p>
                    <div className="mt-8 flex justify-center gap-3">
                        <Link href="/" className="btn-primary">Go Home</Link>
                        <Link href="/products" className="btn-outline">Browse Products</Link>
                    </div>
                </div>
            </div>
        </>
    );
}
