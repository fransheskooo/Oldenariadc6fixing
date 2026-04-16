<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Coupon;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth')->only(['index', 'show', 'update', 'statistics']);
    }

    public function index(Request $request): JsonResponse
    {
        $orders = Order::where('user_id', Auth::id())
            ->with(['orderItems.product', 'orderItems.productVariant'])
            ->orderByDesc('created_at')
            ->paginate($request->integer('per_page', 10));

        return response()->json($orders);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'shipping_address' => 'required|array',
            'shipping_address.first_name' => 'required|string|max:255',
            'shipping_address.last_name' => 'required|string|max:255',
            'shipping_address.address_line_1' => 'required|string|max:255',
            'shipping_address.city' => 'required|string|max:255',
            'shipping_address.state' => 'nullable|string|max:255',
            'shipping_address.postal_code' => 'required|string|max:20',
            'shipping_address.country' => 'required|string|max:255',
            'shipping_address.phone' => 'required|string|max:20',
            'shipping_address.email' => 'nullable|email|max:255',
            'billing_address' => 'nullable|array',
            'payment_method' => 'required|string|max:50',
            'coupon_code' => 'nullable|string|exists:coupons,code',
            'notes' => 'nullable|string|max:1000',
        ]);

        $cart = app(\App\Http\Controllers\CartController::class)->getOrCreateCart();

        if ($cart->isEmpty()) {
            return response()->json([
                'message' => 'Cart is empty',
            ], 400);
        }

        $cart->load('items.product', 'items.productVariant');

        return DB::transaction(function () use ($validated, $cart, $request) {
            $subtotal = (float) $cart->total_amount;
            $taxAmount = round($subtotal * 0.12, 2);
            $shippingAmount = $subtotal > 0 ? 50.0 : 0.0;
            $discountAmount = 0.0;

            if (!empty($validated['coupon_code'])) {
                $coupon = Coupon::where('code', $validated['coupon_code'])->first();

                if ($coupon && $coupon->isValid($subtotal)) {
                    $discountAmount = (float) $coupon->calculateDiscount($subtotal);
                    $coupon->incrementUsage();
                }
            }

            $totalAmount = $subtotal + $taxAmount + $shippingAmount - $discountAmount;

            $order = Order::create([
                'user_id' => Auth::id(),
                'status' => 'pending',
                'payment_status' => $validated['payment_method'] === 'cod' ? 'pending' : 'paid',
                'payment_method' => $validated['payment_method'],
                'currency' => 'PHP',
                'subtotal' => $subtotal,
                'tax_amount' => $taxAmount,
                'shipping_amount' => $shippingAmount,
                'discount_amount' => $discountAmount,
                'total_amount' => $totalAmount,
                'shipping_address' => $validated['shipping_address'],
                'billing_address' => $validated['billing_address'] ?? $validated['shipping_address'],
                'notes' => $validated['notes'] ?? null,
            ]);

            foreach ($cart->items as $cartItem) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $cartItem->product_id,
                    'product_variant_id' => $cartItem->product_variant_id,
                    'product_name' => $cartItem->product_name,
                    'product_sku' => $cartItem->product_sku,
                    'quantity' => $cartItem->quantity,
                    'price' => $cartItem->price,
                    'total' => $cartItem->subtotal,
                ]);

                if ($cartItem->product) {
                    $cartItem->product->decrement('stock_quantity', $cartItem->quantity);
                }

                if ($cartItem->productVariant) {
                    $cartItem->productVariant->decrement('stock_quantity', $cartItem->quantity);
                }
            }

            $cart->clear();

            $payload = [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'status' => $order->status,
                'items' => $order->items()->count(),
                'total_paid' => (float) $order->total_amount,
                'formatted_total' => $order->formatted_total,
            ];

            $request->session()->put('latestOrder', $payload);

            return response()->json([
                'message' => 'Order created successfully',
                'order' => $order->load(['items.product', 'items.productVariant']),
                'confirmation' => $payload,
            ], 201);
        });
    }

    public function show(Order $order): JsonResponse
    {
        if ($order->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        return response()->json($order->load(['items.product', 'items.productVariant']));
    }

    public function update(Request $request, Order $order): JsonResponse
    {
        if ($order->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'action' => 'required|in:cancel',
            'reason' => 'nullable|string|max:500',
        ]);

        if ($validated['action'] !== 'cancel') {
            return response()->json(['message' => 'Invalid action'], 400);
        }

        if (!$order->canBeCancelled()) {
            return response()->json([
                'message' => 'Order cannot be cancelled at this stage',
            ], 400);
        }

        $order->cancel($validated['reason'] ?? 'Customer requested cancellation');

        return response()->json([
            'message' => 'Order cancelled successfully',
            'order' => $order->fresh()->load('items.product'),
        ]);
    }

    public function statistics(): JsonResponse
    {
        $userId = Auth::id();

        return response()->json([
            'total_orders' => Order::where('user_id', $userId)->count(),
            'pending_orders' => Order::where('user_id', $userId)->where('status', 'pending')->count(),
            'completed_orders' => Order::where('user_id', $userId)->where('status', 'delivered')->count(),
            'total_spent' => (float) Order::where('user_id', $userId)->where('status', 'delivered')->sum('total_amount'),
            'recent_orders' => Order::where('user_id', $userId)->with('items.product')->latest()->take(5)->get(),
        ]);
    }

    public function track(string $orderNumber): JsonResponse
    {
        $order = Order::where('order_number', $orderNumber)->with('items.product')->first();

        if (!$order) {
            return response()->json(['message' => 'Order not found'], 404);
        }

        return response()->json([
            'order_number' => $order->order_number,
            'status' => $order->status,
            'payment_status' => $order->payment_status,
            'created_at' => $order->created_at,
            'shipped_at' => $order->shipped_at,
            'delivered_at' => $order->delivered_at,
            'total_amount' => (float) $order->total_amount,
            'formatted_total' => $order->formatted_total,
            'items_count' => $order->total_items,
        ]);
    }

    private function getActiveCart(): Cart
    {
        if (Auth::check()) {
            return Auth::user()->activeCart();
        }

        return Cart::firstOrCreate([
            'session_id' => session()->getId(),
        ]);
    }
}
