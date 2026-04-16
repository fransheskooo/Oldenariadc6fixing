<?php

use App\Http\Controllers\StorefrontController;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use Illuminate\Validation\Rules;
use Inertia\Inertia;

Route::get('/', [StorefrontController::class, 'home'])->name('home');

Route::middleware('guest')->group(function () {
    Route::get('/login', fn () => Inertia::render('Auth/Login'))->name('login');

    Route::post('/login', function (Request $request) {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        if (!Auth::attempt($credentials, $request->boolean('remember'))) {
            return back()->withErrors([
                'email' => 'The provided credentials do not match our records.',
            ]);
        }

        $request->session()->regenerate();

        return redirect()->intended(route('home'));
    })->name('login.store');

    Route::get('/register', fn () => Inertia::render('Auth/Register'))->name('register');

    Route::post('/register', function (Request $request) {
        $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'phone' => ['nullable', 'string', 'max:20'],
            'address' => ['nullable', 'string', 'max:500'],
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'phone' => $request->phone,
            'address' => $request->address,
            'role' => 'customer',
        ]);

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('home');
    })->name('register.store');

    Route::get('/admin/login', fn () => Inertia::render('Auth/AdminLogin'))->name('admin.login');

    Route::post('/admin/login', function (Request $request) {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        if (!Auth::attempt($credentials, $request->boolean('remember'))) {
            return back()->withErrors([
                'email' => 'The provided credentials do not match our records.',
            ]);
        }

        $request->session()->regenerate();

        if (!Auth::user()->isAdmin()) {
            Auth::logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return back()->withErrors([
                'email' => 'This account does not have admin access.',
            ]);
        }

        return redirect()->route('admin.dashboard');
    })->name('admin.login.store');
});

Route::post('/logout', function (Request $request) {
    Auth::logout();

    $request->session()->invalidate();
    $request->session()->regenerateToken();

    return redirect()->route('login');
})->middleware('auth')->name('logout');

Route::get('/products', [StorefrontController::class, 'productsIndex'])->name('products.index');
Route::get('/products/{product}', [StorefrontController::class, 'productShow'])->name('products.show');
Route::get('/cart', [StorefrontController::class, 'cart'])->name('cart');
Route::get('/checkout', [StorefrontController::class, 'checkout'])->name('checkout');
Route::get('/order-confirmation', [StorefrontController::class, 'orderConfirmation'])->name('order.confirmation');
Route::post('/order-confirmation', [StorefrontController::class, 'orderConfirmation'])->name('order.confirmation.post');
Route::get('/track-order', fn () => Inertia::render('Orders/TrackForm'))->name('orders.track');
Route::get('/orders/track/{orderNumber}', [StorefrontController::class, 'ordersTrack'])->name('orders.track.show');

Route::middleware('auth')->group(function () {
    Route::get('/orders', [StorefrontController::class, 'ordersIndex'])->name('orders.index');
    Route::get('/orders/{order}', [StorefrontController::class, 'ordersShow'])->name('orders.show');
    Route::get('/profile', [StorefrontController::class, 'profile'])->name('profile');

    Route::middleware('admin')->prefix('admin')->name('admin.')->group(function () {
        Route::get('/dashboard', fn () => Inertia::render('Admin/Dashboard'))->name('dashboard');
        Route::get('/products', fn () => Inertia::render('Admin/Products/Index'))->name('products.index');
        Route::get('/products/create', fn () => Inertia::render('Admin/Products/Create'))->name('products.create');
        Route::get('/products/{product}/edit', fn ($product) => Inertia::render('Admin/Products/Edit', ['productId' => (int) $product]))->name('products.edit');
        Route::get('/orders', fn () => Inertia::render('Admin/Orders/Index'))->name('orders.index');
        Route::get('/orders/{order}', fn ($order) => Inertia::render('Admin/Orders/Show', ['orderId' => (int) $order]))->name('orders.show');
    });
});

Route::fallback(fn () => Inertia::render('Error/404'));
