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

    const submit = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Register - CaseCraft" />
            
            <div className="min-h-screen flex">
                {/* Left Section */}
                <div className="w-1/2 casecraft-blue text-white p-12 flex flex-col justify-between">
                    <div>
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold">CaseCraft</h1>
                        </div>
                        
                        <div className="mb-12">
                            <h2 className="text-4xl font-bold mb-4">Welcome Back to Better Protection</h2>
                            <p className="text-blue-100 text-lg leading-relaxed">
                                Sign in to manage your cart, save your favorite phone cases, and enjoy a faster checkout experience.
                            </p>
                        </div>
                    </div>
                    
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                        <h3 className="text-xl font-semibold mb-3">Create your custom case</h3>
                        <p className="text-blue-100 mb-4">
                            Upload artwork, initials, or a favorite photo and preview it before checkout.
                        </p>
                        <button className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                            Start Designing
                        </button>
                    </div>
                </div>
                
                {/* Right Section */}
                <div className="w-1/2 bg-white flex items-center justify-center p-12">
                    <div className="w-full max-w-md">
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Register</h2>
                            <p className="text-gray-600">Create your account to get started</p>
                        </div>
                        
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="input-field"
                                    placeholder="Enter your full name"
                                />
                                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="input-field"
                                    placeholder="Enter your email"
                                />
                                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                                <input
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="input-field"
                                    placeholder="Create a password"
                                />
                                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                                <input
                                    type="password"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    className="input-field"
                                    placeholder="Confirm your password"
                                />
                                {errors.password_confirmation && <p className="text-red-500 text-sm mt-1">{errors.password_confirmation}</p>}
                            </div>
                            
                            <button
                                type="submit"
                                className="btn-primary w-full"
                                disabled={processing}
                            >
                                {processing && <span className="loading-spinner mr-2"></span>}
                                Create Account
                            </button>
                        </form>
                        
                        <div className="mt-6 text-center">
                            <p className="text-gray-600">
                                Already have an account? 
                                <Link href={route('login')} className="text-blue-600 font-medium hover:text-blue-700 ml-1">
                                    Sign in
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
