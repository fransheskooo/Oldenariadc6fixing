<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CartController extends Controller
{
    public function index(): JsonResponse
    {
        $cart = $this->getOrCreateCart()->load('items.product.images', 'items.product.category', 'items.productVariant');

        return response()->json($this->cartPayload($cart));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
            'product_variant_id' => 'nullable|exists:product_variants,id',
        ]);

        $product = Product::findOrFail($validated['product_id']);

        if (!$product->isInStock()) {
            return response()->json([
                'message' => 'Product is out of stock',
            ], 400);
        }

        if (!empty($validated['product_variant_id'])) {
            $variant = ProductVariant::findOrFail($validated['product_variant_id']);

            if (!$variant->isInStock()) {
                return response()->json([
                    'message' => 'Product variant is out of stock',
                ], 400);
            }
        }

        $cart = $this->getOrCreateCart();
        $cart->addItem(
            $validated['product_id'],
            $validated['quantity'],
            $validated['product_variant_id'] ?? null
        );

        return response()->json([
            'message' => 'Item added to cart',
            'cart' => $this->cartPayload($cart->fresh()->load('items.product.images', 'items.product.category', 'items.productVariant')),
        ], 201);
    }

    public function update(Request $request, CartItem $cartItem): JsonResponse
    {
        $cart = $this->getOrCreateCart();

        if ($cartItem->cart_id !== $cart->id) {
            return response()->json(['message' => 'Cart item not found'], 404);
        }

        $validated = $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        $availableStock = $cartItem->productVariant?->stock_quantity ?? $cartItem->product?->stock_quantity ?? 0;

        if ($validated['quantity'] > $availableStock) {
            return response()->json([
                'message' => 'Requested quantity exceeds available stock',
            ], 400);
        }

        $cart->updateItemQuantity($cartItem->id, $validated['quantity']);

        return response()->json([
            'message' => 'Cart item updated',
            'cart' => $this->cartPayload($cart->fresh()->load('items.product.images', 'items.product.category', 'items.productVariant')),
        ]);
    }

    public function destroy(CartItem $cartItem): JsonResponse
    {
        $cart = $this->getOrCreateCart();

        if ($cartItem->cart_id !== $cart->id) {
            return response()->json(['message' => 'Cart item not found'], 404);
        }

        $cartItem->delete();

        return response()->json([
            'message' => 'Item removed from cart',
            'cart' => $this->cartPayload($cart->fresh()->load('items.product.images', 'items.product.category', 'items.productVariant')),
        ]);
    }

    public function clear(): JsonResponse
    {
        $cart = $this->getOrCreateCart();
        $cart->clear();

        return response()->json([
            'message' => 'Cart cleared',
            'cart' => $this->cartPayload($cart->fresh()->load('items.product.images', 'items.product.category', 'items.productVariant')),
        ]);
    }

    public function summary(): JsonResponse
    {
        $cart = $this->getOrCreateCart();

        return response()->json([
            'total_items' => (int) $cart->total_items,
            'total_amount' => (float) $cart->total_amount,
            'formatted_total' => $cart->formatted_total,
        ]);
    }

    public function merge(): JsonResponse
    {
        if (!Auth::check()) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $userCart = Auth::user()->activeCart()->load('items.product.images', 'items.product.category', 'items.productVariant');

        return response()->json([
            'message' => 'Cart merged successfully',
            'cart' => $this->cartPayload($userCart),
        ]);
    }

    public function getOrCreateCart(): Cart
    {
        if (Auth::check()) {
            return Auth::user()->activeCart();
        }

        return Cart::firstOrCreate([
            'session_id' => session()->getId(),
        ]);
    }

    private function cartPayload(Cart $cart): array
    {
        $items = $cart->items->map(fn ($item) => [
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
        ])->values();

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
}
