import React from 'react';
import { Head } from '@inertiajs/react';
import AdminProductForm from './Form';

export default function AdminProductsEdit({ productId }) {
    return (
        <>
            <Head title="Edit Product" />
            <AdminProductForm mode="edit" productId={productId} />
        </>
    );
}
