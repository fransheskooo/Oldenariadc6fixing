import React from 'react';
import { Head } from '@inertiajs/react';
import AdminProductForm from './Form';

export default function AdminProductsCreate() {
    return (
        <>
            <Head title="Create Product" />
            <AdminProductForm mode="create" />
        </>
    );
}
