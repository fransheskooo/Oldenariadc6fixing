<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class StorefrontController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('Home', [
            'featuredProducts' => $this->productCards(Product::query()->active()->inStock()->featured()->with(['category', 'images'])->take(8)->get()),
            'categoryHighlights' => $this->categoryCards(Category::query()->where('is_active', true)->withCount('activeProducts')->orderBy('name')->take(4)->get()),
            'cartSummary' => $this->cartSummary(),
        ]);
    }

    public function productsIndex(Request $request): Response
    {
        return Inertia::render('Products/Index', [
            'products' => $this->productCards(
                Product::query()
                    ->active()
                    ->inStock()
                    ->with(['category', 'images', 'approvedReviews'])
                    ->when($request->string('search')->toString(), function ($query, $search) {
                        $query->where(function ($inner) use ($search) {
                            $inner->where('name', 'like', "%{$search}%")
                                ->orWhere('description', 'like', "%{$search}%")
                                ->orWhere('sku', 'like', "%{$search}%");
                        });
                    })
                    ->when($request->filled('category_id'), fn ($query) => $query->where('category_id', $request->integer('category_id')))
                    ->orderBy(...$this->sortValues($request->input('sort_by'), $request->input('sort_order')))
                    ->get()
            ),
            'categories' => $this->categoryCards(Category::query()->where('is_active', true)->withCount('activeProducts')->orderBy('name')->get()),
            'filters' => [
                'search' => $request->input('search', ''),
                'category_id' => $request->input('category_id', ''),
                'sort_by' => $request->input('sort_by', 'created_at'),
                'sort_order' => $request->input('sort_order', 'desc'),
            ],
            'cartSummary' => $this->cartSummary(),
        ]);
    }

    public function productShow(Product $product): Response
    {
        $product->load(['category', 'images', 'approvedReviews']);

        return Inertia::render('Products/Show', [
            'product' => $this->productDetails($product),
            'cartSummary' => $this->cartSummary(),
        ]);
    }

    public function cart(): Response
    {
        return Inertia::render('Cart', [
            'cart' => $this->serializeCart($this->currentCart()->load('items.product.images', 'items.product.category', 'items.productVariant')),
        ]);
    }

    public function checkout(): Response
    {
        return Inertia::render('Checkout', [
            'cart' => $this->serializeCart($this->currentCart()->load('items.product.images', 'items.product.category', 'items.productVariant')),
            'authUser' => Auth::user() ? [
                'name' => Auth::user()->name,
                'email' => Auth::user()->email,
                'phone' => Auth::user()->phone,
                'address' => Auth::user()->address,
            ] : null,
        ]);
    }

    public function orderConfirmation(): Response
    {
        return Inertia::render('Order/Confirmation', [
            'order' => session('latestOrder'),
        ]);
    }

    public function ordersIndex(): Response
    {
        $orders = Auth::user()
            ->orders()
            ->with('items.product')
            ->latest()
            ->get()
            ->map(fn (Order $order) => $this->serializeOrder($order))
            ->values();

        return Inertia::render('Orders/Index', [
            'orders' => $orders,
        ]);
    }

    public function ordersShow(Order $order): Response
    {
        abort_unless($order->user_id === Auth::id(), 403);

        $order->load('items.product');

        return Inertia::render('Orders/Show', [
            'order' => $this->serializeOrder($order),
        ]);
    }

    public function ordersTrack(string $orderNumber): Response
    {
        $order = Order::where('order_number', $orderNumber)->with('items.product')->first();

        if (!$order) {
            return Inertia::render('Orders/TrackForm', [
                'error' => 'Order not found. Please check your order number and try again.',
                'orderNumber' => $orderNumber,
            ]);
        }

        return Inertia::render('Orders/Track', [
            'order' => $this->serializeOrder($order),
        ]);
    }

    public function profile(): Response
    {
        $user = Auth::user()->load(['addresses', 'orders']);

        return Inertia::render('Profile', [
            'user' => [
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
                'address' => $user->address,
                'role' => $user->role,
                'orders_count' => $user->orders->count(),
                'addresses_count' => $user->addresses->count(),
            ],
        ]);
    }

    private function currentCart(): Cart
    {
        if (Auth::check()) {
            return Auth::user()->activeCart();
        }

        return Cart::firstOrCreate([
            'session_id' => session()->getId(),
        ]);
    }

    private function serializeCart(Cart $cart): array
    {
        $items = $cart->items->map(function ($item) {
            return [
                'id' => $item->id,
                'quantity' => $item->quantity,
                'subtotal' => (float) $item->subtotal,
                'formatted_subtotal' => $item->formatted_subtotal,
                'product' => [
                    'id' => $item->product?->id,
                    'name' => $item->product_name,
                    'price' => (float) $item->price,
                    'formatted_price' => $item->formatted_price,
                    'image' => $item->product?->images->first()?->image_path
                        ? asset('storage/'.$item->product->images->first()->image_path)
                        : 'https://placehold.co/600x600/e5e7eb/6b7280?text=CaseCraft',
                    'category' => $item->product?->category?->name,
                ],
            ];
        })->values();

        $subtotal = (float) $cart->total_amount;
        $shipping = $subtotal > 0 ? 50.0 : 0.0;
        $tax = round($subtotal * 0.12, 2);

        return [
            'id' => $cart->id,
            'items' => $items,
            'summary' => [
                'total_items' => (int) $cart->total_items,
                'subtotal' => $subtotal,
                'shipping' => $shipping,
                'tax' => $tax,
                'total' => round($subtotal + $shipping + $tax, 2),
            ],
        ];
    }

    private function cartSummary(): array
    {
        $cart = $this->currentCart();

        return [
            'total_items' => (int) $cart->total_items,
            'total_amount' => (float) $cart->total_amount,
            'formatted_total' => $cart->formatted_total,
        ];
    }

    private function categoryCards($categories): array
    {
        return $categories->map(fn ($category) => [
            'id' => $category->id,
            'name' => $category->name,
            'description' => $category->description ?: 'Premium protection for everyday use.',
            'count' => $category->active_products_count ?? 0,
        ])->values()->all();
    }

    private function productCards($products): array
    {
        return $products->map(function (Product $product) {
            return [
                'id' => $product->id,
                'name' => $product->name,
                'price' => (float) $product->price,
                'formatted_price' => $product->formatted_price,
                'image' => $product->images->first()?->image_path
                    ? asset('storage/'.$product->images->first()->image_path)
                    : 'https://placehold.co/600x600/e5e7eb/6b7280?text=CaseCraft',
                'category' => $product->category?->name ?? 'Phone Cases',
                'description' => $product->short_description ?: 'Premium protection with a clean everyday look.',
                'rating' => round((float) $product->averageRating(), 1),
                'in_stock' => $product->isInStock(),
                'stock_quantity' => (int) $product->stock_quantity,
            ];
        })->values()->all();
    }

    private function productDetails(Product $product): array
    {
        return [
            'id' => $product->id,
            'name' => $product->name,
            'category' => $product->category?->name ?? 'Phone Cases',
            'model' => $product->sku,
            'price' => (float) $product->price,
            'formatted_price' => $product->formatted_price,
            'rating' => round((float) $product->averageRating(), 1),
            'in_stock' => $product->isInStock(),
            'short_description' => $product->short_description ?: 'Premium protection with a clean everyday look.',
            'description' => $product->description ?: 'Built for daily use with reliable grip, clean cutouts, and durable materials.',
            'material' => $product->material ?: 'Hybrid shell',
            'protection' => $product->protection_level ?: 'Drop protection',
            'warranty' => $product->warranty_months ? "{$product->warranty_months} months" : 'Standard warranty',
            'images' => $product->images->isNotEmpty()
                ? $product->images->map(fn ($image) => asset('storage/'.$image->image_path))->values()->all()
                : ['https://placehold.co/900x900/e5e7eb/6b7280?text=CaseCraft'],
        ];
    }

    private function serializeOrder(Order $order): array
    {
        return [
            'id' => $order->id,
            'order_number' => $order->order_number,
            'status' => $order->status,
            'payment_status' => $order->payment_status,
            'payment_method' => $order->payment_method,
            'subtotal' => (float) $order->subtotal,
            'tax_amount' => (float) $order->tax_amount,
            'shipping_amount' => (float) $order->shipping_amount,
            'discount_amount' => (float) $order->discount_amount,
            'total_amount' => (float) $order->total_amount,
            'formatted_total' => $order->formatted_total,
            'created_at' => optional($order->created_at)->toDateTimeString(),
            'shipping_address' => $order->shipping_address,
            'billing_address' => $order->billing_address,
            'items' => $order->items->map(fn ($item) => [
                'id' => $item->id,
                'product_name' => $item->product_name,
                'product_sku' => $item->product_sku,
                'quantity' => $item->quantity,
                'price' => (float) $item->price,
                'total' => (float) $item->total,
            ])->values()->all(),
        ];
    }

    private function sortValues(?string $sortBy, ?string $sortOrder): array
    {
        return match ($sortBy) {
            'price_asc' => ['price', 'asc'],
            'price_desc' => ['price', 'desc'],
            'name' => ['name', 'asc'],
            default => [in_array($sortBy, ['created_at', 'price', 'name'], true) ? $sortBy : 'created_at', $sortOrder === 'asc' ? 'asc' : 'desc'],
        };
    }
}
