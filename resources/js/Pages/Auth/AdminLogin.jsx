import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function AdminLogin() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    return (
        <>
            <Head title="Admin Login" />

            <div className="min-h-screen flex">
                <div className="casecraft-blue flex w-1/2 flex-col justify-between p-12 text-white">
                    <div>
                        <h1 className="mb-8 text-3xl font-bold">CaseCraft Admin</h1>
                        <div className="mb-12">
                            <h2 className="mb-4 text-4xl font-bold">Admin Access</h2>
                            <p className="text-lg leading-relaxed text-blue-100">
                                Sign in with an administrator account to manage inventory and orders.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                        <h3 className="mb-3 text-xl font-semibold">Customer area</h3>
                        <p className="mb-4 text-blue-100">If you are shopping for cases, use the regular customer login instead.</p>
                        <Link href="/login" className="inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-50">
                            Customer Login
                        </Link>
                    </div>
                </div>

                <div className="flex w-1/2 items-center justify-center bg-white p-12">
                    <div className="w-full max-w-md">
                        <div className="mb-8">
                            <h2 className="mb-2 text-3xl font-bold text-gray-900">Admin Login</h2>
                            <p className="text-gray-600">Use your admin email and password.</p>
                        </div>

                        <form
                            onSubmit={(event) => {
                                event.preventDefault();
                                post('/admin/login');
                            }}
                            className="space-y-6"
                        >
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">Email Address</label>
                                <input type="email" value={data.email} onChange={(event) => setData('email', event.target.value)} className="input-field" placeholder="Enter your email" autoFocus />
                                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">Password</label>
                                <input type="password" value={data.password} onChange={(event) => setData('password', event.target.value)} className="input-field" placeholder="Enter your password" />
                                {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
                            </div>

                            <label className="flex items-center">
                                <input type="checkbox" checked={data.remember} onChange={(event) => setData('remember', event.target.checked)} className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                                <span className="ml-2 text-sm text-gray-600">Remember me</span>
                            </label>

                            <button type="submit" className="btn-primary w-full" disabled={processing}>
                                {processing ? 'Signing In...' : 'Sign In'}
                            </button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-gray-600">
                                Not an admin?
                                <Link href="/login" className="ml-1 font-medium text-blue-600 hover:text-blue-700">Customer Login</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
