import React, { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { 
    CreditCardIcon,
    ShoppingCartIcon,
    ArrowLeftIcon,
    CheckCircleIcon
} from '@heroicons/react/24/outline';

export default function Checkout() {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});
    const [step, setStep] = useState(1);
    
    const [formData, setFormData] = useState({
        // Shipping Information
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        province: '',
        postal_code: '',
        country: 'Philippines',
        
        // Payment Information
        payment_method: 'cod', // cod, gcash, credit_card
        card_number: '',
        card_expiry: '',
        card_cvv: '',
        card_name: '',
        
        // Order Notes
        order_notes: '',
        
        // Terms
        terms_accepted: false
    });

    const mockCartItems = [
        {
            id: 1,
            product: {
                id: 1,
                name: 'Clear Case - Crystal Shield',
                price: 699,
                image: '/images/clear-case.jpg'
            },
            quantity: 2,
            subtotal: 1398
        },
        {
            id: 2,
            product: {
                id: 2,
                name: 'Rugged Case - Titan Grip',
                price: 1099,
                image: '/images/rugged-case.jpg'
            },
            quantity: 1,
            subtotal: 1099
        }
    ];

    useEffect(() => {
        // Fetch cart items
        fetch('/api/cart')
            .then(res => res.json())
            .then(data => {
                setCartItems(data.items || mockCartItems);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching cart:', error);
                setCartItems(mockCartItems);
                setLoading(false);
            });
    }, []);

    const subtotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
    const shipping = subtotal > 0 ? 50 : 0;
    const tax = subtotal * 0.12; // 12% VAT
    const total = subtotal + shipping + tax;

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateStep = (currentStep) => {
        const newErrors = {};
        
        if (currentStep === 1) {
            // Validate shipping information
            if (!formData.first_name.trim()) newErrors.first_name = 'First name is required';
            if (!formData.last_name.trim()) newErrors.last_name = 'Last name is required';
            if (!formData.email.trim()) newErrors.email = 'Email is required';
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
            if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
            if (!formData.address.trim()) newErrors.address = 'Address is required';
            if (!formData.city.trim()) newErrors.city = 'City is required';
            if (!formData.province.trim()) newErrors.province = 'Province is required';
            if (!formData.postal_code.trim()) newErrors.postal_code = 'Postal code is required';
        }
        
        if (currentStep === 2) {
            // Validate payment information
            if (formData.payment_method === 'credit_card') {
                if (!formData.card_number.trim()) newErrors.card_number = 'Card number is required';
                if (!formData.card_expiry.trim()) newErrors.card_expiry = 'Expiry date is required';
                if (!formData.card_cvv.trim()) newErrors.card_cvv = 'CVV is required';
                if (!formData.card_name.trim()) newErrors.card_name = 'Name on card is required';
            }
        }
        
        if (currentStep === 3) {
            // Validate terms
            if (!formData.terms_accepted) newErrors.terms = 'You must accept the terms and conditions';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const nextStep = () => {
        if (validateStep(step)) {
            setStep(prev => prev + 1);
        }
    };

    const prevStep = () => {
        setStep(prev => prev - 1);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!validateStep(step)) return;
        
        setProcessing(true);
        
        // Submit order
        router.post('/api/orders', {
            ...formData,
            cart_items: cartItems,
            subtotal,
            shipping,
            tax,
            total
        }, {
            onSuccess: () => {
                router.visit('/order-confirmation');
            },
            onError: (errors) => {
                setErrors(errors);
                setProcessing(false);
            },
            onFinish: () => {
                setProcessing(false);
            }
        });
    };

    if (loading) {
        return (
            <>
                <Head title="Checkout - CaseCraft" />
                <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                    <div className="loading-spinner h-8 w-8"></div>
                </div>
            </>
        );
    }

    if (cartItems.length === 0) {
        return (
            <>
                <Head title="Checkout - CaseCraft" />
                <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                    <div className="text-center">
                        <ShoppingCartIcon className="h-24 w-24 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
                        <Link href="/products" className="btn-primary">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <Head title="Checkout - CaseCraft" />
            
            <div className="min-h-screen bg-gray-50">
                {/* Navigation */}
                <nav className="bg-white shadow-sm border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex items-center">
                                <Link href="/" className="text-2xl font-bold text-blue-900">
                                    CaseCraft
                                </Link>
                            </div>
                            <div className="flex items-center space-x-4">
                                <Link href="/products" className="nav-link">Shop</Link>
                                <Link href="/cart" className="nav-link">Cart</Link>
                                <Link href="/profile" className="nav-link">Profile</Link>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                    <div className="px-4 py-6 sm:px-0 sm:py-0">
                        {/* Header */}
                        <div className="flex items-center mb-6">
                            <Link href="/cart" className="mr-4">
                                <ArrowLeftIcon className="h-5 w-5 text-gray-600" />
                            </Link>
                            <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
                        </div>

                        {/* Progress Steps */}
                        <div className="mb-8">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                        step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
                                    }`}>
                                        {step > 1 ? <CheckCircleIcon className="h-5 w-5" /> : '1'}
                                    </div>
                                    <span className={`ml-2 text-sm font-medium ${
                                        step >= 1 ? 'text-blue-600' : 'text-gray-500'
                                    }`}>Shipping</span>
                                </div>
                                <div className="flex-1 h-1 bg-gray-300 mx-4"></div>
                                <div className="flex items-center">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                        step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
                                    }`}>
                                        {step > 2 ? <CheckCircleIcon className="h-5 w-5" /> : '2'}
                                    </div>
                                    <span className={`ml-2 text-sm font-medium ${
                                        step >= 2 ? 'text-blue-600' : 'text-gray-500'
                                    }`}>Payment</span>
                                </div>
                                <div className="flex-1 h-1 bg-gray-300 mx-4"></div>
                                <div className="flex items-center">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                        step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
                                    }`}>
                                        3
                                    </div>
                                    <span className={`ml-2 text-sm font-medium ${
                                        step >= 3 ? 'text-blue-600' : 'text-gray-500'
                                    }`}>Review</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Checkout Form */}
                            <div className="lg:col-span-2">
                                <form onSubmit={handleSubmit}>
                                    {/* Step 1: Shipping Information */}
                                    {step === 1 && (
                                        <div className="bg-white rounded-lg shadow p-6">
                                            <h2 className="text-xl font-semibold text-gray-900 mb-6">Shipping Information</h2>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                                                    <input
                                                        type="text"
                                                        name="first_name"
                                                        value={formData.first_name}
                                                        onChange={handleInputChange}
                                                        className={`input-field ${errors.first_name ? 'border-red-500' : ''}`}
                                                    />
                                                    {errors.first_name && <p className="text-red-500 text-sm mt-1">{errors.first_name}</p>}
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                                                    <input
                                                        type="text"
                                                        name="last_name"
                                                        value={formData.last_name}
                                                        onChange={handleInputChange}
                                                        className={`input-field ${errors.last_name ? 'border-red-500' : ''}`}
                                                    />
                                                    {errors.last_name && <p className="text-red-500 text-sm mt-1">{errors.last_name}</p>}
                                                </div>
                                                <div className="md:col-span-2">
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                                                    <input
                                                        type="email"
                                                        name="email"
                                                        value={formData.email}
                                                        onChange={handleInputChange}
                                                        className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                                                    />
                                                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                                                </div>
                                                <div className="md:col-span-2">
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                                                    <input
                                                        type="tel"
                                                        name="phone"
                                                        value={formData.phone}
                                                        onChange={handleInputChange}
                                                        className={`input-field ${errors.phone ? 'border-red-500' : ''}`}
                                                    />
                                                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                                                </div>
                                                <div className="md:col-span-2">
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">Address *</label>
                                                    <input
                                                        type="text"
                                                        name="address"
                                                        value={formData.address}
                                                        onChange={handleInputChange}
                                                        className={`input-field ${errors.address ? 'border-red-500' : ''}`}
                                                    />
                                                    {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                                                    <input
                                                        type="text"
                                                        name="city"
                                                        value={formData.city}
                                                        onChange={handleInputChange}
                                                        className={`input-field ${errors.city ? 'border-red-500' : ''}`}
                                                    />
                                                    {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">Province *</label>
                                                    <input
                                                        type="text"
                                                        name="province"
                                                        value={formData.province}
                                                        onChange={handleInputChange}
                                                        className={`input-field ${errors.province ? 'border-red-500' : ''}`}
                                                    />
                                                    {errors.province && <p className="text-red-500 text-sm mt-1">{errors.province}</p>}
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">Postal Code *</label>
                                                    <input
                                                        type="text"
                                                        name="postal_code"
                                                        value={formData.postal_code}
                                                        onChange={handleInputChange}
                                                        className={`input-field ${errors.postal_code ? 'border-red-500' : ''}`}
                                                    />
                                                    {errors.postal_code && <p className="text-red-500 text-sm mt-1">{errors.postal_code}</p>}
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                                                    <input
                                                        type="text"
                                                        name="country"
                                                        value={formData.country}
                                                        onChange={handleInputChange}
                                                        className="input-field"
                                                        readOnly
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Step 2: Payment Information */}
                                    {step === 2 && (
                                        <div className="bg-white rounded-lg shadow p-6">
                                            <h2 className="text-xl font-semibold text-gray-900 mb-6">Payment Information</h2>
                                            <div className="space-y-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method *</label>
                                                    <div className="space-y-2">
                                                        <label className="flex items-center">
                                                            <input
                                                                type="radio"
                                                                name="payment_method"
                                                                value="cod"
                                                                checked={formData.payment_method === 'cod'}
                                                                onChange={handleInputChange}
                                                                className="mr-2"
                                                            />
                                                            Cash on Delivery (COD)
                                                        </label>
                                                        <label className="flex items-center">
                                                            <input
                                                                type="radio"
                                                                name="payment_method"
                                                                value="gcash"
                                                                checked={formData.payment_method === 'gcash'}
                                                                onChange={handleInputChange}
                                                                className="mr-2"
                                                            />
                                                            GCash
                                                        </label>
                                                        <label className="flex items-center">
                                                            <input
                                                                type="radio"
                                                                name="payment_method"
                                                                value="credit_card"
                                                                checked={formData.payment_method === 'credit_card'}
                                                                onChange={handleInputChange}
                                                                className="mr-2"
                                                            />
                                                            Credit Card
                                                        </label>
                                                    </div>
                                                </div>

                                                {formData.payment_method === 'credit_card' && (
                                                    <div className="space-y-4">
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700 mb-2">Card Number *</label>
                                                            <input
                                                                type="text"
                                                                name="card_number"
                                                                value={formData.card_number}
                                                                onChange={handleInputChange}
                                                                placeholder="1234 5678 9012 3456"
                                                                className={`input-field ${errors.card_number ? 'border-red-500' : ''}`}
                                                            />
                                                            {errors.card_number && <p className="text-red-500 text-sm mt-1">{errors.card_number}</p>}
                                                        </div>
                                                        <div className="grid grid-cols-2 gap-4">
                                                            <div>
                                                                <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date *</label>
                                                                <input
                                                                    type="text"
                                                                    name="card_expiry"
                                                                    value={formData.card_expiry}
                                                                    onChange={handleInputChange}
                                                                    placeholder="MM/YY"
                                                                    className={`input-field ${errors.card_expiry ? 'border-red-500' : ''}`}
                                                                />
                                                                {errors.card_expiry && <p className="text-red-500 text-sm mt-1">{errors.card_expiry}</p>}
                                                            </div>
                                                            <div>
                                                                <label className="block text-sm font-medium text-gray-700 mb-2">CVV *</label>
                                                                <input
                                                                    type="text"
                                                                    name="card_cvv"
                                                                    value={formData.card_cvv}
                                                                    onChange={handleInputChange}
                                                                    placeholder="123"
                                                                    className={`input-field ${errors.card_cvv ? 'border-red-500' : ''}`}
                                                                />
                                                                {errors.card_cvv && <p className="text-red-500 text-sm mt-1">{errors.card_cvv}</p>}
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700 mb-2">Name on Card *</label>
                                                            <input
                                                                type="text"
                                                                name="card_name"
                                                                value={formData.card_name}
                                                                onChange={handleInputChange}
                                                                className={`input-field ${errors.card_name ? 'border-red-500' : ''}`}
                                                            />
                                                            {errors.card_name && <p className="text-red-500 text-sm mt-1">{errors.card_name}</p>}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Step 3: Review Order */}
                                    {step === 3 && (
                                        <div className="space-y-6">
                                            <div className="bg-white rounded-lg shadow p-6">
                                                <h2 className="text-xl font-semibold text-gray-900 mb-6">Review Order</h2>
                                                
                                                {/* Order Items */}
                                                <div className="space-y-4 mb-6">
                                                    {cartItems.map((item) => (
                                                        <div key={item.id} className="flex items-center space-x-4">
                                                            <img 
                                                                src={item.product.image} 
                                                                alt={item.product.name}
                                                                className="h-16 w-16 object-cover rounded-lg"
                                                            />
                                                            <div className="flex-1">
                                                                <h3 className="font-medium text-gray-900">{item.product.name}</h3>
                                                                <p className="text-sm text-gray-500">Qty: {item.quantity} × P{item.product.price}</p>
                                                            </div>
                                                            <p className="font-medium text-gray-900">P{item.subtotal}</p>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Shipping Address */}
                                                <div className="border-t pt-6 mb-6">
                                                    <h3 className="font-medium text-gray-900 mb-2">Shipping Address</h3>
                                                    <p className="text-gray-600">
                                                        {formData.first_name} {formData.last_name}<br />
                                                        {formData.address}<br />
                                                        {formData.city}, {formData.province}, {formData.postal_code}<br />
                                                        {formData.country}<br />
                                                        {formData.phone}<br />
                                                        {formData.email}
                                                    </p>
                                                </div>

                                                {/* Payment Method */}
                                                <div className="border-t pt-6 mb-6">
                                                    <h3 className="font-medium text-gray-900 mb-2">Payment Method</h3>
                                                    <p className="text-gray-600 capitalize">
                                                        {formData.payment_method === 'cod' ? 'Cash on Delivery' : formData.payment_method}
                                                    </p>
                                                </div>

                                                {/* Order Notes */}
                                                <div className="border-t pt-6 mb-6">
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">Order Notes (Optional)</label>
                                                    <textarea
                                                        name="order_notes"
                                                        value={formData.order_notes}
                                                        onChange={handleInputChange}
                                                        rows={3}
                                                        className="input-field"
                                                        placeholder="Special instructions for delivery..."
                                                    />
                                                </div>

                                                {/* Terms and Conditions */}
                                                <div className="border-t pt-6">
                                                    <label className="flex items-start">
                                                        <input
                                                            type="checkbox"
                                                            name="terms_accepted"
                                                            checked={formData.terms_accepted}
                                                            onChange={handleInputChange}
                                                            className="mt-1 mr-2"
                                                        />
                                                        <span className="text-sm text-gray-600">
                                                            I agree to the terms and conditions and privacy policy
                                                        </span>
                                                    </label>
                                                    {errors.terms && <p className="text-red-500 text-sm mt-1">{errors.terms}</p>}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Navigation Buttons */}
                                    <div className="flex justify-between mt-6">
                                        {step > 1 && (
                                            <button
                                                type="button"
                                                onClick={prevStep}
                                                className="btn-secondary"
                                            >
                                                Previous
                                            </button>
                                        )}
                                        {step < 3 ? (
                                            <button
                                                type="button"
                                                onClick={nextStep}
                                                className="btn-primary ml-auto"
                                            >
                                                Next
                                            </button>
                                        ) : (
                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="btn-primary ml-auto"
                                            >
                                                {processing && <span className="loading-spinner mr-2"></span>}
                                                Place Order
                                            </button>
                                        )}
                                    </div>
                                </form>
                            </div>

                            {/* Order Summary */}
                            <div className="lg:col-span-1">
                                <div className="bg-white rounded-lg shadow overflow-hidden sticky top-6">
                                    <div className="px-6 py-4 border-b border-gray-200">
                                        <h2 className="text-lg font-semibold text-gray-900">Order Summary</h2>
                                    </div>
                                    <div className="px-6 py-4 space-y-4">
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Subtotal</span>
                                            <span className="font-medium">P{subtotal}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Shipping</span>
                                            <span className="font-medium">P{shipping}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Tax (12%)</span>
                                            <span className="font-medium">P{tax.toFixed(2)}</span>
                                        </div>
                                        <div className="border-t pt-4">
                                            <div className="flex justify-between">
                                                <span className="text-lg font-semibold text-gray-900">Total</span>
                                                <span className="text-lg font-semibold text-gray-900">P{total.toFixed(2)}</span>
                                            </div>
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
