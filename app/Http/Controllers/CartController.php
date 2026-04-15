<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

class CartController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum')->except(['index']);
    }

    /**
     * Display the current user's cart.
     */
    public function index(Request $request): JsonResponse
    {
        $cart = $this->getOrCreateCart();
        
        return response()->json([
            'cart' => $cart->load('items.product', 'items.productVariant'),
            'total_items' => $cart->total_items,
            'total_amount' => $cart->total_amount,
            'formatted_total' => $cart->formatted_total,
        ]);
    }

    /**
     * Add item to cart.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
            'product_variant_id' => 'nullable|exists:product_variants,id',
        ]);

        $product = Product::findOrFail($validated['product_id']);
        
        // Check if product is in stock
        if (!$product->isInStock()) {
            return response()->json([
                'message' => 'Product is out of stock'
            ], 400);
        }

        // Check variant stock if specified
        if ($validated['product_variant_id']) {
            $variant = ProductVariant::findOrFail($validated['product_variant_id']);
            if (!$variant->isInStock()) {
                return response()->json([
                    'message' => 'Product variant is out of stock'
                ], 400);
            }
        }

        $cart = $this->getOrCreateCart();
        $cartItem = $cart->addItem(
            $validated['product_id'],
            $validated['quantity'],
            $validated['product_variant_id'] ?? null
        );

        return response()->json([
            'message' => 'Item added to cart',
            'cart_item' => $cartItem->load(['product', 'productVariant']),
            'total_items' => $cart->total_items,
            'total_amount' => $cart->total_amount,
        ]);
    }

    /**
     * Update cart item quantity.
     */
    public function update(Request $request, CartItem $cartItem): JsonResponse
    {
        // Ensure user owns this cart item
        $this->authorize('update', $cartItem);

        $validated = $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        $cart = $cartItem->cart;
        
        // Check stock availability
        if ($cartItem->productVariant) {
            if ($validated['quantity'] > $cartItem->productVariant->stock_quantity) {
                return response()->json([
                    'message' => 'Requested quantity exceeds available stock'
                ], 400);
            }
        } else {
            if ($validated['quantity'] > $cartItem->product->stock_quantity) {
                return response()->json([
                    'message' => 'Requested quantity exceeds available stock'
                ], 400);
            }
        }

        $cartItem = $cart->updateItemQuantity($cartItem->id, $validated['quantity']);

        return response()->json([
            'message' => 'Cart item updated',
            'cart_item' => $cartItem->load(['product', 'productVariant']),
            'total_items' => $cart->total_items,
            'total_amount' => $cart->total_amount,
        ]);
    }

    /**
     * Remove item from cart.
     */
    public function destroy(CartItem $cartItem): JsonResponse
    {
        // Ensure user owns this cart item
        $this->authorize('delete', $cartItem);

        $cart = $cartItem->cart;
        $cartItem->delete();

        return response()->json([
            'message' => 'Item removed from cart',
            'total_items' => $cart->total_items,
            'total_amount' => $cart->total_amount,
        ]);
    }

    /**
     * Clear entire cart.
     */
    public function clear(): JsonResponse
    {
        $cart = $this->getOrCreateCart();
        $cart->clear();

        return response()->json([
            'message' => 'Cart cleared',
            'total_items' => 0,
            'total_amount' => 0,
        ]);
    }

    /**
     * Get cart summary for header display.
     */
    public function summary(): JsonResponse
    {
        $cart = $this->getOrCreateCart();

        return response()->json([
            'total_items' => $cart->total_items,
            'total_amount' => $cart->total_amount,
            'formatted_total' => $cart->formatted_total,
        ]);
    }

    /**
     * Get or create cart for current user/guest.
     */
    private function getOrCreateCart(): Cart
    {
        if (Auth::check()) {
            return Auth::user()->activeCart();
        }

        // Guest cart - use session
        $sessionId = session()->getId();
        $cart = Cart::where('session_id', $sessionId)->first();

        if (!$cart) {
            $cart = Cart::create(['session_id' => $sessionId]);
        }

        return $cart;
    }

    /**
     * Merge guest cart with user cart after login.
     */
    public function merge(): JsonResponse
    {
        if (!Auth::check()) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $user = Auth::user();
        $guestCart = Cart::where('session_id', session()->get('guest_session_id'))->first();

        if ($guestCart && $guestCart->cartItems->isNotEmpty()) {
            $userCart = $user->activeCart();

            foreach ($guestCart->cartItems as $guestItem) {
                // Check if item already exists in user cart
                $existingItem = $userCart->cartItems()
                    ->where('product_id', $guestItem->product_id)
                    ->where('product_variant_id', $guestItem->product_variant_id)
                    ->first();

                if ($existingItem) {
                    $existingItem->quantity += $guestItem->quantity;
                    $existingItem->save();
                } else {
                    $userCart->cartItems()->create([
                        'product_id' => $guestItem->product_id,
                        'product_variant_id' => $guestItem->product_variant_id,
                        'quantity' => $guestItem->quantity,
                        'price' => $guestItem->price,
                    ]);
                }
            }

            // Delete guest cart
            $guestCart->delete();
        }

        return response()->json([
            'message' => 'Cart merged successfully',
            'cart' => $user->activeCart()->load('items.product', 'items.productVariant'),
        ]);
    }
}
