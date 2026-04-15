<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CartItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'cart_id',
        'product_id',
        'product_variant_id',
        'quantity',
        'price',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'quantity' => 'integer',
    ];

    public function cart(): BelongsTo
    {
        return $this->belongsTo(Cart::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function productVariant(): BelongsTo
    {
        return $this->belongsTo(ProductVariant::class);
    }

    public function getSubtotalAttribute()
    {
        return $this->quantity * $this->price;
    }

    public function getFormattedSubtotalAttribute()
    {
        return 'P' . number_format($this->subtotal, 2);
    }

    public function getFormattedPriceAttribute()
    {
        return 'P' . number_format($this->price, 2);
    }

    public function getProductNameAttribute()
    {
        return $this->productVariant 
            ? $this->product->name . ' - ' . $this->productVariant->name
            : $this->product->name;
    }

    public function getProductSkuAttribute()
    {
        return $this->productVariant 
            ? $this->productVariant->sku
            : $this->product->sku;
    }

    protected static function boot()
    {
        parent::boot();

        static::saving(function ($cartItem) {
            if ($cartItem->quantity <= 0) {
                return false;
            }
        });
    }
}
