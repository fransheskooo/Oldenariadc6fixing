import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        phone: '',
        address: '',
    });

    return (
        <>
            <Head title="Register" />

            <div className="min-h-screen flex">
                <div className="casecraft-blue flex w-1/2 flex-col justify-between p-12 text-white">
                    <div>
                        <h1 className="mb-8 text-3xl font-bold">CaseCraft</h1>
                        <div className="mb-12">
                            <h2 className="mb-4 text-4xl font-bold">Create Your Account</h2>
                            <p className="text-lg leading-relaxed text-blue-100">
                                Set up your account to save your details, manage orders, and check out faster.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                        <h3 className="mb-3 text-xl font-semibold">Already shopping?</h3>
                        <p className="mb-4 text-blue-100">You can still browse and add to cart first, then register when you are ready.</p>
                        <Link href="/products" className="inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-50">
                            Browse Products
                        </Link>
                    </div>
                </div>

                <div className="flex w-1/2 items-center justify-center bg-white p-12">
                    <div className="w-full max-w-md">
                        <div className="mb-8">
                            <h2 className="mb-2 text-3xl font-bold text-gray-900">Register</h2>
                            <p className="text-gray-600">Create your account to get started.</p>
                        </div>

                        <form
                            onSubmit={(event) => {
                                event.preventDefault();
                                post('/register', {
                                    onFinish: () => reset('password', 'password_confirmation'),
                                });
                            }}
                            className="space-y-6"
                        >
                            {[
                                ['name', 'Full Name'],
                                ['email', 'Email Address', 'email'],
                                ['phone', 'Phone'],
                                ['address', 'Address'],
                            ].map(([name, label, type = 'text']) => (
                                <div key={name}>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">{label}</label>
                                    <input type={type} value={data[name]} onChange={(event) => setData(name, event.target.value)} className="input-field" placeholder={`Enter your ${label.toLowerCase()}`} />
                                    {errors[name] && <p className="mt-1 text-sm text-red-500">{errors[name]}</p>}
                                </div>
                            ))}

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">Password</label>
                                <input type="password" value={data.password} onChange={(event) => setData('password', event.target.value)} className="input-field" placeholder="Create a password" />
                                {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">Confirm Password</label>
                                <input type="password" value={data.password_confirmation} onChange={(event) => setData('password_confirmation', event.target.value)} className="input-field" placeholder="Confirm your password" />
                                {errors.password_confirmation && <p className="mt-1 text-sm text-red-500">{errors.password_confirmation}</p>}
                            </div>

                            <button type="submit" className="btn-primary w-full" disabled={processing}>
                                {processing ? 'Creating Account...' : 'Create Account'}
                            </button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-gray-600">
                                Already have an account?
                                <Link href="/login" className="ml-1 font-medium text-blue-600 hover:text-blue-700">Sign in</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
