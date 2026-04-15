<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Cart extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'session_id',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function cartItems(): HasMany
    {
        return $this->hasMany(CartItem::class);
    }

    public function items(): HasMany
    {
        return $this->cartItems()->with(['product', 'productVariant']);
    }

    public function getTotalAmountAttribute()
    {
        return $this->cartItems->sum(function ($item) {
            return $item->quantity * $item->price;
        });
    }

    public function getTotalItemsAttribute()
    {
        return $this->cartItems->sum('quantity');
    }

    public function getFormattedTotalAttribute()
    {
        return 'P' . number_format($this->total_amount, 2);
    }

    public function addItem($productId, $quantity = 1, $productVariantId = null)
    {
        $product = Product::findOrFail($productId);
        $price = $productVariantId ? $product->variants()->findOrFail($productVariantId)->price : $product->price;

        $cartItem = $this->cartItems()
            ->where('product_id', $productId)
            ->where('product_variant_id', $productVariantId)
            ->first();

        if ($cartItem) {
            $cartItem->quantity += $quantity;
            $cartItem->save();
        } else {
            $this->cartItems()->create([
                'product_id' => $productId,
                'product_variant_id' => $productVariantId,
                'quantity' => $quantity,
                'price' => $price,
            ]);
        }

        return $cartItem ?? $this->cartItems()->latest()->first();
    }

    public function removeItem($cartItemId)
    {
        return $this->cartItems()->findOrFail($cartItemId)->delete();
    }

    public function updateItemQuantity($cartItemId, $quantity)
    {
        $cartItem = $this->cartItems()->findOrFail($cartItemId);
        
        if ($quantity <= 0) {
            return $cartItem->delete();
        }

        $cartItem->quantity = $quantity;
        $cartItem->save();

        return $cartItem;
    }

    public function clear()
    {
        return $this->cartItems()->delete();
    }

    public function isEmpty()
    {
        return $this->cartItems()->count() === 0;
    }
}
