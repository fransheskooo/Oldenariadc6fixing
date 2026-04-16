import React, { useMemo, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeftIcon, CheckCircleIcon, ShoppingCartIcon } from '@heroicons/react/24/outline';

const formatCurrency = (value) =>
    new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value);

export default function Checkout({ cart, authUser }) {
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        first_name: authUser?.name?.split(' ')[0] || '',
        last_name: authUser?.name?.split(' ').slice(1).join(' ') || '',
        email: authUser?.email || '',
        phone: authUser?.phone || '',
        address: authUser?.address || '',
        city: '',
        province: '',
        postal_code: '',
        country: 'Philippines',
        payment_method: 'cod',
        card_number: '',
        card_expiry: '',
        card_cvv: '',
        card_name: '',
        order_notes: '',
        terms_accepted: false,
    });

    const items = cart?.items ?? [];
    const summary = cart?.summary ?? { subtotal: 0, shipping: 0, tax: 0, total: 0 };
    const emptyCart = useMemo(() => items.length === 0, [items.length]);

    const handleInputChange = (event) => {
        const { name, value, type, checked } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: type === 'checkbox' ? checked : value,
        }));

        if (errors[name]) {
            setErrors((previous) => ({ ...previous, [name]: '' }));
        }
    };

    const validateStep = (currentStep) => {
        const nextErrors = {};

        if (currentStep === 1) {
            if (!formData.first_name.trim()) nextErrors.first_name = 'First name is required';
            if (!formData.last_name.trim()) nextErrors.last_name = 'Last name is required';
            if (!formData.email.trim()) nextErrors.email = 'Email is required';
            if (!formData.phone.trim()) nextErrors.phone = 'Phone number is required';
            if (!formData.address.trim()) nextErrors.address = 'Address is required';
            if (!formData.city.trim()) nextErrors.city = 'City is required';
            if (!formData.province.trim()) nextErrors.province = 'Province is required';
            if (!formData.postal_code.trim()) nextErrors.postal_code = 'Postal code is required';
        }

        if (currentStep === 2 && formData.payment_method === 'credit_card') {
            if (!formData.card_number.trim()) nextErrors.card_number = 'Card number is required';
            if (!formData.card_expiry.trim()) nextErrors.card_expiry = 'Expiry date is required';
            if (!formData.card_cvv.trim()) nextErrors.card_cvv = 'CVV is required';
            if (!formData.card_name.trim()) nextErrors.card_name = 'Name on card is required';
        }

        if (currentStep === 3 && !formData.terms_accepted) {
            nextErrors.terms = 'You must accept the terms and conditions';
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const submitOrder = async (event) => {
        event.preventDefault();

        if (!validateStep(step)) {
            return;
        }

        setProcessing(true);

        try {
            const response = await window.axios.post('/api/orders', {
                shipping_address: {
                    first_name: formData.first_name,
                    last_name: formData.last_name,
                    address_line_1: formData.address,
                    city: formData.city,
                    state: formData.province,
                    postal_code: formData.postal_code,
                    country: formData.country,
                    phone: formData.phone,
                    email: formData.email,
                },
                payment_method: formData.payment_method,
                notes: formData.order_notes,
            });

            // Store order data in session for confirmation page
            if (response.data.order) {
                router.visit('/order-confirmation', {
                    method: 'post',
                    data: { order: response.data.order },
                    preserveState: false,
                });
            } else {
                router.visit('/order-confirmation');
            }
        } catch (error) {
            console.error('Order submission error:', error);
            if (error.response?.status === 401) {
                setErrors({ form: 'Please log in to place an order.' });
                // Redirect to login after a delay
                setTimeout(() => {
                    window.location.href = '/login';
                }, 2000);
            } else if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
            } else if (error.response?.status === 400) {
                setErrors({ form: error.response.data.message || 'Invalid order data.' });
            } else {
                setErrors({ form: error.response?.data?.message || 'Unable to place order right now.' });
            }
        } finally {
            setProcessing(false);
        }
    };

    if (emptyCart) {
        return (
            <>
                <Head title="Checkout" />
                <div className="flex min-h-screen items-center justify-center bg-gray-50">
                    <div className="text-center">
                        <ShoppingCartIcon className="mx-auto mb-4 h-24 w-24 text-gray-400" />
                        <h2 className="mb-2 text-2xl font-semibold text-gray-900">Your cart is empty</h2>
                        <Link href="/products" className="btn-primary">Continue Shopping</Link>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <Head title="Checkout" />

            <div className="min-h-screen bg-gray-50">
                <nav className="border-b border-gray-200 bg-white shadow-sm">
                    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                        <Link href="/" className="text-2xl font-bold text-blue-900">CaseCraft</Link>
                        <div className="flex items-center space-x-4">
                            <Link href="/products" className="nav-link">Shop</Link>
                            <Link href="/cart" className="nav-link">Cart</Link>
                        </div>
                    </div>
                </nav>

                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                    <div className="mb-6 flex items-center">
                        <Link href="/cart" className="mr-4">
                            <ArrowLeftIcon className="h-5 w-5 text-gray-600" />
                        </Link>
                        <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
                    </div>

                    <div className="mb-8 flex items-center justify-between">
                        {['Shipping', 'Payment', 'Review'].map((label, index) => {
                            const stepNumber = index + 1;

                            return (
                                <React.Fragment key={label}>
                                    <div className="flex items-center">
                                        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step >= stepNumber ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'}`}>
                                            {step > stepNumber ? <CheckCircleIcon className="h-5 w-5" /> : stepNumber}
                                        </div>
                                        <span className={`ml-2 text-sm font-medium ${step >= stepNumber ? 'text-blue-600' : 'text-gray-500'}`}>{label}</span>
                                    </div>
                                    {stepNumber < 3 && <div className="mx-4 h-1 flex-1 bg-gray-300" />}
                                </React.Fragment>
                            );
                        })}
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        <div className="lg:col-span-2">
                            <form onSubmit={submitOrder}>
                                {step === 1 && (
                                    <div className="rounded-lg bg-white p-6 shadow">
                                        <h2 className="mb-6 text-xl font-semibold text-gray-900">Shipping Information</h2>
                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                            {[
                                                ['first_name', 'First Name *'],
                                                ['last_name', 'Last Name *'],
                                                ['email', 'Email *', 'email'],
                                                ['phone', 'Phone *'],
                                                ['address', 'Address *'],
                                                ['city', 'City *'],
                                                ['province', 'Province *'],
                                                ['postal_code', 'Postal Code *'],
                                            ].map(([name, label, type = 'text']) => (
                                                <div key={name} className={name === 'address' || name === 'email' ? 'md:col-span-2' : ''}>
                                                    <label className="mb-2 block text-sm font-medium text-gray-700">{label}</label>
                                                    <input type={type} name={name} value={formData[name]} onChange={handleInputChange} className={`input-field ${errors[name] ? 'border-red-500' : ''}`} />
                                                    {errors[name] && <p className="mt-1 text-sm text-red-500">{errors[name]}</p>}
                                                </div>
                                            ))}
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700">Country</label>
                                                <input type="text" name="country" value={formData.country} readOnly className="input-field" />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {step === 2 && (
                                    <div className="rounded-lg bg-white p-6 shadow">
                                        <h2 className="mb-6 text-xl font-semibold text-gray-900">Payment Information</h2>
                                        <div className="space-y-4">
                                            {[
                                                ['cod', 'Cash on Delivery (COD)'],
                                                ['gcash', 'GCash'],
                                                ['credit_card', 'Credit Card'],
                                            ].map(([value, label]) => (
                                                <label key={value} className="flex items-center">
                                                    <input type="radio" name="payment_method" value={value} checked={formData.payment_method === value} onChange={handleInputChange} className="mr-2" />
                                                    {label}
                                                </label>
                                            ))}

                                            {formData.payment_method === 'credit_card' && (
                                                <div className="space-y-4">
                                                    {[
                                                        ['card_number', 'Card Number *', 'text', '#### #### #### ####'],
                                                        ['card_expiry', 'Expiry Date *', 'text', 'MM/YY'],
                                                        ['card_cvv', 'CVV *', 'text', '###'],
                                                        ['card_name', 'Name on Card *', 'text'],
                                                    ].map(([name, label, type = 'text', placeholder]) => (
                                                        <div key={name}>
                                                            <label className="mb-2 block text-sm font-medium text-gray-700">{label}</label>
                                                            <input 
                                                                type={type} 
                                                                name={name} 
                                                                value={formData[name]} 
                                                                onChange={handleInputChange} 
                                                                placeholder={placeholder}
                                                                maxLength={name === 'card_number' ? 19 : name === 'card_expiry' ? 5 : name === 'card_cvv' ? 3 : undefined}
                                                                className={`input-field ${errors[name] ? 'border-red-500' : ''}`} 
                                                            />
                                                            {errors[name] && <p className="mt-1 text-sm text-red-500">{errors[name]}</p>}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div className="space-y-6">
                                        <div className="rounded-lg bg-white p-6 shadow">
                                            <h2 className="mb-6 text-xl font-semibold text-gray-900">Review Order</h2>
                                            <div className="mb-6 space-y-4">
                                                {items.map((item) => (
                                                    <div key={item.id} className="flex items-center space-x-4">
                                                        <img src={item.product.image} alt={item.product.name} className="h-16 w-16 rounded-lg object-cover" />
                                                        <div className="flex-1">
                                                            <h3 className="font-medium text-gray-900">{item.product.name}</h3>
                                                            <p className="text-sm text-gray-500">Qty: {item.quantity} × {formatCurrency(item.product.price)}</p>
                                                        </div>
                                                        <p className="font-medium text-gray-900">{formatCurrency(item.subtotal)}</p>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="mb-6 border-t pt-6">
                                                <h3 className="mb-2 font-medium text-gray-900">Shipping Address</h3>
                                                <p className="text-gray-600">
                                                    {formData.first_name} {formData.last_name}<br />
                                                    {formData.address}<br />
                                                    {formData.city}, {formData.province}, {formData.postal_code}<br />
                                                    {formData.country}<br />
                                                    {formData.phone}<br />
                                                    {formData.email}
                                                </p>
                                            </div>

                                            <div className="mb-6 border-t pt-6">
                                                <label className="mb-2 block text-sm font-medium text-gray-700">Order Notes (Optional)</label>
                                                <textarea name="order_notes" value={formData.order_notes} onChange={handleInputChange} rows={3} className="input-field" placeholder="Special instructions for delivery..." />
                                            </div>

                                            <div className="border-t pt-6">
                                                <label className="flex items-start">
                                                    <input type="checkbox" name="terms_accepted" checked={formData.terms_accepted} onChange={handleInputChange} className="mr-2 mt-1" />
                                                    <span className="text-sm text-gray-600">I agree to the terms and conditions and privacy policy.</span>
                                                </label>
                                                {errors.terms && <p className="mt-1 text-sm text-red-500">{errors.terms}</p>}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {errors.form && <p className="mt-4 text-sm text-red-500">{errors.form}</p>}

                                <div className="mt-6 flex justify-between">
                                    {step > 1 && <button type="button" onClick={() => setStep((current) => current - 1)} className="btn-secondary">Previous</button>}
                                    {step < 3 ? (
                                        <button type="button" onClick={() => validateStep(step) && setStep((current) => current + 1)} className="btn-primary ml-auto">
                                            Next
                                        </button>
                                    ) : (
                                        <button type="submit" disabled={processing} className="btn-primary ml-auto">
                                            {processing ? 'Placing Order...' : 'Place Order'}
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="sticky top-6 overflow-hidden rounded-lg bg-white shadow">
                                <div className="border-b border-gray-200 px-6 py-4">
                                    <h2 className="text-lg font-semibold text-gray-900">Order Summary</h2>
                                </div>
                                <div className="space-y-4 px-6 py-4">
                                    <div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span className="font-medium">{formatCurrency(summary.subtotal)}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-600">Shipping</span><span className="font-medium">{formatCurrency(summary.shipping)}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-600">Tax (12%)</span><span className="font-medium">{formatCurrency(summary.tax)}</span></div>
                                    <div className="border-t pt-4">
                                        <div className="flex justify-between">
                                            <span className="text-lg font-semibold text-gray-900">Total</span>
                                            <span className="text-lg font-semibold text-gray-900">{formatCurrency(summary.total)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
