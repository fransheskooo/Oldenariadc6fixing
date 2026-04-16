<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index(): JsonResponse
    {
        $orders = Order::with(['user', 'items'])->latest()->get()->map(fn ($order) => [
            'id' => $order->id,
            'order_number' => $order->order_number,
            'customer' => $order->user?->name ?? data_get($order->shipping_address, 'first_name', 'Guest'),
            'email' => $order->user?->email ?? data_get($order->shipping_address, 'email'),
            'amount' => (float) $order->total_amount,
            'status' => $order->status,
            'payment_status' => $order->payment_status,
            'items' => $order->items->sum('quantity'),
            'date' => optional($order->created_at)->toDateString(),
            'shipping_address' => data_get($order->shipping_address, 'address_line_1'),
        ])->values();

        return response()->json([
            'orders' => $orders,
        ]);
    }

    public function show(Order $order): JsonResponse
    {
        return response()->json([
            'order' => $order->load(['user', 'items.product', 'items.productVariant']),
        ]);
    }

    public function update(Request $request, Order $order): JsonResponse
    {
        $validated = $request->validate([
            'status' => 'nullable|in:pending,processing,shipped,delivered,cancelled',
            'payment_status' => 'nullable|in:pending,paid,failed,refunded',
        ]);

        if (array_key_exists('status', $validated)) {
            $order->status = $validated['status'];

            if ($validated['status'] === 'shipped' && !$order->shipped_at) {
                $order->shipped_at = now();
            }

            if ($validated['status'] === 'delivered' && !$order->delivered_at) {
                $order->delivered_at = now();
            }

            if ($validated['status'] === 'cancelled' && !$order->cancelled_at) {
                $order->cancelled_at = now();
            }
        }

        if (array_key_exists('payment_status', $validated)) {
            $order->payment_status = $validated['payment_status'];
        }

        $order->save();

        return response()->json([
            'message' => 'Order updated successfully',
            'order' => $order->fresh()->load(['user', 'items.product']),
        ]);
    }

    public function destroy(Order $order): JsonResponse
    {
        $order->delete();

        return response()->json([
            'message' => 'Order deleted successfully',
        ]);
    }
}
