<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function index(): JsonResponse
    {
        $recentOrders = Order::with('user')->latest()->take(5)->get()->map(fn ($order) => [
            'id' => $order->id,
            'order_number' => $order->order_number,
            'customer' => $order->user?->name ?? 'Guest',
            'amount' => (float) $order->total_amount,
            'status' => $order->status,
            'date' => optional($order->created_at)->toDateString(),
        ])->values();

        return response()->json([
            'stats' => [
                'total_orders' => Order::count(),
                'total_revenue' => (float) Order::where('payment_status', 'paid')->sum('total_amount'),
                'active_users' => User::count(),
                'active_products' => Product::where('is_active', true)->count(),
            ],
            'recent_orders' => $recentOrders,
        ]);
    }
}
