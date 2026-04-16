<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use App\Models\User;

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
| Authentication Routes (NO CONTROLLER NEEDED)
|--------------------------------------------------------------------------
*/

Route::middleware('guest')->group(function () {
    Route::get('/login', function () {
        return Inertia::render('Auth/Login');
    })->name('login');

    Route::post('/login', function (Request $request) {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        if (! Auth::attempt($credentials, $request->boolean('remember'))) {
            return back()->withErrors([
                'email' => 'The provided credentials do not match our records.',
            ]);
        }

        $request->session()->regenerate();

        return redirect()->route('home');
    })->name('login.store');

    Route::get('/register', function () {
        return Inertia::render('Auth/Register');
    })->name('register');

    Route::post('/register', function (Request $request) {
        $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        Auth::login($user);

        return redirect()->route('home');
    })->name('register.store');

    Route::get('/admin/login', function () {
        return Inertia::render('Auth/AdminLogin');
    })->name('admin.login');
});

Route::middleware('auth')->group(function () {
    Route::post('/logout', function (Request $request) {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    })->name('logout');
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