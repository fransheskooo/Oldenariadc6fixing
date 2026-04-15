<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\RegisteredUserController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

/*
|--------------------------------------------------------------------------
| Authentication Routes
|--------------------------------------------------------------------------
*/

Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [AuthenticatedSessionController::class, 'store']);

    Route::get('/register', [RegisteredUserController::class, 'create'])->name('register');
    Route::post('/register', [RegisteredUserController::class, 'store']);

    Route::get('/admin/login', function () {
        return Inertia::render('Auth/AdminLogin');
    })->name('admin.login');
});

Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');
});

/*
|--------------------------------------------------------------------------
| Protected Customer Routes
|--------------------------------------------------------------------------
*/

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/products', function () {
        return Inertia::render('Products/Index');
    })->name('products.index');

    Route::get('/products/{product}', function ($product) {
        return Inertia::render('Products/Show', ['product' => $product]);
    })->name('products.show');

    Route::get('/cart', function () {
        return Inertia::render('Cart');
    })->name('cart');

    Route::get('/checkout', function () {
        return Inertia::render('Checkout');
    })->name('checkout');

    Route::get('/order-confirmation', function () {
        return Inertia::render('Order/Confirmation');
    })->name('order.confirmation');

    Route::get('/orders', function () {
        return Inertia::render('Orders/Index');
    })->name('orders.index');

    Route::get('/orders/{order}', function ($order) {
        return Inertia::render('Orders/Show', ['order' => $order]);
    })->name('orders.show');

    Route::get('/profile', function () {
        return Inertia::render('Profile');
    })->name('profile');

    /*
    |--------------------------------------------------------------------------
    | Protected Admin Routes
    |--------------------------------------------------------------------------
    */

    Route::middleware(['admin'])->prefix('admin')->name('admin.')->group(function () {
        Route::get('/dashboard', function () {
            return Inertia::render('Admin/Dashboard');
        })->name('dashboard');

        Route::get('/products', function () {
            return Inertia::render('Admin/Products/Index');
        })->name('products.index');

        Route::get('/products/create', function () {
            return Inertia::render('Admin/Products/Create');
        })->name('products.create');

        Route::get('/products/{product}/edit', function ($product) {
            return Inertia::render('Admin/Products/Edit', ['product' => $product]);
        })->name('products.edit');

        Route::get('/orders', function () {
            return Inertia::render('Admin/Orders/Index');
        })->name('orders.index');

        Route::get('/orders/{order}', function ($order) {
            return Inertia::render('Admin/Orders/Show', ['order' => $order]);
        })->name('orders.show');
    });
});

/*
|--------------------------------------------------------------------------
| Fallback
|--------------------------------------------------------------------------
*/

Route::fallback(function () {
    return Inertia::render('Error/404');
});